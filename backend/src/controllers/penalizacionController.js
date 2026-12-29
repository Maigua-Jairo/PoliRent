import Penalizacion from '../models/Penalizacion.js'
import {textoTerminos} from '../helpers/politicasHelper.js'
import {resumenPenalizaciones, sumar, formatoDolares, deudaPenalizaciones} from '../helpers/penalizacionHelper.js'
import {notificar, notificarAdministradores} from '../helpers/notificacionHelper.js'
import {rangoFechas} from '../helpers/reporteHelper.js'
import {MSG_CONFLICTO, esConflictoVersion} from '../helpers/responseHelper.js'
import {cloudinaryConfigurado, subirImagen, eliminarImagen} from '../config/cloudinary.js'
import {componentesDe, montoEnEstados, coincideEstado, actualizarResumenCompuesto} from '../helpers/penalizacionCompuestaHelper.js'

const CAMPOS_USUARIO = 'nombres apellidos cedula correo'
const MSG_SIN_CLOUDINARY = 'La subida de imagenes no esta disponible: falta configurar Cloudinary'
const MSG_NO_ENCONTRADA = 'Penalizacion no encontrada'

// comprobante que se envia al cliente (nunca el publicId de cloudinary)
const datosComprobante = (c) => c?.url
    ? {
        url: c.url,
        subidoEn: c.subidoEn ?? null,
        referencia: c.referencia ?? '',
        metodoPago: c.metodoPago ?? 'deposito',
        observaciones: c.observaciones ?? ''
    }
    : null

// prestamo poblado con nombres claros (como en datosPrestamo); si no esta poblado, el id
const datosPrestamoPenalizacion = (pr) => pr && typeof pr === 'object' && 'estado' in pr
    ? {
        _id: pr._id,
        estado: pr.estado,
        fechaDevolucionProgramada: pr.fechaDevolucion,
        fechaDevolucionReal: pr.fechaDevolucionReal,
        ...(pr.docenteReferencia ? {docenteReferencia: pr.docenteReferencia} : {})
    }
    : pr

const datosComponente = (componente) => ({
    idOriginal: componente.idOriginal ?? null,
    tipo: componente.tipo,
    monto: componente.monto,
    diasAtraso: componente.dias ?? null,
    horasAtraso: componente.horas ?? null,
    descripcion: componente.descripcion ?? '',
    estado: componente.estado,
    fechaPago: componente.fechaPago ?? null,
    motivoAnulacion: componente.motivoAnulacion ?? '',
    comprobante: datosComprobante(componente.comprobante),
    motivoRechazoComprobante: componente.motivoRechazoComprobante ?? '',
    fechaRevision: componente.fechaRevision ?? null
})

const datosPenalizacion = (p) => ({
    _id: p._id,
    tipo: p.tipo,
    monto: p.monto,
    montoPendiente: montoEnEstados(p, ['pendiente', 'en_revision']),
    montoEnRevision: montoEnEstados(p, ['en_revision']),
    montoPagado: montoEnEstados(p, ['pagada']),
    ...(Array.isArray(p.componentes) && p.componentes.length
        ? {componentes: p.componentes.map(datosComponente)}
        : {}),
    // dias de atraso (solo en el tipo atraso); en la base de datos sigue siendo dias
    diasAtraso: p.dias ?? null,
    // horas de atraso cuando el prestamo era del mismo dia (cobro por hora); null en los demas casos
    horasAtraso: p.horas ?? null,
    descripcion: p.descripcion,
    estado: p.estado,
    // fecha en que se registro la penalizacion (createdAt) y del pago (null si aun no esta pagada)
    fechaRegistro: p.createdAt ?? null,
    fechaPago: p.fechaPago ?? null,
    motivoAnulacion: p.motivoAnulacion,
    comprobante: datosComprobante(p.comprobante),
    motivoRechazoComprobante: p.motivoRechazoComprobante ?? '',
    fechaRevision: p.fechaRevision ?? null,
    usuario: p.usuario,
    recurso: p.recurso,
    prestamo: datosPrestamoPenalizacion(p.prestamo),
    createdAt: p.createdAt,
    updatedAt: p.updatedAt
})

const nombreRecurso = (p) => p.recurso?.nombre ?? 'el recurso'
const tieneEstado = (penalizacion, estados) => estados.some(estado => coincideEstado(penalizacion, estado))
const idsComprobantes = (componentes) => [...new Set(componentes.map(componente => componente.comprobante?.publicId).filter(Boolean))]

const modificarComponentes = (penalizacion, estados, modificar) => {
    const seleccionados = componentesDe(penalizacion).filter(componente => estados.includes(componente.estado))
    for(const componente of seleccionados) modificar(componente)
    if(Array.isArray(penalizacion.componentes) && penalizacion.componentes.length){
        actualizarResumenCompuesto(penalizacion)
    }
    return seleccionados
}

const buscarPenalizacion = async (id, propietario) => {
    const filtroPropietario = propietario ? {usuario: propietario} : {}
    let penalizacion = propietario
        ? await Penalizacion.findOne({_id: id, ...filtroPropietario}).populate('recurso', 'nombre')
        : await Penalizacion.findById(id).populate('recurso', 'nombre')
    if(!penalizacion){
        penalizacion = await Penalizacion.findOne({'componentes.idOriginal': id, ...filtroPropietario}).populate('recurso', 'nombre')
    }
    return penalizacion
}

// terminos y condiciones con las tarifas y el horario vigentes (publico)
const verTerminos = (req, res) => {
    res.status(200).json(textoTerminos())
}

// el estudiante consulta sus penalizaciones (?estado opcional), lo que adeuda y el atraso que acumula
const misPenalizaciones = async (req, res) => {
    const {estado} = req.query
    try{
        const filtro = {usuario: req.usuarioHeader._id}
        const [penalizaciones, resumen] = await Promise.all([
            Penalizacion.find(filtro).populate('recurso', 'nombre precio imagen categoria').populate('prestamo', '_id').sort({createdAt: -1}),
            resumenPenalizaciones(req.usuarioHeader._id)
        ])
        const visibles = estado ? penalizaciones.filter(p => coincideEstado(p, estado)) : penalizaciones
        res.status(200).json({
            total: visibles.length,
            // pendientes + en revision: siguen siendo deuda hasta que el administrador confirme el pago
            totalAdeudado: resumen.totalAdeudado,
            totalEnRevision: resumen.totalEnRevision,
            totalAtrasoEnCurso: resumen.totalAtrasoEnCurso,
            atrasoEnCurso: resumen.atrasoEnCurso,
            penalizaciones: visibles.map(datosPenalizacion)
        })
    }catch(error){
        res.status(500).json({msg: `Error al consultar tus penalizaciones - ${error}`})
    }
}

// el administrador consulta las penalizaciones (?estado ?usuario ?desde ?hasta); ?estado=en_revision es la cola de revision
const listarPenalizaciones = async (req, res) => {
    const {estado, usuario, desde, hasta} = req.query
    try{
        const filtro = {}
        if(usuario) filtro.usuario = usuario
        const rango = rangoFechas(desde, hasta)
        if(rango) filtro.createdAt = rango
        const consultadas = await Penalizacion.find(filtro)
            .populate('usuario', CAMPOS_USUARIO)
            .populate('recurso', 'nombre categoria precio')
            .populate('prestamo', 'estado fechaDevolucion fechaDevolucionReal docenteReferencia')
            .sort({createdAt: -1})
        const penalizaciones = estado ? consultadas.filter(p => coincideEstado(p, estado)) : consultadas
        res.status(200).json({
            total: penalizaciones.length,
            totalPendiente: sumar(penalizaciones.map(p => ({monto: montoEnEstados(p, ['pendiente'])})), 'monto'),
            totalEnRevision: sumar(penalizaciones.map(p => ({monto: montoEnEstados(p, ['en_revision'])})), 'monto'),
            penalizaciones: penalizaciones.map(datosPenalizacion)
        })
    }catch(error){
        res.status(500).json({msg: `Error al listar las penalizaciones - ${error}`})
    }
}

// busca la penalizacion y comprueba que este en uno de los estados permitidos; responde 404 / 400 si no
const buscarEnEstado = async (req, res, estados, msgEstado) => {
    const penalizacion = await buscarPenalizacion(req.params.id)
    if(!penalizacion){
        res.status(404).json({msg: MSG_NO_ENCONTRADA})
        return null
    }
    if(!tieneEstado(penalizacion, estados)){
        res.status(400).json({msg: msgEstado})
        return null
    }
    return penalizacion
}

// 400 si otra peticion modifico la penalizacion a la vez; si no, 500 con el patron de siempre
const responderError = (res, error, texto) => esConflictoVersion(error)
    ? res.status(400).json({msg: MSG_CONFLICTO})
    : res.status(500).json({msg: `${texto} - ${error}`})

// el estudiante sube la foto del comprobante de pago (multipart, campo "comprobante"): pendiente/en_revision -> en_revision
const enviarComprobante = async (req, res) => {
    const estudiante = req.usuarioHeader
    let subido = null
    try{
        // la penalizacion debe ser suya: si es de otro estudiante responde igual que si no existiera
        const penalizacion = await buscarPenalizacion(req.params.id, estudiante._id)
        if(!penalizacion){
            return res.status(404).json({msg: MSG_NO_ENCONTRADA})
        }
        if(!tieneEstado(penalizacion, ['pendiente', 'en_revision'])){
            return res.status(400).json({msg: 'Solo se puede enviar comprobante de penalizaciones pendientes'})
        }
        if(!req.file){
            return res.status(400).json({msg: 'Adjunta el comprobante de pago'})
        }
        if(!cloudinaryConfigurado()){
            return res.status(503).json({msg: MSG_SIN_CLOUDINARY})
        }
        subido = await subirImagen(req.file.buffer, 'polirent/comprobantes')
        // en revision, el comprobante nuevo reemplaza al anterior
        const anteriores = idsComprobantes(componentesDe(penalizacion)
            .filter(componente => ['pendiente', 'en_revision'].includes(componente.estado)))
        const texto = (v) => typeof v === 'string' ? v.trim() : ''
        const comprobante = {
            url: subido.url,
            publicId: subido.publicId,
            subidoEn: new Date(),
            referencia: texto(req.body.referencia),
            metodoPago: texto(req.body.metodoPago) || 'deposito',
            observaciones: texto(req.body.observaciones)
        }
        modificarComponentes(penalizacion, ['pendiente', 'en_revision'], componente => {
            componente.estado = 'en_revision'
            componente.comprobante = comprobante
            componente.motivoRechazoComprobante = undefined
        })
        if(!Array.isArray(penalizacion.componentes) || !penalizacion.componentes.length){
            penalizacion.estado = 'en_revision'
            penalizacion.comprobante = comprobante
            penalizacion.motivoRechazoComprobante = undefined
        }
        await penalizacion.save()
        const conservados = new Set(idsComprobantes(componentesDe(penalizacion)))
        for(const id of anteriores){
            if(!conservados.has(id)) await eliminarImagen(id)
        }
        // aviso en el sistema y por correo a todos los administradores (el correo no bloquea la respuesta)
        const monto = formatoDolares(montoEnEstados(penalizacion, ['en_revision']))
        await notificarAdministradores('penalizacion',
            `${estudiante.nombres} ${estudiante.apellidos} envio el comprobante de pago de ${monto} (${nombreRecurso(penalizacion)}). Revisalo para habilitar sus prestamos`,
            penalizacion.prestamo, {asuntoCorreo: 'Comprobante de pago recibido', detalleCorreo: [`Monto: ${monto}`, `Recurso: ${nombreRecurso(penalizacion)}`,
                comprobante.referencia ? `Referencia: ${comprobante.referencia}` : '']})
        res.status(200).json({msg: 'Comprobante enviado, el administrador lo revisara', penalizacion: datosPenalizacion(penalizacion)})
    }catch(error){
        // si algo falla despues de subir la imagen, se elimina para no dejar archivos huerfanos
        if(subido) await eliminarImagen(subido.publicId)
        responderError(res, error, 'Error al enviar el comprobante')
    }
}

// el administrador registra el pago: con el comprobante revisado (en_revision) o en efectivo (pendiente)
const pagarPenalizacion = async (req, res) => {
    try{
        const penalizacion = await buscarEnEstado(req, res, ['pendiente', 'en_revision'], 'Solo se pueden pagar penalizaciones pendientes o en revision')
        if(!penalizacion) return
        const ahora = new Date()
        const montoPagado = montoEnEstados(penalizacion, ['pendiente', 'en_revision'])
        modificarComponentes(penalizacion, ['pendiente', 'en_revision'], componente => {
            componente.estado = 'pagada'
            componente.fechaPago = ahora
            componente.revisadaPor = req.usuarioHeader._id
            componente.fechaRevision = ahora
        })
        if(!Array.isArray(penalizacion.componentes) || !penalizacion.componentes.length){
            penalizacion.estado = 'pagada'
            penalizacion.fechaPago = ahora
            penalizacion.revisadaPor = req.usuarioHeader._id
            penalizacion.fechaRevision = ahora
        }
        // el comprobante se conserva como respaldo del pago
        await penalizacion.save()
        // sin otras penalizaciones pendientes o en revision el estudiante queda habilitado para pedir prestamos
        const restante = await deudaPenalizaciones(penalizacion.usuario)
        await notificar(penalizacion.usuario, 'penalizacion', restante.total > 0
            ? `Tu pago fue confirmado. Aun tienes ${formatoDolares(restante.total)} pendientes`
            : `Tu pago de ${formatoDolares(montoPagado)} fue confirmado. Ya puedes solicitar nuevos prestamos`, penalizacion.prestamo,
            {asuntoCorreo: 'Pago confirmado'})
        res.status(200).json({msg: 'Pago registrado correctamente', penalizacion: datosPenalizacion(penalizacion)})
    }catch(error){
        responderError(res, error, 'Error al registrar el pago')
    }
}

// el administrador rechaza el comprobante (en_revision -> pendiente); el estudiante puede subir otro
const rechazarComprobante = async (req, res) => {
    try{
        const penalizacion = await buscarEnEstado(req, res, ['en_revision'], 'Solo se puede rechazar el comprobante de una penalizacion en revision')
        if(!penalizacion) return
        const ahora = new Date()
        const anteriores = idsComprobantes(componentesDe(penalizacion)
            .filter(componente => componente.estado === 'en_revision'))
        const motivo = req.body.motivoRechazoComprobante.trim()
        const montoRechazado = montoEnEstados(penalizacion, ['en_revision'])
        modificarComponentes(penalizacion, ['en_revision'], componente => {
            componente.estado = 'pendiente'
            componente.motivoRechazoComprobante = motivo
            componente.comprobante = undefined
            componente.revisadaPor = req.usuarioHeader._id
            componente.fechaRevision = ahora
        })
        if(!Array.isArray(penalizacion.componentes) || !penalizacion.componentes.length){
            penalizacion.estado = 'pendiente'
            penalizacion.motivoRechazoComprobante = motivo
            penalizacion.comprobante = undefined
            penalizacion.revisadaPor = req.usuarioHeader._id
            penalizacion.fechaRevision = ahora
        }
        await penalizacion.save()
        const conservados = new Set(idsComprobantes(componentesDe(penalizacion)))
        for(const id of anteriores){
            if(!conservados.has(id)) await eliminarImagen(id)
        }
        await notificar(penalizacion.usuario, 'penalizacion', `Se rechazo tu comprobante de pago de ${formatoDolares(montoRechazado)} por "${nombreRecurso(penalizacion)}". `
            + `Motivo: ${motivo}. Puedes enviar un nuevo comprobante.`, penalizacion.prestamo, {asuntoCorreo: 'Comprobante rechazado'})
        res.status(200).json({msg: 'Comprobante rechazado correctamente', penalizacion: datosPenalizacion(penalizacion)})
    }catch(error){
        responderError(res, error, 'Error al rechazar el comprobante')
    }
}

// el administrador anula una penalizacion (por ejemplo, el estudiante repuso el articulo)
const anularPenalizacion = async (req, res) => {
    try{
        const penalizacion = await buscarEnEstado(req, res, ['pendiente', 'en_revision'], 'Solo se pueden anular penalizaciones pendientes o en revision')
        if(!penalizacion) return
        const motivo = req.body.motivoAnulacion.trim()
        modificarComponentes(penalizacion, ['pendiente', 'en_revision'], componente => {
            componente.estado = 'anulada'
            componente.motivoAnulacion = motivo
        })
        if(!Array.isArray(penalizacion.componentes) || !penalizacion.componentes.length){
            penalizacion.estado = 'anulada'
            penalizacion.motivoAnulacion = motivo
        }
        await penalizacion.save()
        await notificar(penalizacion.usuario, 'penalizacion', `Se anulo la penalizacion de ${formatoDolares(montoEnEstados(penalizacion, ['anulada']))} por "${nombreRecurso(penalizacion)}". Motivo: ${motivo}`, penalizacion.prestamo,
            {asuntoCorreo: 'Penalización anulada'})
        res.status(200).json({msg: 'Penalizacion anulada correctamente', penalizacion: datosPenalizacion(penalizacion)})
    }catch(error){
        responderError(res, error, 'Error al anular la penalizacion')
    }
}

export {verTerminos, misPenalizaciones, listarPenalizaciones, enviarComprobante, pagarPenalizacion, rechazarComprobante, anularPenalizacion, datosPenalizacion}
