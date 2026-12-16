// Plantillas HTML de PoliRent: correos (plantillaCorreo) y la pagina de verificacion de la cuenta (plantillaPagina).
// Sin dependencias: funciones que devuelven cadenas. Los correos usan tablas y estilos en linea (lo que aceptan
// Gmail, Outlook y los clientes moviles), sin scripts, sin fuentes ni hojas externas.
// Colores y tipografia copiados de frontend/src/index.css para que se parezcan a la app.

const COLORES = {
    marca: '#014e6a',       // polirent-deep: nombre PoliRent en el navbar
    acento: '#28afcb',      // polirent-cyan: franja superior
    titulo: '#0b2447',      // epn-900
    boton: '#0b63e5',       // brand-600 (texto blanco con contraste suficiente)
    texto: '#1e293b',       // slate-800
    suave: '#64748b',       // slate-500
    fondo: '#f1f5f9',       // slate-100
    borde: '#e2e8f0',       // slate-200
    exito: '#16a34a',       // green-600
    error: '#ea580c'        // orange-600
}
// la app usa Plus Jakarta Sans; en el correo no se cargan fuentes externas, asi que se cae a las del sistema
const FUENTE = "'Plus Jakarta Sans','Segoe UI',Roboto,Helvetica,Arial,sans-serif"
const PIE = 'PoliRent - Gestion de prestamos de recursos, ESFOT - EPN'
const AVISO_AUTOMATICO = 'Este es un mensaje automatico, no respondas a este correo.'

// todo texto dinamico (nombres, recursos, motivos) se escapa antes de ponerlo en el HTML
const escaparHTML = (texto) => String(texto ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]))

/** Devuelve la URL si es http o https (sin espacios ni saltos de linea); si no, null */
const urlSegura = (url) => {
    if (typeof url !== 'string' || !url.trim() || /\s/.test(url.trim())) return null
    try {
        const {protocol} = new URL(url.trim())
        return protocol === 'http:' || protocol === 'https:' ? url.trim() : null
    } catch {
        return null
    }
}

// boton solo si trae texto y una URL http(s) valida
const botonValido = (boton) => {
    const url = urlSegura(boton?.url)
    return url && boton?.texto ? {texto: String(boton.texto), url} : null
}

const cabeceraHTML = () => {
    const logo = urlSegura(process.env.CORREO_LOGO_URL)
    const contenido = logo
        ? `<img src="${escaparHTML(logo)}" alt="PoliRent" width="160" style="display:block;margin:0 auto;border:0;max-width:160px;height:auto">`
        : `<span style="font-family:${FUENTE};font-size:30px;font-weight:800;letter-spacing:-0.5px;color:${COLORES.marca}">PoliRent</span>`
    return `<tr><td align="center" style="padding:28px 24px 20px">${contenido}</td></tr>`
}

/**
 * Correo con la marca de PoliRent.
 * @param {{titulo: string, saludo?: string, parrafos?: string[], boton?: {texto: string, url: string}, nota?: string}} datos
 *   textos sin escapar (se escapan aqui); el boton se omite si la URL no es http(s)
 * @returns {{html: string, texto: string}} HTML para clientes de correo y la version en texto plano
 */
const plantillaCorreo = ({titulo, saludo, parrafos = [], boton, nota} = {}) => {
    const lineas = parrafos.filter((p) => p !== undefined && p !== null && String(p).trim() !== '')
    const accion = botonValido(boton)
    const parrafo = (t, estilo = '') => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${COLORES.texto};${estilo}">${escaparHTML(t)}</p>`

    const botonHTML = accion ? `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:28px auto 12px">
<tr><td align="center" bgcolor="${COLORES.boton}" style="border-radius:10px;background:${COLORES.boton}">
<a href="${escaparHTML(accion.url)}" target="_blank" rel="noopener" style="display:inline-block;padding:14px 32px;font-family:${FUENTE};font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:10px">${escaparHTML(accion.texto)}</a>
</td></tr></table>
<p style="margin:0 0 8px;font-size:13px;line-height:1.5;color:${COLORES.suave};text-align:center">Si el boton no funciona, copia y pega este enlace en tu navegador:</p>
<p style="margin:0 0 16px;font-size:13px;line-height:1.5;text-align:center;word-break:break-all"><a href="${escaparHTML(accion.url)}" target="_blank" rel="noopener" style="color:${COLORES.boton};text-decoration:underline">${escaparHTML(accion.url)}</a></p>` : ''

    const notaHTML = nota
        ? `<p style="margin:20px 0 0;padding-top:16px;border-top:1px solid ${COLORES.borde};font-size:13px;line-height:1.5;color:${COLORES.suave}">${escaparHTML(nota)}</p>`
        : ''

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<title>${escaparHTML(titulo)}</title>
</head>
<body style="margin:0;padding:0;background:${COLORES.fondo};font-family:${FUENTE};color:${COLORES.texto}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COLORES.fondo}">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%">
${cabeceraHTML()}
<tr><td style="background:#ffffff;border:1px solid ${COLORES.borde};border-top:4px solid ${COLORES.acento};border-radius:12px;padding:32px 28px;font-family:${FUENTE}">
<h1 style="margin:0 0 20px;font-size:22px;line-height:1.3;font-weight:800;color:${COLORES.titulo}">${escaparHTML(titulo)}</h1>
${saludo ? parrafo(saludo) : ''}
${lineas.map((p) => parrafo(p)).join('\n')}
${botonHTML}
${notaHTML}
</td></tr>
<tr><td align="center" style="padding:20px 16px 8px;font-family:${FUENTE};font-size:12px;line-height:1.6;color:${COLORES.suave}">
${escaparHTML(PIE)}<br>${escaparHTML(AVISO_AUTOMATICO)}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`

    const texto = [
        'PoliRent',
        String(titulo ?? ''),
        saludo,
        ...lineas.map(String),
        accion && `${accion.texto}: ${accion.url}`,
        nota,
        `--\n${PIE}\n${AVISO_AUTOMATICO}`
    ].filter(Boolean).join('\n\n')

    return {html, texto}
}

// iconos SVG en linea (sin archivos externos): check verde y aviso naranja
const ICONOS = {
    exito: `<svg class="icono" viewBox="0 0 24 24" width="56" height="56" role="img" aria-label="Correcto"><circle cx="12" cy="12" r="11" fill="${COLORES.exito}"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    error: `<svg class="icono" viewBox="0 0 24 24" width="56" height="56" role="img" aria-label="Aviso"><circle cx="12" cy="12" r="11" fill="${COLORES.error}"/><path d="M12 6.5v7" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="17" r="1.4" fill="#ffffff"/></svg>`
}

/**
 * Pagina HTML independiente (sin scripts ni recursos externos) para mostrar un resultado, p. ej. la verificacion del correo.
 * @param {{titulo: string, texto: string, exito: boolean, boton?: {texto: string, url: string}}} datos
 */
const plantillaPagina = ({titulo, texto, exito, boton}) => {
    const accion = botonValido(boton)
    return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escaparHTML(titulo)} - PoliRent</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:${COLORES.fondo};color:${COLORES.texto};font-family:${FUENTE};-webkit-font-smoothing:antialiased}
main{width:100%;max-width:440px;text-align:center}
.marca{display:inline-block;margin-bottom:20px;font-size:28px;font-weight:800;letter-spacing:-0.5px;color:${COLORES.marca}}
.tarjeta{background:#ffffff;border:1px solid ${COLORES.borde};border-top:4px solid ${COLORES.acento};border-radius:16px;padding:36px 28px;box-shadow:0 10px 30px rgba(15,23,42,0.08)}
.icono{display:block;margin:0 auto 16px}
h1{margin:0 0 12px;font-size:22px;line-height:1.3;font-weight:800;color:${COLORES.titulo}}
p{margin:0;font-size:16px;line-height:1.6}
.boton{display:inline-block;margin-top:28px;padding:14px 32px;border-radius:10px;background:${COLORES.boton};color:#ffffff;font-weight:700;text-decoration:none}
.boton:hover{background:${COLORES.titulo}}
.boton:focus-visible{outline:3px solid ${COLORES.acento};outline-offset:3px}
footer{margin-top:20px;font-size:12px;color:${COLORES.suave}}
@media (prefers-color-scheme: dark){
body{background:#020617;color:#e2e8f0}
.marca{color:#ffffff}
.tarjeta{background:#0f172a;border-color:#1e293b;box-shadow:none}
h1{color:#ffffff}
footer{color:#94a3b8}
}
</style>
</head>
<body>
<main>
<span class="marca">PoliRent</span>
<div class="tarjeta">
${exito ? ICONOS.exito : ICONOS.error}
<h1>${escaparHTML(titulo)}</h1>
<p>${escaparHTML(texto)}</p>
${accion ? `<a class="boton" href="${escaparHTML(accion.url)}">${escaparHTML(accion.texto)}</a>` : ''}
</div>
<footer>${escaparHTML(PIE)}</footer>
</main>
</body>
</html>`
}

export {COLORES, escaparHTML, urlSegura, plantillaCorreo, plantillaPagina}
