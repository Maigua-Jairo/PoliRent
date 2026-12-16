import Prestamo, {ESTADOS_PRESTAMO, ESTADOS_ACTIVOS, mensajeMaximoSolicitudes} from '../models/Prestamo.js'
import Recurso from '../models/Recurso.js'
import Penalizacion from '../models/Penalizacion.js'
import {generarCodigoQR, generarImagenQR} from '../helpers/qrHelper.js'
import {notificar, notificarAdministradores, formatearFecha} from '../helpers/notificacionHelper.js'
import {rangoFechas} from '../helpers/reporteHelper.js'
import {TERMINOS_VERSION, horarioActivo, dentroDeHorario, mensajeHorario, calcularPenalizacionesDevolucion, resumenPenalizaciones, toleranciaEntregaMin, formatearFechaHora, maxSolicitudesActivas,
    finesDeSemanaActivo, esFinDeSemana, MSG_FIN_DE_SEMANA} from '../helpers/politicasHelper.js'
import {cantidadDe, retiroProgramado, prestamosActivosDe, verificarCapacidad, picoOcupacion} from '../helpers/disponibilidadHelper.js'
import {deudaPenalizaciones, formatoDolares} from '../helpers/penalizacionHelper.js'
import {datosPenalizacion} from './penalizacionController.js'
import {cloudinaryConfigurado, subirImagen, eliminarImagen} from '../config/cloudinary.js'
import {MSG_CONFLICTO, esConflictoVersion} from '../helpers/responseHelper.js'

const CAMPOS_USUARIO = 'nombres apellidos cedula correo facultad'
const CAMPOS_RECURSO = 'nombre categoria estado imagen precio cantidad'
const MSG_MANTENIMIENTO = 'El recurso no esta disponible: esta en mantenimiento'
const MSG_SIN_CLOUDINARY = 'La subida de imagenes no esta disponible: falta configurar Cloudinary'

// entrega o devolucion registrada (sin el publicId de la evidencia en cloudinary).
// `nombrePersona`: entregadoPor (quien entrego el recurso al estudiante) o recibidoPor (quien lo recibio de vuelta).
// En la base de datos se sigue guardando como responsableNombre
const datosMovimiento = (m, nombrePersona) => {
    if(!m?.responsableNombre) return null
    return {
        registradoPor: m.responsable,
        [nombrePersona]: m.responsableNombre,
        observaciones: m.observaciones ?? '',
        ...(m.condicion ? {condicion: m.condicion} : {}),
        ...(m.cantidadPerdida ? {cantidadPerdida: m.cantidadPerdida} : {}),
        evidencia: m.evidencia?.url ? {url: m.evidencia.url} : null
    }
}

// datos del prestamo que se envian al cliente (nunca se expone el codigo del QR)
const datosPrestamo = (p) => ({
    _id: p._id,
    estado: p.estado,
    // nombres claros en la API; en la base de datos siguen siendo motivo, fechaDevolucion y fechaEntrega
    motivoPrestamo: p.motivo,
    cantidad: cantidadDe(p),
    // dia y hora en que el estudiante RETIRA el recurso; fechaEntregaProgramada es su nombre anterior (alias, mismo valor)
    fechaRetiroProgramada: retiroProgramado(p),
    fechaEntregaProgramada: retiroProgramado(p),
    fechaDevolucionProgramada: p.fechaDevolucion,
    fechaEntregaReal: p.fechaEntrega,
    fechaDevolucionReal: p.fechaDevolucionReal,
    motivoRechazo: p.motivoRechazo,
    motivoCancelacion: p.motivoCancelacion ?? '',
    canceladoEn: p.canceladoEn ?? null,
    terminos: p.terminos?.version ? {version: p.terminos.version, aceptadoEn: p.terminos.aceptadoEn} : null,
    docenteReferencia: p.docenteReferencia?.nombre
        ? {nombre: p.docenteReferencia.nombre, correo: p.docenteReferencia.correo, telefono: p.docenteReferencia.telefono ?? ''}
        : null,
    entrega: datosMovimiento(p.entrega, 'entregadoPor'),
    devolucion: datosMovimiento(p.devolucion, 'recibidoPor'),
    usuario: p.usuario,
    recurso: p.recurso,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt
})

const esDelUsuario = (prestamo, usuario) => String(prestamo.usuario?._id ?? prestamo.usuario) === String(usuario._id)

// dos operaciones simultaneas sobre la misma solicitud (p. ej. dos aprobaciones): la segunda choca con la version (400)
const responderError = (res, error, texto) => esConflictoVersion(error)
    ? res.status(400).json({msg: MSG_CONFLICTO})
    : res.status(500).json({msg: `${texto} - ${error}`})

// orden de llegada de dos solicitudes (createdAt y _id): la mas antigua conserva su lugar
const llegoAntes = (a, b) => {
    const ta = a.createdAt ? new Date(a.createdAt).getTime() : -Infinity
    const tb = b.createdAt ? new Date(b.createdAt).getTime() : -Infinity
    return ta !== tb ? ta < tb : String(a._id) < String(b._id)
}

// HU-007: solicitar un prestamo (las fechas de retiro y devolucion ya llegan normalizadas por validarSolicitudPrestamo)
const solicitarPrestamo = async (req, res) => {
    const {recursoId, fechaDevolucion, fechaRetiroProgramada, motivoPrestamo, docenteReferencia} = req.body
    const cantidad = req.body.cantidad ?? 1
    try{
        const recurso = await Recurso.findById(recursoId)
        if(!recurso){
            return res.status(404).json({msg: 'Recurso no encontrado'})
        }
        // maximo de MAX_SOLICITUDES_ACTIVAS solicitudes pendientes, aprobadas o entregadas a la vez
        const maximo = maxSolicitudesActivas()
        const filtroActivas = {usuario: req.usuarioHeader._id, estado: {$in: ESTADOS_ACTIVOS}}
        if(await Prestamo.countDocuments(filtroActivas) >= maximo){
            return res.status(400).json({msg: mensajeMaximoSolicitudes(maximo)})
        }
        // con penalizaciones pendientes o en revision (comprobante sin confirmar) no puede solicitar otro recurso
        const deuda = await deudaPenalizaciones(req.usuarioHeader._id)
        if(deuda.total > 0){
            return res.status(400).json({msg: deuda.enRevision > 0
                ? `Tienes penalizaciones pendientes por ${formatoDolares(deuda.total)}, de las cuales ${formatoDolares(deuda.enRevision)} estan en revision. Podras solicitar otro recurso cuando el administrador confirme el pago`
                : `Tienes penalizaciones pendientes por ${formatoDolares(deuda.total)}. Debes realizar el pago antes de solicitar otro recurso`})
        }
        // un recurso en mantenimiento no se presta sin importar el horario; "prestado" ya no bloquea:
        // lo decide el calculo por cantidad y horario
        if(recurso.estado === 'mantenimiento'){
            return res.status(400).json({msg: MSG_MANTENIMIENTO})
        }
        if(cantidad > cantidadDe(recurso)){
            return res.status(400).json({msg: `Solo hay ${cantidadDe(recurso)} unidad(es) de este recurso`})
        }
        const intervalo = {inicio: fechaRetiroProgramada, fin: fechaDevolucion, cantidad}
        const capacidad = verificarCapacidad(recurso, await prestamosActivosDe(recurso._id), intervalo)
        if(!capacidad.cabe){
            return res.status(400).json({msg: capacidad.msg})
        }
        const prestamo = await Prestamo.create({
            usuario: req.usuarioHeader._id,
            recurso: recurso._id,
            cantidad,
            fechaRetiroProgramada: new Date(fechaRetiroProgramada),
            fechaDevolucion: new Date(fechaDevolucion),
            motivo: motivoPrestamo?.trim(),
            terminos: {version: TERMINOS_VERSION, aceptadoEn: new Date()},
            docenteReferencia: {
                nombre: docenteReferencia.nombre.trim(),
                correo: docenteReferencia.correo.trim().toLowerCase(),
                telefono: typeof docenteReferencia.telefono === 'string' ? docenteReferencia.telefono.trim() : ''
            }
        })
        // dos solicitudes simultaneas del mismo estudiante pueden pasar el conteo a la vez: se vuelve a contar ya creada.
        // Se conservan las `maximo` mas antiguas (mismo orden por createdAt y _id para ambas peticiones) y la sobrante se borra
        const vigentes = await Prestamo.find(filtroActivas).select('_id').sort({createdAt: 1, _id: 1}).lean()
        if(vigentes.findIndex(p => String(p._id) === String(prestamo._id)) >= maximo){
            await Prestamo.deleteOne({_id: prestamo._id})
            return res.status(400).json({msg: mensajeMaximoSolicitudes(maximo)})
        }
        // lo mismo con el horario: dos estudiantes que piden la ultima unidad a la vez. Se vuelve a calcular con las
        // solicitudes que llegaron antes que esta; si ya no cabe, la mas nueva se borra
        const anteriores = (await prestamosActivosDe(recurso._id, {excluir: prestamo._id})).filter(p => llegoAntes(p, prestamo))
        if(picoOcupacion(anteriores, new Date(fechaRetiroProgramada).getTime(), new Date(fechaDevolucion).getTime()) + cantidad > cantidadDe(recurso)){
            await Prestamo.deleteOne({_id: prestamo._id})
            return res.status(400).json({msg: 'El recurso no esta disponible en ese horario: otra persona acaba de reservarlo'})
        }
        // HU-010: se avisa a los administradores que hay una solicitud pendiente de revision
        notificarAdministradores('solicitud_nueva', `${req.usuarioHeader.nombres} ${req.usuarioHeader.apellidos} solicito "${recurso.nombre}" `
            + `(${cantidad} unidad(es)) para retirarlo el ${formatearFechaHora(fechaRetiroProgramada)} y devolverlo el ${formatearFechaHora(fechaDevolucion)}.`, prestamo._id)
        res.status(201).json({msg: 'Solicitud de prestamo enviada correctamente', prestamo: datosPrestamo(prestamo)})
    }catch(error){
        res.status(500).json({msg: `Error al solicitar el prestamo - ${error}`})
    }
}

// HU-007: consultar las solicitudes del estudiante
const misPrestamos = async (req, res) => {
    const {estado} = req.query
    try{
        const filtro = {usuario: req.usuarioHeader._id}
        if(estado !== undefined){
            if(typeof estado !== 'string' || !ESTADOS_PRESTAMO.includes(estado)){
                return res.status(400).json({msg: 'Estado no valido'})
            }
            filtro.estado = estado
        }
        const prestamos = await Prestamo.find(filtro).populate('recurso', CAMPOS_RECURSO).sort({createdAt: -1})
        res.status(200).json({total: prestamos.length, prestamos: prestamos.map(datosPrestamo)})
    }catch(error){
        res.status(500).json({msg: `Error al consultar tus solicitudes - ${error}`})
    }
}

// detalle de un prestamo (lo ve su dueño o el administrador; solo el administrador recibe los datos del estudiante)
const detallePrestamo = async (req, res) => {
    try{
        const esAdmin = req.usuarioHeader.rol === 'administrador'
        let consulta = Prestamo.findById(req.params.id).populate('recurso', CAMPOS_RECURSO)
        if(esAdmin) consulta = consulta.populate('usuario', CAMPOS_USUARIO)
        const prestamo = await consulta
        if(!prestamo || (!esAdmin && !esDelUsuario(prestamo, req.usuarioHeader))){
            return res.status(404).json({msg: 'Solicitud no encontrada'})
        }
        res.status(200).json({prestamo: datosPrestamo(prestamo)})
    }catch(error){
        res.status(500).json({msg: `Error al consultar la solicitud - ${error}`})
    }
}

// HU-007: el estudiante cancela una solicitud que aun esta pendiente (una aprobada ya no se cancela), con motivo obligatorio
const cancelarPrestamo = async (req, res) => {
    const {motivoCancelacion} = req.body
    try{
        const prestamo = await Prestamo.findById(req.params.id)
        if(!prestamo || !esDelUsuario(prestamo, req.usuarioHeader)){
            return res.status(404).json({msg: 'Solicitud no encontrada'})
        }
        if(prestamo.estado !== 'pendiente'){
            return res.status(400).json({msg: 'Solo se puede cancelar una solicitud pendiente'})
        }
        prestamo.estado = 'cancelado'
        prestamo.codigoQR = undefined
        prestamo.motivoCancelacion = motivoCancelacion
        prestamo.canceladoEn = new Date()
        await prestamo.save()
        const recurso = await Recurso.findById(prestamo.recurso, 'nombre')
        // la cancelacion libera el horario (deja de contar en la disponibilidad) y se avisa a todos los administradores
        const estudiante = req.usuarioHeader
        notificarAdministradores('cancelado', `${estudiante.nombres} ${estudiante.apellidos} cancelo la solicitud de ${recurso?.nombre ?? 'un recurso'} `
            + `(${cantidadDe(prestamo)} unidad(es)): ${motivoCancelacion}`, prestamo._id)
        // un prestamo cancelado nunca se entrego: la respuesta no lleva datos de devolucion
        const {fechaDevolucionProgramada, fechaDevolucionReal, devolucion, ...datos} = datosPrestamo(prestamo)
        res.status(200).json({msg: 'Solicitud cancelada correctamente', prestamo: {
            ...datos,
            recurso: recurso ? {_id: recurso._id, nombre: recurso.nombre} : prestamo.recurso
        }})
    }catch(error){
        responderError(res, error, 'Error al cancelar la solicitud')
    }
}

// HU-008: historial de solicitudes del estudiante (filtros opcionales ?estado ?desde ?hasta) con un resumen por estado
const historialPrestamos = async (req, res) => {
    const {estado, desde, hasta} = req.query
    try{
        const filtro = {usuario: req.usuarioHeader._id}
        if(estado) filtro.estado = estado
        const rango = rangoFechas(desde, hasta)
        if(rango) filtro.createdAt = rango
        const prestamos = await Prestamo.find(filtro).populate('recurso', CAMPOS_RECURSO).sort({createdAt: -1})
        const resumen = Object.fromEntries(ESTADOS_PRESTAMO.map(e => [e, prestamos.filter(p => p.estado === e).length]))
        res.status(200).json({total: prestamos.length, resumen, prestamos: prestamos.map(datosPrestamo)})
    }catch(error){
        res.status(500).json({msg: `Error al consultar tu historial - ${error}`})
    }
}

// HU-003: el administrador consulta las solicitudes (por defecto todas; filtro opcional ?estado=pendiente)
const listarPrestamos = async (req, res) => {
    const {estado} = req.query
    try{
        const filtro = {}
        if(estado !== undefined){
            if(typeof estado !== 'string' || !ESTADOS_PRESTAMO.includes(estado)){
                return res.status(400).json({msg: 'Estado no valido'})
            }
            filtro.estado = estado
        }
        const prestamos = await Prestamo.find(filtro)
            .populate('usuario', CAMPOS_USUARIO)
            .populate('recurso', CAMPOS_RECURSO)
            .sort({createdAt: -1})
        res.status(200).json({total: prestamos.length, prestamos: prestamos.map(datosPrestamo)})
    }catch(error){
        res.status(500).json({msg: `Error al listar las solicitudes - ${error}`})
    }
}

// HU-003: aprobar una solicitud y generar su QR
const aprobarPrestamo = async (req, res) => {
    try{
        const prestamo = await Prestamo.findById(req.params.id)
        if(!prestamo){
            return res.status(404).json({msg: 'Solicitud no encontrada'})
        }
        if(prestamo.estado !== 'pendiente'){
            return res.status(400).json({msg: `No se puede aprobar una solicitud ${prestamo.estado}`})
        }
        const recurso = await Recurso.findById(prestamo.recurso)
        if(!recurso || recurso.estado === 'mantenimiento'){
            return res.status(400).json({msg: 'El recurso ya no esta disponible'})
        }
        // se vuelve a comprobar la capacidad con las solicitudes ya aprobadas o entregadas en ese horario.
        // Aprobar no cambia el estado del recurso: pasa a "prestado" al entregarlo
        const aprobadas = await prestamosActivosDe(recurso._id, {excluir: prestamo._id, estados: ['aprobado', 'entregado']})
        const capacidad = verificarCapacidad(recurso, aprobadas, {
            inicio: retiroProgramado(prestamo) ?? prestamo.createdAt ?? new Date(),
            fin: prestamo.fechaDevolucion,
            cantidad: cantidadDe(prestamo)
        })
        if(!capacidad.cabe){
            return res.status(400).json({msg: `${capacidad.msg}: ya hay otras solicitudes aprobadas`})
        }
        prestamo.estado = 'aprobado'
        prestamo.codigoQR = generarCodigoQR()
        prestamo.aprobadoPor = req.usuarioHeader._id
        await prestamo.save()
        const qr = await generarImagenQR(prestamo.codigoQR)
        const retiro = retiroProgramado(prestamo)
        notificar(prestamo.usuario, 'aprobado', `Tu solicitud de "${recurso.nombre}" (${cantidadDe(prestamo)} unidad(es)) fue aprobada. `
            + (retiro ? `Retiralo el ${formatearFechaHora(retiro)} en la asociacion estudiantil.` : 'Coordina el retiro del recurso con la asociacion estudiantil.'), prestamo._id)
        res.status(200).json({msg: 'Solicitud aprobada correctamente', prestamo: datosPrestamo(prestamo), qr})
    }catch(error){
        responderError(res, error, 'Error al aprobar la solicitud')
    }
}

// HU-003: rechazar una solicitud
const rechazarPrestamo = async (req, res) => {
    const {motivoRechazo} = req.body
    try{
        const prestamo = await Prestamo.findById(req.params.id)
        if(!prestamo){
            return res.status(404).json({msg: 'Solicitud no encontrada'})
        }
        if(prestamo.estado !== 'pendiente'){
            return res.status(400).json({msg: `No se puede rechazar una solicitud ${prestamo.estado}`})
        }
        prestamo.estado = 'rechazado'
        prestamo.motivoRechazo = motivoRechazo
        await prestamo.save()
        const recurso = await Recurso.findById(prestamo.recurso).select('nombre')
        notificar(prestamo.usuario, 'rechazado', `Tu solicitud de "${recurso?.nombre ?? 'el recurso'}" fue rechazada.${prestamo.motivoRechazo ? ` Motivo: ${prestamo.motivoRechazo}` : ''}`, prestamo._id)
        res.status(200).json({msg: 'Solicitud rechazada correctamente', prestamo: datosPrestamo(prestamo)})
    }catch(error){
        responderError(res, error, 'Error al rechazar la solicitud')
    }
}

// QR de una solicitud aprobada o entregada (lo ve el estudiante dueño o el administrador)
const verQR = async (req, res) => {
    try{
        const prestamo = await Prestamo.findById(req.params.id)
        const esAdmin = req.usuarioHeader.rol === 'administrador'
        if(!prestamo || (!esAdmin && !esDelUsuario(prestamo, req.usuarioHeader))){
            return res.status(404).json({msg: 'Solicitud no encontrada'})
        }
        if(!['aprobado', 'entregado'].includes(prestamo.estado) || !prestamo.codigoQR){
            return res.status(400).json({msg: 'La solicitud no tiene un QR disponible'})
        }
        const qr = await generarImagenQR(prestamo.codigoQR)
        res.status(200).json({estado: prestamo.estado, qr})
    }catch(error){
        res.status(500).json({msg: `Error al generar el QR - ${error}`})
    }
}

// unidades del recurso que ya estan fuera (prestamos entregados), sin contar el prestamo indicado
const unidadesEntregadas = async (recursoId, excluir) => (await prestamosActivosDe(recursoId, {excluir, estados: ['entregado']}))
    .reduce((total, p) => total + cantidadDe(p), 0)

const MSG_ESTADO_ESPERADO = {
    entrega: (estado) => `Solo se puede registrar la entrega de una solicitud aprobada (la solicitud esta ${estado})`,
    devolucion: (estado) => `Solo se puede registrar la devolucion de un prestamo entregado (la solicitud esta ${estado})`
}

// HU-003: registra la entrega (aprobado -> entregado) o la devolucion (entregado -> devuelto) de un prestamo.
// La comparten el escaneo del QR y las rutas por id. `esperada` es 'entrega', 'devolucion' o null (QR: segun el estado)
const registrarMovimiento = async (req, res, prestamo, esperada = null) => {
    const accion = prestamo.estado === 'aprobado' ? 'entrega' : prestamo.estado === 'entregado' ? 'devolucion' : null
    if(esperada && accion !== esperada){
        return res.status(400).json({msg: MSG_ESTADO_ESPERADO[esperada](prestamo.estado)})
    }
    if(!accion){
        return res.status(400).json({msg: `La solicitud esta ${prestamo.estado}`})
    }
    // no se entrega antes de la hora de retiro programada (menos ENTREGA_TOLERANCIA_MIN); las solicitudes antiguas no la tienen
    if(accion === 'entrega' && retiroProgramado(prestamo)){
        const programada = new Date(retiroProgramado(prestamo))
        if(Date.now() < programada.getTime() - toleranciaEntregaMin() * 60 * 1000){
            return res.status(400).json({msg: `Esta solicitud esta programada para retirarse el ${formatearFechaHora(programada)}, no se puede entregar antes`})
        }
    }
    const condicion = req.body.condicion || 'bueno'
    const esEscaneo = req.originalUrl?.includes('/api/prestamos/escanear')
    if(!esEscaneo && !req.file){
        return res.status(400).json({msg: 'Adjunta una foto de evidencia del movimiento'})
    }
    // declarar una perdida no es una entrega fisica: no se valida el horario ni el dia
    const esPerdida = accion === 'devolucion' && condicion === 'perdido'
    if(finesDeSemanaActivo() && !esPerdida && esFinDeSemana(new Date())){
        return res.status(400).json({msg: MSG_FIN_DE_SEMANA})
    }
    if(horarioActivo() && !esPerdida && !dentroDeHorario(new Date())){
        return res.status(400).json({msg: mensajeHorario()})
    }
    const recurso = await Recurso.findById(prestamo.recurso)
    if(!recurso){
        return res.status(404).json({msg: 'El recurso de esta solicitud ya no existe'})
    }
    // un recurso en mantenimiento no se entrega; con una sola unidad, "prestado" significa que ya esta fuera.
    // Con varias unidades se cuentan las que ya estan entregadas
    if(accion === 'entrega'){
        const cantidadRecurso = cantidadDe(recurso)
        const sinUnidades = recurso.estado === 'mantenimiento'
            || (cantidadRecurso <= 1 && recurso.estado === 'prestado')
            || (cantidadRecurso > 1 && (await unidadesEntregadas(recurso._id, prestamo._id)) + cantidadDe(prestamo) > cantidadRecurso)
        if(sinUnidades){
            return res.status(400).json({msg: 'El recurso no esta disponible para la entrega'})
        }
    }
    if(req.file && !cloudinaryConfigurado()){
        return res.status(503).json({msg: MSG_SIN_CLOUDINARY})
    }

    let evidencia = null
    try{
        if(req.file) evidencia = await subirImagen(req.file.buffer, 'polirent/evidencias')
        const admin = req.usuarioHeader
        const responsable = typeof req.body.responsable === 'string' ? req.body.responsable.trim() : ''
        const movimiento = {
            responsable: admin._id,
            responsableNombre: responsable || `${admin.nombres} ${admin.apellidos}`,
            observaciones: typeof req.body.observaciones === 'string' ? req.body.observaciones.trim() : '',
            condicion,
            ...(evidencia ? {evidencia} : {})
        }

        if(accion === 'entrega'){
            prestamo.estado = 'entregado'
            prestamo.fechaEntrega = new Date()
            prestamo.entrega = movimiento
            recurso.estado = 'prestado'
            await prestamo.save()
            await recurso.save()
            notificar(prestamo.usuario, 'entregado', `Se registro la entrega de "${recurso.nombre}". Devuelvelo antes del ${formatearFecha(prestamo.fechaDevolucion)}.`, prestamo._id)
            return res.status(200).json({
                msg: 'Entrega registrada correctamente',
                accion,
                prestamo: datosPrestamo(prestamo),
                recurso: {_id: recurso._id, nombre: recurso.nombre, estado: recurso.estado}
            })
        }

        prestamo.estado = 'devuelto'
        prestamo.fechaDevolucionReal = new Date()
        prestamo.codigoQR = undefined
        const perdidas = condicion === 'perdido' ? cantidadDe(prestamo) : 0
        prestamo.devolucion = {...movimiento, condicion, ...(perdidas ? {cantidadPerdida: perdidas} : {})}
        // en buen estado vuelve a disponible solo si no quedan otras unidades entregadas ni estaba en mantenimiento
        const estadoSinIncidente = async () => {
            if(recurso.estado === 'mantenimiento') return 'mantenimiento'
            const quedanFuera = cantidadDe(recurso) > 1 && (await unidadesEntregadas(recurso._id, prestamo._id)) > 0
            return quedanFuera ? 'prestado' : 'disponible'
        }
        await prestamo.save()
        if(perdidas){
            // perdida: se descuentan las unidades del inventario de forma atomica (nunca por debajo de 0) y se acumulan
            // en cantidadPerdida. Sin unidades el recurso pasa a mantenimiento; si quedan, sigue disponible (o prestado)
            const actualizado = await Recurso.findOneAndUpdate({_id: recurso._id, cantidad: {$gte: perdidas}},
                {$inc: {cantidad: -perdidas, cantidadPerdida: perdidas}}, {new: true})
                ?? await Recurso.findOneAndUpdate({_id: recurso._id}, {$set: {cantidad: 0}, $inc: {cantidadPerdida: perdidas}}, {new: true})
            const restantes = actualizado?.cantidad ?? Math.max(0, cantidadDe(recurso) - perdidas)
            recurso.cantidad = restantes
            recurso.cantidadPerdida = actualizado?.cantidadPerdida ?? (Number(recurso.cantidadPerdida) || 0) + perdidas
            recurso.estado = restantes === 0 ? 'mantenimiento' : await estadoSinIncidente()
            await Recurso.updateOne({_id: recurso._id}, {$set: {estado: recurso.estado}})
        }else{
            // danado o incompleto: queda en mantenimiento hasta que la asociacion lo revise (todas sus unidades)
            recurso.estado = condicion === 'bueno' ? await estadoSinIncidente() : 'mantenimiento'
            await recurso.save()
        }

        // el precio es por unidad: las penalizaciones se multiplican por la cantidad; el atraso es por hora si el
        // retiro y la devolucion estaban programados el mismo dia. Atraso y condicion (perdida, dano) se suman;
        // el atraso se mide hasta el momento en que se registra la devolucion (fechaDevolucionReal)
        const {items, total, sinPrecio} = calcularPenalizacionesDevolucion({
            precio: recurso.precio,
            cantidad: cantidadDe(prestamo),
            fechaRetiro: retiroProgramado(prestamo),
            fechaDevolucion: prestamo.fechaDevolucion,
            fechaDevolucionReal: prestamo.fechaDevolucionReal,
            condicion
        })
        const calculo = {penalizaciones: items, total, sinPrecio}
        // "Debes $5.10: perdida $5.00 + atraso $0.10"
        const desglose = resumenPenalizaciones(items, total)
        // porcentaje, formula y etiqueta son del calculo: no se guardan en el documento
        const documentosPenalizacion = calculo.penalizaciones.map(({porcentaje, formula, etiqueta, ...p}) => ({
            ...p,
            estado: 'pendiente',
            usuario: prestamo.usuario,
            prestamo: prestamo._id,
            recurso: recurso._id,
            registradaPor: admin._id
        }))
        const aCrear = documentosPenalizacion.length > 1
            ? [{
                usuario: prestamo.usuario,
                prestamo: prestamo._id,
                recurso: recurso._id,
                tipo: 'compuesta',
                monto: calculo.total,
                descripcion: documentosPenalizacion.map(p => p.descripcion).join('; '),
                estado: 'pendiente',
                registradaPor: admin._id,
                componentes: documentosPenalizacion
            }]
            : documentosPenalizacion
        const penalizaciones = aCrear.length ? await Penalizacion.insertMany(aCrear) : []
        const advertencias = calculo.sinPrecio ? ['El recurso no tiene precio registrado: no se generaron penalizaciones'] : []

        // responsableNombre de la devolucion es quien recibe el recurso de vuelta
        const notaPenalizacion = calculo.penalizaciones.length ? ` ${desglose}.` : ''
        notificar(prestamo.usuario, 'devuelto', condicion === 'perdido'
            ? `Se registro la perdida de "${recurso.nombre}". La registro ${movimiento.responsableNombre}.${notaPenalizacion}`
            : `Devolucion registrada de "${recurso.nombre}". Lo recibio ${movimiento.responsableNombre}. Gracias por devolverlo.${notaPenalizacion}`, prestamo._id)
        if(calculo.penalizaciones.length){
            const detalle = calculo.penalizaciones.map(p => `${p.descripcion}: ${formatoDolares(p.monto)}`).join('; ')
            notificar(prestamo.usuario, 'penalizacion', `Se registraron penalizaciones por "${recurso.nombre}": ${detalle}. Total: ${formatoDolares(calculo.total)}. `
                + `${desglose}. Regularizalas con la asociacion para poder solicitar otro recurso.`, prestamo._id,
                {detalleCorreo: calculo.penalizaciones.map(p => `${p.descripcion}: ${p.formula}`)})
        }
        res.status(200).json({
            msg: 'Devolucion registrada correctamente',
            accion,
            prestamo: datosPrestamo(prestamo),
            recurso: {_id: recurso._id, nombre: recurso.nombre, estado: recurso.estado,
                ...(perdidas ? {cantidad: recurso.cantidad, cantidadPerdida: recurso.cantidadPerdida} : {})},
            // mismo formato que GET /api/penalizaciones (diasAtraso, fechaRegistro, fechaPago...)
            penalizaciones: penalizaciones.map(datosPenalizacion),
            totalPenalizado: calculo.total,
            // desglose de cada concepto (calculo) y frase para mostrar: "Debes $5.10: perdida $5.00 + atraso $0.10"
            desglosePenalizaciones: calculo.penalizaciones.map(({tipo, monto, porcentaje, formula}) => ({tipo, monto, porcentaje, formula})),
            resumenPenalizaciones: desglose,
            advertencias
        })
    }catch(error){
        // si algo falla despues de subir la evidencia, se elimina para no dejar archivos huerfanos
        if(evidencia) await eliminarImagen(evidencia.publicId)
        throw error
    }
}

// HU-003: escanear el QR. Aprobado -> entrega (recurso prestado); entregado -> devolucion
const escanearQR = async (req, res) => {
    const {codigo} = req.body
    try{
        const prestamo = await Prestamo.findOne({codigoQR: codigo.toLowerCase()})
        if(!prestamo){
            return res.status(404).json({msg: 'Codigo QR no valido'})
        }
        await registrarMovimiento(req, res, prestamo)
    }catch(error){
        responderError(res, error, 'Error al procesar el QR')
    }
}

// HU-003: registrar la entrega o la devolucion por id (sin lector de QR)
const movimientoPorId = (esperada) => async (req, res) => {
    try{
        const prestamo = await Prestamo.findById(req.params.id)
        if(!prestamo){
            return res.status(404).json({msg: 'Solicitud no encontrada'})
        }
        await registrarMovimiento(req, res, prestamo, esperada)
    }catch(error){
        responderError(res, error, `Error al registrar la ${esperada}`)
    }
}
const entregarPrestamo = movimientoPorId('entrega')
const devolverPrestamo = movimientoPorId('devolucion')

export {solicitarPrestamo, misPrestamos, detallePrestamo, historialPrestamos, cancelarPrestamo, listarPrestamos, aprobarPrestamo, rechazarPrestamo,
    verQR, escanearQR, entregarPrestamo, devolverPrestamo, datosPrestamo}
