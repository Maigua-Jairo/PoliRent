import nodemailer from 'nodemailer'
import {plantillaCorreo, escaparHTML} from '../helpers/plantillasCorreo.js'

// Envio de correos con un solo punto de salida, enviarCorreo({para, asunto, texto, html}).
// Proveedor segun CORREO_PROVIDER (auto por defecto):
//   - brevo: API HTTP de Brevo con fetch nativo (BREVO_API_KEY, CORREO_REMITENTE, CORREO_REMITENTE_NOMBRE).
//     Render gratuito bloquea los puertos SMTP salientes; la API HTTP si funciona.
//   - smtp:  nodemailer con SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS (MAIL_FROM opcional).
//   - auto:  Brevo si hay BREVO_API_KEY, si no SMTP si esta configurado, si no ninguno.
// Nunca se registran claves, tokens ni el cuerpo del correo.
const URL_BREVO = 'https://api.brevo.com/v3/smtp/email'
const TIEMPO_MAXIMO_MS = 10000

const smtpListo = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)
// Brevo exige un remitente verificado en su panel
const brevoListo = () => Boolean(process.env.BREVO_API_KEY && process.env.CORREO_REMITENTE)

/** 'brevo' | 'smtp' | null segun CORREO_PROVIDER y las variables definidas */
const proveedorCorreo = () => {
    const elegido = (process.env.CORREO_PROVIDER || 'auto').trim().toLowerCase()
    if(elegido === 'brevo') return brevoListo() ? 'brevo' : null
    if(elegido === 'smtp') return smtpListo() ? 'smtp' : null
    if(elegido !== 'auto') return null
    return brevoListo() ? 'brevo' : smtpListo() ? 'smtp' : null
}

// indica si hay un proveedor de correo listo (Brevo o SMTP)
const correoConfigurado = () => proveedorCorreo() !== null

let transportador = null
// el transporte se crea al primer envio para leer las variables ya cargadas por dotenv
const obtenerTransportador = () => {
    if(!transportador){
        const puerto = Number(process.env.SMTP_PORT) || 587
        transportador = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: puerto,
            secure: puerto === 465,
            auth: {user: process.env.SMTP_USER, pass: process.env.SMTP_PASS}
        })
    }
    return transportador
}

// url publica del frontend (primer origen de FRONTEND_URL) para armar los enlaces de los correos
const urlFrontend = () =>
    (process.env.FRONTEND_URL?.split(',')[0].trim() || 'http://localhost:5173').replace(/\/$/, '')

const nombreRemitente = () => process.env.CORREO_REMITENTE_NOMBRE?.trim() || 'PoliRent'
const remitenteSMTP = () => process.env.MAIL_FROM
    || (process.env.CORREO_REMITENTE ? `${nombreRemitente()} <${process.env.CORREO_REMITENTE}>` : `PoliRent <${process.env.SMTP_USER}>`)

/**
 * Envia un correo con el proveedor configurado.
 * @returns {Promise<boolean>} true si se envio; false si no hay proveedor. Lanza error si el proveedor falla
 */
const enviarCorreo = async ({para, asunto, texto, html}) => {
    const proveedor = proveedorCorreo()
    if(!proveedor) return false
    if(proveedor === 'brevo'){
        const respuesta = await fetch(URL_BREVO, {
            method: 'POST',
            headers: {'api-key': process.env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json'},
            body: JSON.stringify({
                sender: {name: nombreRemitente(), email: process.env.CORREO_REMITENTE},
                to: [{email: para}],
                subject: asunto,
                htmlContent: html,
                textContent: texto
            }),
            signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS)
        })
        // solo el codigo: el cuerpo de la respuesta podria repetir datos del correo
        if(!respuesta.ok) throw new Error(`Brevo respondio ${respuesta.status}`)
        return true
    }
    await obtenerTransportador().sendMail({from: remitenteSMTP(), to: para, subject: asunto, text: texto, html})
    return true
}

// boton "Ir a PoliRent" solo si FRONTEND_URL esta definida (sin ella el correo va sin boton)
const botonPoliRent = () => process.env.FRONTEND_URL?.trim() ? {texto: 'Ir a PoliRent', url: urlFrontend()} : undefined

// envia al correo institucional el enlace para restablecer la clave
const enviarCorreoRecuperacion = async ({correo, nombres}, token) => {
    const enlace = `${urlFrontend()}/recuperar-clave/${token}`
    const {html, texto} = plantillaCorreo({
        titulo: 'Recupera tu contraseña',
        saludo: `Hola ${nombres},`,
        parrafos: ['Recibimos una solicitud para restablecer la contraseña de tu cuenta en PoliRent.'],
        boton: {texto: 'Restablecer contraseña', url: enlace},
        nota: 'El enlace es valido por 15 minutos. Si no solicitaste el cambio, ignora este correo; tu contraseña no se modificara.'
    })
    await enviarCorreo({para: correo, asunto: '[PoliRent] Recupera tu contraseña', texto, html})
}

// envia al correo el aviso de una notificacion del sistema (HU-010); asunto con el prefijo [PoliRent].
// El mensaje puede traer texto del usuario (motivos): la plantilla lo escapa.
// detalle: lineas extra solo para el correo (p. ej. monto, recurso y referencia de un comprobante)
const enviarCorreoNotificacion = async ({correo, nombres}, asunto, mensaje, detalle = []) => {
    const {html, texto} = plantillaCorreo({
        titulo: asunto,
        saludo: `Hola ${nombres},`,
        parrafos: [mensaje, ...detalle.filter(Boolean)],
        boton: botonPoliRent()
    })
    await enviarCorreo({para: correo, asunto: `[PoliRent] ${asunto}`, texto, html})
}

// enlace de verificacion de la cuenta (apunta al backend: funciona sin pantalla nueva en el frontend)
const enviarCorreoVerificacion = async ({correo, nombres}, enlace, horas) => {
    const {html, texto} = plantillaCorreo({
        titulo: 'Verifica tu correo',
        saludo: `Hola ${nombres},`,
        parrafos: ['Gracias por registrarte. Confirma tu correo institucional para activar tu cuenta de PoliRent.'],
        boton: {texto: 'Verificar mi correo', url: enlace},
        nota: `El enlace es valido por ${horas} horas. Si no creaste la cuenta, ignora este correo.`
    })
    await enviarCorreo({para: correo, asunto: '[PoliRent] Verifica tu correo', texto, html})
}

// solo para pruebas: olvida el transporte creado para que se vuelva a crear con la configuracion actual
const reiniciarTransportador = () => {
    transportador = null
}

export {proveedorCorreo, correoConfigurado, enviarCorreo, enviarCorreoRecuperacion, enviarCorreoNotificacion, enviarCorreoVerificacion,
    escaparHTML, urlFrontend, reiniciarTransportador}
