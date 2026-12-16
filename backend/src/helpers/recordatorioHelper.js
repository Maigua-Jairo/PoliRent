// Recordatorios automaticos de devolucion (sin dependencias nuevas).
// Busca prestamos entregados cuya devolucion vence dentro de las proximas RECORDATORIO_HORAS_ANTES horas
// (por defecto 24 y 1) y avisa al estudiante con una notificacion de tipo "recordatorio".
// Sin duplicados: cada prestamo guarda en recordatoriosEnviados las horas ya avisadas y se marca con una
// actualizacion condicional ANTES de notificar (si dos ejecuciones coinciden, solo una gana).
import Prestamo from '../models/Prestamo.js'
import {notificar} from './notificacionHelper.js'
import {horasRecordatorio, intervaloRecordatorioMin, formatearFechaHora, tarifas, fechaEcuador} from './politicasHelper.js'
import {cantidadDe, retiroProgramado} from './disponibilidadHelper.js'

const MS_HORA = 60 * 60 * 1000

/**
 * Envia los recordatorios que correspondan en este momento.
 * @param {Date} ahora
 * @returns {Promise<number>} cantidad de recordatorios enviados
 */
const enviarRecordatorios = async (ahora = new Date()) => {
    const horas = horasRecordatorio()
    const instante = new Date(ahora).getTime()
    const prestamos = await Prestamo.find({
        estado: 'entregado',
        fechaDevolucion: {$gt: new Date(instante), $lte: new Date(instante + Math.max(...horas) * MS_HORA)}
    }).populate('recurso', 'nombre').lean()

    let enviados = 0
    for(const prestamo of prestamos){
        const faltan = (new Date(prestamo.fechaDevolucion).getTime() - instante) / MS_HORA
        const yaEnviadas = prestamo.recordatoriosEnviados ?? []
        // umbrales alcanzados (p. ej. faltan 0.5 h: 24 y 1). Se envia un solo aviso y se marcan todos
        const alcanzadas = horas.filter(h => faltan <= h)
        const pendientes = alcanzadas.filter(h => !yaEnviadas.includes(h))
        if(!pendientes.length) continue
        const menor = Math.min(...pendientes)
        const marcado = await Prestamo.updateOne(
            {_id: prestamo._id, estado: 'entregado', recordatoriosEnviados: {$ne: menor}},
            {$addToSet: {recordatoriosEnviados: {$each: alcanzadas}}}
        )
        if(!marcado?.modifiedCount) continue
        const [dia, hora] = formatearFechaHora(prestamo.fechaDevolucion).split(' ')
        await notificar(prestamo.usuario, 'recordatorio', `Recuerda devolver ${prestamo.recurso?.nombre ?? 'el recurso'} el ${dia} a las ${hora}`, prestamo._id)
        enviados += 1
    }
    return enviados
}

// tarifa vigente que se aplica desde el vencimiento (por hora si el retiro y la devolucion eran el mismo dia)
const textoTarifaAtraso = (prestamo) => {
    const t = tarifas()
    const retiro = retiroProgramado(prestamo)
    const mismoDia = retiro && fechaEcuador(retiro) === fechaEcuador(prestamo.fechaDevolucion)
    const unidades = cantidadDe(prestamo) > 1 ? `, por cada una de las ${cantidadDe(prestamo)} unidades` : ''
    return mismoDia
        ? `${t.atrasoPorHora} % del precio por hora o fraccion, hasta ${t.atrasoPorDia} % el primer dia, y luego ${t.atrasoPorDia} % por dia${unidades}`
        : `${t.atrasoPorDia} % del precio por dia o fraccion, hasta ${t.tope} %${unidades}`
}

const mensajeVencimiento = (prestamo) => `Tu prestamo de ${prestamo.recurso?.nombre ?? 'el recurso'} vencio el ${formatearFechaHora(prestamo.fechaDevolucion)}; `
    + `desde ahora se genera penalizacion (${textoTarifaAtraso(prestamo)})`

/**
 * Aviso unico de prestamo vencido: marca avisoVencimientoEnviado con una actualizacion condicional ANTES de notificar
 * (si el job y GET /api/notificaciones coinciden, solo uno gana). Devuelve true si envio el aviso.
 */
const avisarVencimiento = async (prestamo) => {
    if (prestamo.avisoVencimientoEnviado) return false
    const marcado = await Prestamo.updateOne(
        {_id: prestamo._id, estado: 'entregado', avisoVencimientoEnviado: {$ne: true}},
        {$set: {avisoVencimientoEnviado: true}}
    )
    if (!marcado?.modifiedCount) return false
    await notificar(prestamo.usuario, 'vencido', mensajeVencimiento(prestamo), prestamo._id)
    return true
}

/**
 * Avisa una sola vez los prestamos entregados que ya vencieron.
 * @returns {Promise<number>} cantidad de avisos enviados
 */
const enviarAvisosVencimiento = async (ahora = new Date()) => {
    const instante = new Date(ahora).getTime()
    const vencidos = await Prestamo.find({
        estado: 'entregado',
        fechaDevolucion: {$lte: new Date(instante)},
        avisoVencimientoEnviado: {$ne: true}
    }).populate('recurso', 'nombre').lean()
    let enviados = 0
    for (const prestamo of vencidos) {
        if (prestamo.estado !== 'entregado' || !(new Date(prestamo.fechaDevolucion).getTime() <= instante)) continue
        if (await avisarVencimiento(prestamo)) enviados += 1
    }
    return enviados
}

let ultimaEjecucion = 0
let enCurso = false

// ejecuta enviarRecordatorios y los avisos de vencimiento como mucho una vez por intervalo; un fallo nunca se propaga.
// Devuelve la cantidad de recordatorios enviados
const ejecutarSiCorresponde = async (ahora = new Date()) => {
    const instante = new Date(ahora).getTime()
    if(enCurso || instante - ultimaEjecucion < intervaloRecordatorioMin() * 60 * 1000) return 0
    enCurso = true
    ultimaEjecucion = instante
    try{
        const recordatorios = await enviarRecordatorios(ahora)
        await enviarAvisosVencimiento(ahora)
        return recordatorios
    }catch(error){
        console.error(`No se pudieron enviar los recordatorios: ${error.message}`)
        return 0
    }finally{
        enCurso = false
    }
}

// al iniciar el servidor: una ejecucion inmediata y luego cada RECORDATORIO_INTERVALO_MIN minutos
const iniciarRecordatorios = () => {
    if(process.env.NODE_ENV === 'test') return null
    ejecutarSiCorresponde()
    const temporizador = setInterval(() => {
        ejecutarSiCorresponde()
    }, intervaloRecordatorioMin() * 60 * 1000)
    temporizador.unref()
    return temporizador
}

// Render duerme el servicio del plan gratuito y el setInterval se detiene: cada peticion entrante
// dispara una revision (como mucho una por intervalo) sin esperar el resultado ni bloquear la respuesta
const recordatoriosOportunistas = (req, res, next) => {
    if(process.env.NODE_ENV !== 'test') ejecutarSiCorresponde().catch(() => {})
    next()
}

// solo para pruebas: olvida la ultima ejecucion
const reiniciarRecordatorios = () => {
    ultimaEjecucion = 0
    enCurso = false
}

export {enviarRecordatorios, enviarAvisosVencimiento, avisarVencimiento, mensajeVencimiento, ejecutarSiCorresponde, iniciarRecordatorios, recordatoriosOportunistas, reiniciarRecordatorios}
