import {jest} from '@jest/globals'
import {plantillaCorreo, plantillaPagina, urlSegura, escaparHTML} from '../src/helpers/plantillasCorreo.js'
import {enviarCorreoVerificacion, enviarCorreoRecuperacion, enviarCorreoNotificacion} from '../src/config/mailer.js'

// Plantilla de los correos y de la pagina de verificacion. Sin red: Brevo se simula con fetch.

const MALICIOSO = '<img src=x onerror="alert(1)">'
const BASE = {titulo: 'Solicitud rechazada', saludo: 'Hola Ana,', parrafos: ['Tu solicitud fue rechazada.'],
    boton: {texto: 'Ir a PoliRent', url: 'https://polirent.netlify.app'}, nota: 'Nota de prueba.'}
const VARIABLES = ['BREVO_API_KEY', 'CORREO_REMITENTE', 'CORREO_PROVIDER', 'FRONTEND_URL', 'CORREO_LOGO_URL']
const ocurrencias = (texto, buscado) => texto.split(buscado).length - 1

afterEach(() => {
    for (const v of VARIABLES) delete process.env[v]
    delete global.fetch
})

describe('plantillaCorreo', () => {
    test('HTML para clientes de correo: tablas, estilos en linea, 600 px y sin recursos externos', () => {
        const {html} = plantillaCorreo(BASE)
        expect(html).toMatch(/^<!DOCTYPE html>\n<html lang="es">/)
        expect(html).toContain('<meta charset="utf-8">')
        expect(html).toContain('<meta name="viewport" content="width=device-width, initial-scale=1">')
        expect(html).toContain('max-width:600px')
        expect(html).toContain('role="presentation"')
        expect(html).not.toMatch(/<script|<link|<style|@import|url\(/i)
        // marca, titulo, saludo, nota y pie
        expect(html).toMatch(/>PoliRent<\/span>/)
        expect(html).toContain('>Solicitud rechazada</h1>')
        expect(html).toContain('Hola Ana,')
        expect(html).toContain('Nota de prueba.')
        expect(html).toContain('PoliRent - Gestion de prestamos de recursos, ESFOT - EPN')
        expect(html).toContain('Este es un mensaje automatico, no respondas a este correo.')
    })

    test('incluye el boton y la URL en texto por si el boton no funciona', () => {
        const {html} = plantillaCorreo(BASE)
        expect(ocurrencias(html, 'href="https://polirent.netlify.app"')).toBe(2)
        expect(html).toContain('>Ir a PoliRent</a>')
        expect(html).toContain('>https://polirent.netlify.app</a>')
        expect(html).toContain('Si el boton no funciona')
    })

    test('escapa el HTML malicioso del nombre, los motivos y el titulo', () => {
        const {html} = plantillaCorreo({...BASE, titulo: `Aviso ${MALICIOSO}`, saludo: `Hola ${MALICIOSO},`,
            parrafos: [`Motivo: ${MALICIOSO} & 'comillas'`], nota: MALICIOSO})
        expect(html).not.toContain('<img src=x')
        expect(html).not.toContain('onerror="')
        expect(html).toContain('&lt;img src=x onerror=&quot;alert(1)&quot;&gt;')
        expect(html).toContain('&amp; &#39;comillas&#39;')
    })

    test.each([
        ['javascript:', 'javascript:alert(1)'],
        ['data:', 'data:text/html,<b>hola</b>'],
        ['ftp:', 'ftp://polirent.ec/archivo'],
        ['relativa', '/login'],
        ['con espacios', 'https://polirent.ec/a b'],
        ['vacia', '']
    ])('rechaza la URL %s: el correo va sin boton', (_, url) => {
        const {html, texto} = plantillaCorreo({...BASE, boton: {texto: 'Abrir', url}})
        expect(html).not.toContain('Abrir')
        expect(html).not.toContain('Si el boton no funciona')
        expect(texto).not.toContain('Abrir')
        expect(urlSegura(url)).toBeNull()
    })

    test('acepta http y https', () => {
        expect(urlSegura('http://localhost:4000/a?b=1')).toBe('http://localhost:4000/a?b=1')
        expect(urlSegura('https://polirent.ec')).toBe('https://polirent.ec')
    })

    test('el & de una URL se escapa dentro del href', () => {
        const {html} = plantillaCorreo({...BASE, boton: {texto: 'Abrir', url: 'https://polirent.ec/?a=1&b="2"'}})
        expect(html).toContain('href="https://polirent.ec/?a=1&amp;b=&quot;2&quot;"')
    })

    test('version de texto plano equivalente, sin etiquetas', () => {
        const {texto} = plantillaCorreo({...BASE, parrafos: ['Tu solicitud fue rechazada.', `Motivo: ${MALICIOSO}`]})
        expect(texto).toBe([
            'PoliRent',
            'Solicitud rechazada',
            'Hola Ana,',
            'Tu solicitud fue rechazada.',
            `Motivo: ${MALICIOSO}`,
            'Ir a PoliRent: https://polirent.netlify.app',
            'Nota de prueba.',
            '--\nPoliRent - Gestion de prestamos de recursos, ESFOT - EPN\nEste es un mensaje automatico, no respondas a este correo.'
        ].join('\n\n'))
    })

    test('CORREO_LOGO_URL muestra la imagen con alt="PoliRent"; una URL que no es http(s) se ignora', () => {
        process.env.CORREO_LOGO_URL = 'https://res.cloudinary.com/polirent/logo.png'
        expect(plantillaCorreo(BASE).html).toContain('<img src="https://res.cloudinary.com/polirent/logo.png" alt="PoliRent"')
        process.env.CORREO_LOGO_URL = 'javascript:alert(1)'
        const {html} = plantillaCorreo(BASE)
        expect(html).not.toContain('<img')
        expect(html).toMatch(/>PoliRent<\/span>/)
    })
})

describe('correos del sistema con la plantilla', () => {
    const TOKEN = 'f'.repeat(64)
    const enviados = () => global.fetch.mock.calls.map(([, opciones]) => JSON.parse(opciones.body))
    beforeEach(() => {
        Object.assign(process.env, {BREVO_API_KEY: 'clave', CORREO_REMITENTE: 'polirent@prueba.ec'})
        global.fetch = jest.fn().mockResolvedValue({ok: true, status: 201})
    })

    test('verificacion: boton, nota de 24 horas y el token solo dentro del enlace', async () => {
        const enlace = `https://backendpolirent.onrender.com/api/auth/verificar-correo?token=${TOKEN}`
        await enviarCorreoVerificacion({correo: 'ana@epn.edu.ec', nombres: MALICIOSO}, enlace, 24)
        const [correo] = enviados()
        expect(correo.subject).toBe('[PoliRent] Verifica tu correo')
        expect(correo.htmlContent).toContain('>Verificar mi correo</a>')
        expect(correo.htmlContent).toContain('El enlace es valido por 24 horas. Si no creaste la cuenta, ignora este correo.')
        expect(correo.htmlContent).not.toContain('<img src=x')
        for (const cuerpo of [correo.htmlContent, correo.textContent]) {
            expect(ocurrencias(cuerpo, TOKEN)).toBeGreaterThan(0)
            expect(ocurrencias(cuerpo, TOKEN)).toBe(ocurrencias(cuerpo, enlace))
        }
    })

    test('recuperacion: el nombre se escapa y el token solo va dentro del enlace', async () => {
        process.env.FRONTEND_URL = 'https://polirent.netlify.app'
        await enviarCorreoRecuperacion({correo: 'ana@epn.edu.ec', nombres: MALICIOSO}, TOKEN)
        const [correo] = enviados()
        const enlace = `https://polirent.netlify.app/recuperar-clave/${TOKEN}`
        expect(correo.subject).toBe('[PoliRent] Recupera tu contraseña')
        expect(correo.htmlContent).toContain('>Restablecer contraseña</a>')
        expect(correo.htmlContent).not.toContain('<img src=x')
        for (const cuerpo of [correo.htmlContent, correo.textContent]) {
            expect(ocurrencias(cuerpo, TOKEN)).toBe(ocurrencias(cuerpo, enlace))
        }
    })

    test('notificacion: motivo escapado y boton "Ir a PoliRent" solo si existe FRONTEND_URL', async () => {
        await enviarCorreoNotificacion({correo: 'ana@epn.edu.ec', nombres: 'Ana'}, 'Solicitud rechazada', `Motivo: ${MALICIOSO}`, ['Recurso: Esfero'])
        process.env.FRONTEND_URL = 'https://polirent.netlify.app/'
        await enviarCorreoNotificacion({correo: 'ana@epn.edu.ec', nombres: 'Ana'}, 'Solicitud rechazada', 'Sin motivo')
        const [sinBoton, conBoton] = enviados()
        expect(sinBoton.subject).toBe('[PoliRent] Solicitud rechazada')
        expect(sinBoton.htmlContent).not.toContain('Ir a PoliRent')
        expect(sinBoton.htmlContent).toContain(escaparHTML(`Motivo: ${MALICIOSO}`))
        expect(sinBoton.htmlContent).not.toContain('<img src=x')
        expect(sinBoton.textContent).toContain('Recurso: Esfero')
        expect(conBoton.htmlContent).toContain('href="https://polirent.netlify.app"')
        expect(conBoton.textContent).toContain('Ir a PoliRent: https://polirent.netlify.app')
    })
})

describe('plantillaPagina (verificacion del correo)', () => {
    test('exito: check verde, titulo, frase y boton', () => {
        const html = plantillaPagina({titulo: 'Cuenta verificada', texto: 'Tu correo quedo confirmado.', exito: true,
            boton: {texto: 'Ir a iniciar sesion', url: 'https://polirent.netlify.app/login'}})
        expect(html).toContain('<html lang="es">')
        expect(html).toContain('<meta name="viewport"')
        expect(html).toMatch(/<svg[^>]*aria-label="Correcto"[\s\S]*#16a34a/)
        expect(html).toContain('<a class="boton" href="https://polirent.netlify.app/login">Ir a iniciar sesion</a>')
        expect(html).not.toMatch(/<script|src=|<link|@import|url\(/i)
    })

    test('error: icono de aviso naranja; sin URL valida no hay boton; el texto se escapa', () => {
        const html = plantillaPagina({titulo: MALICIOSO, texto: MALICIOSO, exito: false, boton: {texto: 'Ir', url: 'javascript:alert(1)'}})
        expect(html).toMatch(/<svg[^>]*aria-label="Aviso"[\s\S]*#ea580c/)
        expect(html).not.toContain('class="boton" href')
        expect(html).not.toContain('<img src=x')
    })
})
