import {jest} from '@jest/globals'
import request from 'supertest'
import {v2 as cloudinary} from 'cloudinary'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import Penalizacion from '../src/models/Penalizacion.js'
import Notificacion from '../src/models/Notificacion.js'
import {crearTokenJWT} from '../src/helpers/jwtHelper.js'
import {consulta, documento} from './ayudantes.js'

// Etapa D: aviso de pago al administrador (sistema y correo), confirmacion al estudiante y rechazo del comprobante.
// Sin red: el correo sale por Brevo con fetch simulado.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const ID = '64b7f0f2a1b2c3d4e5f62d01'
const ESTUDIANTE = {_id: '64b7f0f2a1b2c3d4e5f62d02', rol: 'estudiante', versionSesion: 0, nombres: 'Ana', apellidos: 'Mora', correo: 'ana.mora@epn.edu.ec'}
const ADMIN = {_id: '64b7f0f2a1b2c3d4e5f62d03', rol: 'administrador', versionSesion: 0, nombres: 'Luis', apellidos: 'Paz', correo: 'luis.paz@epn.edu.ec'}
const ADMIN2 = {_id: '64b7f0f2a1b2c3d4e5f62d04', rol: 'administrador', versionSesion: 0, nombres: 'Eva', apellidos: 'Ruiz', correo: 'eva.ruiz@epn.edu.ec'}
const USUARIOS = [ESTUDIANTE, ADMIN, ADMIN2]
const token = (u) => `Bearer ${crearTokenJWT(u._id, u.rol)}`
const VARIABLES = ['NOTIFICAR_POR_CORREO', 'BREVO_API_KEY', 'CORREO_REMITENTE', 'CORREO_PROVIDER', 'CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET']
// el correo se envia sin esperar: se deja correr la cola de promesas
const esperarCorreos = async () => {
    for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r))
}
const correosEnviados = () => global.fetch.mock.calls.map(([url, opciones]) => ({url, ...JSON.parse(opciones.body)}))

let penalizacion
let otras
beforeEach(() => {
    Object.assign(process.env, {NOTIFICAR_POR_CORREO: 'true', BREVO_API_KEY: 'clave-brevo-de-prueba', CORREO_REMITENTE: 'polirent@prueba.ec',
        CLOUDINARY_CLOUD_NAME: 'nube', CLOUDINARY_API_KEY: 'clave', CLOUDINARY_API_SECRET: 'secreto'})
    global.fetch = jest.fn().mockResolvedValue({ok: true, status: 201})
    jest.spyOn(cloudinary.uploader, 'upload_stream').mockImplementation((opciones, cb) => ({
        end: () => cb(null, {secure_url: 'https://res.cloudinary.com/nube/polirent/comprobantes/c1.png', public_id: 'polirent/comprobantes/c1'})
    }))
    jest.spyOn(cloudinary.uploader, 'destroy').mockResolvedValue({result: 'ok'})
    // la sesion y la busqueda del correo de cada usuario usan Usuario.findById
    jest.spyOn(Usuario, 'findById').mockImplementation((id) => ({select: () => Promise.resolve(USUARIOS.find(u => u._id === String(id)) ?? null)}))
    jest.spyOn(Usuario, 'find').mockReturnValue({select: () => Promise.resolve([{_id: ADMIN._id}, {_id: ADMIN2._id}])})
    jest.spyOn(Notificacion, 'create').mockResolvedValue({})
    jest.spyOn(console, 'error').mockImplementation(() => {})
    penalizacion = documento({_id: ID, usuario: ESTUDIANTE._id, prestamo: 'pr1', tipo: 'danio', monto: 1, estado: 'pendiente',
        descripcion: 'Recurso devuelto danado', recurso: {nombre: 'Esfero'}})
    otras = []
    jest.spyOn(Penalizacion, 'findOne').mockImplementation((filtro) =>
        consulta(() => String(filtro.usuario) === ESTUDIANTE._id ? penalizacion : null))
    jest.spyOn(Penalizacion, 'findById').mockImplementation(() => consulta(() => penalizacion))
    // deuda restante del estudiante despues de pagar: esta penalizacion (si sigue abierta) y las demas
    jest.spyOn(Penalizacion, 'find').mockImplementation(() => consulta(() => [penalizacion, ...otras]
        .filter(p => ['pendiente', 'en_revision', 'parcial'].includes(p.estado))))
})
afterEach(() => {
    jest.restoreAllMocks()
    delete global.fetch
    for (const v of VARIABLES) delete process.env[v]
})

const subir = (referencia = 'TRX-004512') => request(app).put(`/api/penalizaciones/${ID}/comprobante`).set('Authorization', token(ESTUDIANTE))
    .attach('comprobante', Buffer.from('imagen'), {filename: 'pago.png', contentType: 'image/png'})
    .field('metodoPago', 'transferencia').field('referencia', referencia)
const pagar = () => request(app).put(`/api/penalizaciones/${ID}/pagar`).set('Authorization', token(ADMIN))

describe('D2. El estudiante sube el comprobante', () => {
    const MENSAJE = 'Ana Mora envio el comprobante de pago de $1.00 (Esfero). Revisalo para habilitar sus prestamos'

    test('aviso en el sistema a todos los administradores', async () => {
        const res = await subir()
        expect(res.status).toBe(200)
        for (const admin of [ADMIN, ADMIN2]) {
            expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({usuario: admin._id, tipo: 'penalizacion', mensaje: MENSAJE}))
        }
    })

    test('correo a cada administrador con el texto, el monto, el recurso y la referencia', async () => {
        await subir()
        await esperarCorreos()
        const correos = correosEnviados()
        expect(correos.map(c => c.to[0].email).sort()).toEqual([ADMIN2.correo, ADMIN.correo].sort())
        for (const correo of correos) {
            expect(correo.url).toBe('https://api.brevo.com/v3/smtp/email')
            expect(correo).toMatchObject({sender: {name: 'PoliRent', email: 'polirent@prueba.ec'}, subject: '[PoliRent] Comprobante de pago recibido'})
            expect(correo.textContent).toContain(MENSAJE)
            expect(correo.textContent).toContain('Monto: $1.00')
            expect(correo.textContent).toContain('Recurso: Esfero')
            expect(correo.textContent).toContain('Referencia: TRX-004512')
            expect(correo.htmlContent).toContain('Referencia: TRX-004512')
        }
        expect(global.fetch.mock.calls[0][1].headers['api-key']).toBe('clave-brevo-de-prueba')
    })

    test('si el correo falla la respuesta no cambia (solo se registra el error, sin la clave)', async () => {
        global.fetch = jest.fn().mockResolvedValue({ok: false, status: 401})
        const res = await subir()
        expect(res.status).toBe(200)
        expect(res.body.penalizacion.estado).toBe('en_revision')
        await esperarCorreos()
        expect(console.error).toHaveBeenCalledWith(expect.stringContaining('Brevo respondio 401'))
        expect(console.error.mock.calls.flat().join(' ')).not.toContain('clave-brevo-de-prueba')
        global.fetch = jest.fn().mockRejectedValue(new Error('sin red'))
        expect((await subir()).status).toBe(200)
    })

    test('un comprobante nuevo que reemplaza al anterior vuelve a avisar a los administradores (sistema y correo)', async () => {
        penalizacion.estado = 'en_revision'
        penalizacion.comprobante = {url: 'https://res.cloudinary.com/c0.png', publicId: 'polirent/comprobantes/c0', referencia: 'TRX-1'}
        const res = await subir('TRX-2')
        expect(res.status).toBe(200)
        expect(cloudinary.uploader.destroy.mock.calls.map(([id]) => id)).toContain('polirent/comprobantes/c0')
        for (const admin of [ADMIN, ADMIN2]) {
            expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({usuario: admin._id, tipo: 'penalizacion', mensaje: MENSAJE}))
        }
        await esperarCorreos()
        const correos = correosEnviados()
        expect(correos).toHaveLength(2)
        for (const correo of correos) expect(correo.textContent).toContain('Referencia: TRX-2')
    })

    test('sin proveedor de correo solo queda el aviso en el sistema', async () => {
        delete process.env.BREVO_API_KEY
        await subir()
        await esperarCorreos()
        expect(global.fetch).not.toHaveBeenCalled()
        expect(Notificacion.create).toHaveBeenCalledTimes(2)
    })
})

describe('D3. El administrador confirma el pago', () => {
    test('al pagar la ultima penalizacion el estudiante queda habilitado (sistema y correo)', async () => {
        penalizacion.estado = 'en_revision'
        const res = await pagar()
        expect(res.status).toBe(200)
        const mensaje = 'Tu pago de $1.00 fue confirmado. Ya puedes solicitar nuevos prestamos'
        expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({usuario: ESTUDIANTE._id, tipo: 'penalizacion', mensaje}))
        await esperarCorreos()
        expect(correosEnviados()).toEqual([expect.objectContaining({to: [{email: ESTUDIANTE.correo}], textContent: expect.stringContaining(mensaje)})])
    })

    test('si aun le quedan penalizaciones el mensaje dice cuanto falta', async () => {
        otras = [{monto: 0.1, estado: 'pendiente'}, {monto: 5, estado: 'en_revision'}]
        await pagar()
        expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({usuario: ESTUDIANTE._id, mensaje: 'Tu pago fue confirmado. Aun tienes $5.10 pendientes'}))
    })
})

describe('D4. El administrador rechaza el comprobante', () => {
    test('notificacion y correo al estudiante con el motivo', async () => {
        penalizacion.estado = 'en_revision'
        penalizacion.comprobante = {url: 'https://res.cloudinary.com/c0.png', publicId: 'polirent/comprobantes/c0'}
        const res = await request(app).put(`/api/penalizaciones/${ID}/rechazar-comprobante`).set('Authorization', token(ADMIN))
            .send({motivoRechazoComprobante: 'La imagen no se lee'})
        expect(res.status).toBe(200)
        expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({usuario: ESTUDIANTE._id, mensaje: expect.stringContaining('Motivo: La imagen no se lee')}))
        await esperarCorreos()
        expect(correosEnviados()).toEqual([expect.objectContaining({to: [{email: ESTUDIANTE.correo}], textContent: expect.stringContaining('Motivo: La imagen no se lee')})])
    })
})
