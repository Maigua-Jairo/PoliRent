// Envio por correo de las notificaciones importantes (config/mailer.js: Brevo por HTTP o SMTP, sin dependencias nuevas).
// enviarCorreo({para, asunto, texto, html}) es la unica salida de correo del sistema (se reexporta aqui).
// Mejor esfuerzo y sin bloquear: se dispara sin esperar, un fallo solo se registra en consola y nunca rompe ni
// retrasa la respuesta. Sin proveedor de correo o con NOTIFICAR_POR_CORREO=false se omite en silencio.
// Nunca incluye tokens, contrasenas ni enlaces con secretos: solo el texto de la notificacion y la URL publica.
import Usuario from '../models/Usuario.js'
import {correoConfigurado, enviarCorreoNotificacion, enviarCorreo, proveedorCorreo} from '../config/mailer.js'
import {notificarPorCorreo} from './politicasHelper.js'

const ASUNTOS = {
    solicitud_nueva: 'Nueva solicitud de préstamo',
    aprobado: 'Solicitud aprobada',
    rechazado: 'Solicitud rechazada',
    cancelado: 'Solicitud cancelada',
    entregado: 'Recurso entregado',
    devuelto: 'Devolución registrada',
    recordatorio: 'Recordatorio de devolución',
    vencido: 'Préstamo vencido',
    penalizacion: 'Penalización registrada'
}

// eventos que tambien llegan por correo: solicitud nueva y cancelacion (administradores), aprobada y rechazada,
// recordatorio y vencimiento, devolucion y penalizaciones (estudiante)
const TIPOS_CON_CORREO = new Set(['solicitud_nueva', 'aprobado', 'rechazado', 'cancelado', 'recordatorio', 'vencido', 'devuelto', 'penalizacion'])

const correoActivo = () => notificarPorCorreo() && correoConfigurado()

/**
 * Envia por correo el aviso de una notificacion sin esperar el resultado.
 * @returns {Promise<boolean> | null}  la promesa del envio (true si se envio) o null si no corresponde enviar
 */
const enviarAvisoPorCorreo = (usuarioId, tipo, mensaje, detalle = [], asunto) => {
    if (!TIPOS_CON_CORREO.has(tipo) || !correoActivo()) return null
    return (async () => {
        const usuario = await Usuario.findById(usuarioId).select('correo nombres')
        if (!usuario?.correo) return false
        await enviarCorreoNotificacion(usuario, asunto || ASUNTOS[tipo] || 'Notificación', mensaje, detalle)
        return true
    })().catch((error) => {
        console.error(`No se pudo enviar el correo (${tipo}): ${error.message}`)
        return false
    })
}

export {ASUNTOS, TIPOS_CON_CORREO, correoActivo, enviarAvisoPorCorreo, enviarCorreo, proveedorCorreo}
