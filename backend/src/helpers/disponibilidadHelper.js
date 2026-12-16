// Disponibilidad de recursos por cantidad y horario (calculada, nunca un contador guardado que se desincronice).
// Las unidades comprometidas son la suma de `cantidad` de los prestamos activos (pendiente, aprobado, entregado)
// cuyo intervalo [retiro programado, devolucion programada) se cruza con el horario consultado.
import Prestamo, {ESTADOS_ACTIVOS} from '../models/Prestamo.js'
import {formatearFechaHora} from './politicasHelper.js'

// estados que ocupan unidades "ahora" en el catalogo (una solicitud pendiente aun no sale del inventario)
const ESTADOS_OCUPAN_AHORA = ['aprobado', 'entregado']
const CAMPOS_INTERVALO = '_id estado cantidad fechaRetiroProgramada fechaEntregaProgramada fechaDevolucion fechaEntrega createdAt'

// 0 es valido en un recurso que perdio todas sus unidades; sin el campo (antiguos) vale 1
const cantidadDe = (x) => Number.isInteger(x?.cantidad) && x.cantidad >= 0 ? x.cantidad : 1
const ms = (fecha) => fecha ? new Date(fecha).getTime() : NaN

// retiro programado (los prestamos antiguos guardaron fechaEntregaProgramada; los mas antiguos, ninguno)
const retiroProgramado = (p) => p?.fechaRetiroProgramada ?? p?.fechaEntregaProgramada ?? null

// intervalo [inicio, fin) en ms, o null sin fecha de devolucion (dato incompleto: no ocupa).
// Sin retiro programado: la entrega real o la creacion de la solicitud.
// Un prestamo entregado y vencido sigue ocupando la unidad al menos hasta ahora (aun no vuelve)
const intervaloPrestamo = (p, ahora = Date.now()) => {
    let fin = ms(p?.fechaDevolucion)
    if (!Number.isFinite(fin)) return null
    const inicio = ms(retiroProgramado(p) ?? p.fechaEntrega ?? p.createdAt)
    if (p.estado === 'entregado' && !(fin > ahora)) fin = ahora + 1
    return {inicio: Number.isFinite(inicio) ? inicio : -Infinity, fin}
}

// mayor cantidad de unidades ocupadas a la vez dentro de [inicio, fin). Los intervalos que solo se tocan
// en el borde (devolucion 10:00 y otro retiro 10:00) no se cruzan
const picoOcupacion = (prestamos, inicio, fin, ahora = Date.now()) => {
    const eventos = []
    for (const p of prestamos) {
        const i = intervaloPrestamo(p, ahora)
        if (!i) continue
        const desde = Math.max(i.inicio, inicio)
        const hasta = Math.min(i.fin, fin)
        if (desde < hasta) eventos.push([desde, cantidadDe(p)], [hasta, -cantidadDe(p)])
    }
    // a la misma hora primero salen las unidades devueltas y luego entran las retiradas
    eventos.sort((a, b) => a[0] - b[0] || a[1] - b[1])
    let actual = 0
    let pico = 0
    for (const [, delta] of eventos) {
        actual += delta
        pico = Math.max(pico, actual)
    }
    return pico
}

// primer momento (al devolverse alguna unidad) desde el que el mismo plazo cabe con `cantidad` unidades
const siguienteHorarioLibre = (prestamos, capacidad, cantidad, inicio, duracion, ahora = Date.now()) => {
    const candidatos = [...new Set(prestamos.map(p => intervaloPrestamo(p, ahora)?.fin))]
        .filter(t => Number.isFinite(t) && t > inicio)
        .sort((a, b) => a - b)
    return candidatos.find(t => picoOcupacion(prestamos, t, t + duracion, ahora) + cantidad <= capacidad) ?? null
}

// prestamos activos del recurso (opcionalmente sin uno)
const prestamosActivosDe = (recursoId, {excluir = null, estados = ESTADOS_ACTIVOS} = {}) => Prestamo.find({
    recurso: recursoId,
    estado: {$in: estados},
    ...(excluir ? {_id: {$ne: excluir}} : {})
}).select(CAMPOS_INTERVALO).lean()

/**
 * Comprueba si caben `cantidad` unidades del recurso en [inicio, fin).
 * @returns {{cabe: boolean, libres: number, msg?: string}}
 */
const verificarCapacidad = (recurso, prestamos, {inicio, fin, cantidad = 1}, ahora = Date.now()) => {
    const capacidad = cantidadDe(recurso)
    const desde = ms(inicio)
    const hasta = ms(fin)
    const libres = Math.max(0, capacidad - picoOcupacion(prestamos, desde, hasta, ahora))
    if (cantidad <= libres) return {cabe: true, libres}
    let msg = 'El recurso no esta disponible en ese horario'
    if (libres > 0) {
        msg += `: solo quedan ${libres} unidad(es) libres en ese horario`
    } else {
        const siguiente = siguienteHorarioLibre(prestamos, capacidad, cantidad, desde, hasta - desde, ahora)
        if (siguiente) msg += `; el siguiente horario libre empieza el ${formatearFechaHora(siguiente)}`
    }
    return {cabe: false, libres, msg}
}

/**
 * Unidades comprometidas AHORA por recurso (prestamos aprobados cuyo intervalo incluye ahora y todos los entregados).
 * Una sola agregacion para todos los ids.
 * @returns {Promise<Map<string, number>>}
 */
const unidadesComprometidasAhora = async (ids, ahora = new Date()) => {
    if (!ids.length) return new Map()
    const filas = await Prestamo.aggregate([
        {$match: {recurso: {$in: ids}, estado: {$in: ESTADOS_OCUPAN_AHORA}}},
        {$addFields: {inicioProgramado: {$ifNull: ['$fechaRetiroProgramada', {$ifNull: ['$fechaEntregaProgramada', '$createdAt']}]}}},
        {$match: {$or: [
            {estado: 'entregado'},
            {$expr: {$and: [{$lte: ['$inicioProgramado', ahora]}, {$gt: ['$fechaDevolucion', ahora]}]}}
        ]}},
        {$group: {_id: '$recurso', unidades: {$sum: {$ifNull: ['$cantidad', 1]}}}}
    ])
    return new Map((filas ?? []).map(f => [String(f._id), f.unidades]))
}

// datos del recurso para el cliente con `cantidad` (1 en los antiguos) y `cantidadDisponible` (unidades libres ahora)
const conDisponibilidad = (recurso, comprometidas) => {
    const base = typeof recurso?.toJSON === 'function' ? recurso.toJSON() : {...recurso}
    delete base.imagenId
    const cantidad = cantidadDe(base)
    const ocupadas = comprometidas.get(String(base._id)) ?? 0
    return {...base, cantidad, cantidadDisponible: base.estado === 'mantenimiento' ? 0 : Math.max(0, cantidad - ocupadas)}
}

// agrega cantidad y cantidadDisponible a una lista de recursos (una consulta para todos)
const agregarDisponibilidad = async (recursos, ahora = new Date()) => {
    const comprometidas = await unidadesComprometidasAhora(recursos.map(r => r._id), ahora)
    return recursos.map(r => conDisponibilidad(r, comprometidas))
}

export {ESTADOS_OCUPAN_AHORA, cantidadDe, retiroProgramado, intervaloPrestamo, picoOcupacion, siguienteHorarioLibre, prestamosActivosDe,
    verificarCapacidad, unidadesComprometidasAhora, conDisponibilidad, agregarDisponibilidad}
