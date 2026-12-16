import Notificacion from '../models/Notificacion.js'
import Usuario from '../models/Usuario.js'
import {enviarAvisoPorCorreo} from './correoHelper.js'

const formatearFecha = (fecha) => new Date(fecha).toLocaleDateString('es-EC', {timeZone: 'America/Guayaquil'})

// guarda la notificacion y, si corresponde (correoHelper), tambien la envia al correo sin esperar el envio.
// detalleCorreo: lineas extra solo para el correo; asuntoCorreo: titulo propio del correo (por defecto el del tipo). Nunca lanza error: un fallo de notificacion o de correo no debe
// romper la accion principal (aprobar, entregar, etc.)
const notificar = async (usuarioId, tipo, mensaje, prestamoId, {detalleCorreo = [], asuntoCorreo} = {}) => {
    try{
        const notificacion = await Notificacion.create({usuario: usuarioId, prestamo: prestamoId, tipo, mensaje})
        enviarAvisoPorCorreo(usuarioId, tipo, mensaje, detalleCorreo, asuntoCorreo)
        return notificacion
    }catch(error){
        console.error(`No se pudo generar la notificacion (${tipo}): ${error.message}`)
        return null
    }
}

// avisa a todos los administradores (por ejemplo, cuando llega o se cancela una solicitud)
const notificarAdministradores = async (tipo, mensaje, prestamoId, opciones = {}) => {
    try{
        const administradores = await Usuario.find({rol: 'administrador'}).select('_id')
        await Promise.all(administradores.map(a => notificar(a._id, tipo, mensaje, prestamoId, opciones)))
    }catch(error){
        console.error(`No se pudo notificar a los administradores: ${error.message}`)
    }
}

export {notificar, notificarAdministradores, formatearFecha}
