import {jest} from '@jest/globals'
import crypto from 'crypto'
import request from 'supertest'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import {enviarCorreo, proveedorCorreo} from '../src/helpers/correoHelper.js'

// Etapa E: verificacion de la cuenta por correo (enlace al backend) y helper de correo Brevo/SMTP. Sin red ni base de datos.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const VARIABLES = ['BREVO_API_KEY', 'CORREO_REMITENTE', 'CORREO_PROVIDER', 'BACKEND_PUBLIC_URL', 'VERIFICAR_CORREO', 'VERIFICACION_ESPERA_SEG', 'FRONTEND_URL',
    'SMTP_HOST', 'SMTP_USER', 'SMTP_PASS']
const REGISTRO = {nombres: 'Ana', apellidos: 'Mora', cedula: '1710034065', correo: 'ana.mora@epn.edu.ec', telefono: '0991234567', facultad: 'FIS', password: 'Clave1234'}
const hash = (token) => crypto.createHash('sha256').update(token).digest('hex')
const conBrevo = () => Object.assign(process.env, {BREVO_API_KEY: 'clave-brevo-de-prueba', CORREO_REMITENTE: 'polirent@prueba.ec',
    BACKEND_PUBLIC_URL: 'https://backendpolirent.onrender.com'})
// token del enlace enviado en el correo simulado
const tokenDelCorreo = (llamada = 0) => JSON.parse(global.fetch.mock.calls[llamada][1].body).textContent.match(/token=([a-f0-9]{64})/)[1]

let guardado
beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue({ok: true, status: 201})
    guardado = null
    jest.spyOn(Usuario, 'exists').mockResolvedValue(null)
    jest.spyOn(Usuario.prototype, 'save').mockImplementation(async function () {
        guardado = this
        return this
    })
    jest.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => {
    jest.restoreAllMocks()
    delete global.fetch
    for (const v of VARIABLES) delete process.env[v]
})

const registrar = () => request(app).post('/api/registro').send(REGISTRO)

describe('E1. Helper de correo (Brevo por HTTP o SMTP)', () => {
    test('auto: Brevo si hay clave y remitente, si no SMTP, si no ninguno', () => {
        expect(proveedorCorreo()).toBeNull()
        Object.assign(process.env, {SMTP_HOST: 'smtp.local', SMTP_USER: 'u', SMTP_PASS: 'p'})
        expect(proveedorCorreo()).toBe('smtp')
        conBrevo()
        expect(proveedorCorreo()).toBe('brevo')
        process.env.CORREO_PROVIDER = 'smtp'
        expect(proveedorCorreo()).toBe('smtp')
        process.env.CORREO_PROVIDER = 'ninguno'
        expect(proveedorCorreo()).toBeNull()
    })

    test('Brevo: POST con api-key y el cuerpo esperado; sin proveedor no envia', async () => {
        expect(await enviarCorreo({para: 'a@epn.edu.ec', asunto: 'x', texto: 't', html: '<p>h</p>'})).toBe(false)
        conBrevo()
        process.env.CORREO_REMITENTE_NOMBRE = 'Asociacion'
        expect(await enviarCorreo({para: 'a@epn.edu.ec', asunto: 'Hola', texto: 't', html: '<p>h</p>'})).toBe(true)
        const [url, opciones] = global.fetch.mock.calls[0]
        expect(url).toBe('https://api.brevo.com/v3/smtp/email')
        expect(opciones).toMatchObject({method: 'POST', headers: {'api-key': 'clave-brevo-de-prueba', 'content-type': 'application/json'}})
        expect(JSON.parse(opciones.body)).toEqual({sender: {name: 'Asociacion', email: 'polirent@prueba.ec'}, to: [{email: 'a@epn.edu.ec'}],
            subject: 'Hola', htmlContent: '<p>h</p>', textContent: 't'})
        delete process.env.CORREO_REMITENTE_NOMBRE
    })

    test('un error de Brevo lanza solo el codigo (sin la clave ni el cuerpo)', async () => {
        conBrevo()
        global.fetch = jest.fn().mockResolvedValue({ok: false, status: 401, text: async () => 'clave-brevo-de-prueba'})
        await expect(enviarCorreo({para: 'a@epn.edu.ec', asunto: 'x', texto: 't', html: 'h'})).rejects.toThrow(/^Brevo respondio 401$/)
    })
})

describe('E3. Registro', () => {
    test('con proveedor: cuenta sin verificar, solo el hash guardado y correo con el enlace al backend', async () => {
        conBrevo()
        const res = await registrar()
        expect(res.status).toBe(201)
        expect(res.body.msg).toBe('Cuenta creada. Revisa tu correo institucional para verificarla')
        expect(res.body.usuario).toMatchObject({correo: REGISTRO.correo, rol: 'estudiante', emailVerificado: false})
        const token = tokenDelCorreo()
        expect(JSON.stringify(res.body)).not.toContain(token)
        expect(guardado.emailVerificado).toBe(false)
        expect(guardado.tokenVerificacionHash).toBe(hash(token))
        expect(guardado.verificacionExpira.getTime() - Date.now()).toBeGreaterThan(23.9 * 3600e3)
        const correo = JSON.parse(global.fetch.mock.calls[0][1].body)
        expect(correo.to).toEqual([{email: REGISTRO.correo}])
        expect(correo.textContent).toContain(`https://backendpolirent.onrender.com/api/auth/verificar-correo?token=${token}`)
    })

    test('sin proveedor la cuenta se crea ya verificada (nadie queda fuera)', async () => {
        const res = await registrar()
        expect(res.status).toBe(201)
        expect(res.body.msg).toBe('Usuario registrado correctamente, ya puedes iniciar sesion')
        expect(guardado.emailVerificado).toBe(true)
        expect(global.fetch).not.toHaveBeenCalled()
    })

    test('con VERIFICAR_CORREO=false tampoco se pide verificacion', async () => {
        conBrevo()
        process.env.VERIFICAR_CORREO = 'false'
        await registrar()
        expect(guardado.emailVerificado).toBe(true)
        expect(global.fetch).not.toHaveBeenCalled()
    })

    test('si el envio falla el registro responde igual y la cuenta queda sin verificar', async () => {
        conBrevo()
        global.fetch = jest.fn().mockRejectedValue(new Error('sin red'))
        const res = await registrar()
        expect(res.status).toBe(201)
        expect(guardado.emailVerificado).toBe(false)
        expect(console.error).toHaveBeenCalledWith(expect.stringContaining('No se pudo enviar el correo de verificacion'))
    })
})

describe('E4. GET /api/auth/verificar-correo', () => {
    const TOKEN = 'a'.repeat(64)
    const verificar = (query) => request(app).get(`/api/auth/verificar-correo${query}`)

    test('token valido: marca la cuenta, borra el token y responde la pagina de exito', async () => {
        const actualizar = jest.spyOn(Usuario, 'findOneAndUpdate').mockResolvedValue({_id: 'u1', emailVerificado: true})
        process.env.FRONTEND_URL = 'https://polirent.netlify.app'
        const res = await verificar(`?token=${TOKEN}`)
        expect(res.status).toBe(200)
        expect(res.headers['content-type']).toMatch(/text\/html/)
        expect(res.headers['content-security-policy']).toMatch(/default-src 'none'/)
        expect(res.headers['cache-control']).toBe('no-store')
        expect(res.text).toContain('<h1>Cuenta verificada</h1>')
        expect(res.text).toContain('Tu correo quedo confirmado. Ya puedes iniciar sesion en PoliRent.')
        expect(res.text).toContain('Ir a iniciar sesion')
        expect(res.text).toContain('href="https://polirent.netlify.app/login"')
        expect(res.text).not.toMatch(/<script|src=/)
        const [filtro, cambios] = actualizar.mock.calls[0]
        expect(filtro).toEqual({tokenVerificacionHash: hash(TOKEN), verificacionExpira: {$gt: expect.any(Date)}})
        expect(cambios).toEqual({$set: {emailVerificado: true}, $unset: {tokenVerificacionHash: 1, verificacionExpira: 1}})
    })

    test('token expirado o ya usado: 400 con la sugerencia de pedir otro', async () => {
        // el filtro exige la caducidad vigente y el token se borra al usarlo: en ambos casos no hay coincidencia
        jest.spyOn(Usuario, 'findOneAndUpdate').mockResolvedValue(null)
        const res = await verificar(`?token=${TOKEN}`)
        expect(res.status).toBe(400)
        expect(res.headers['cache-control']).toBe('no-store')
        expect(res.text).toContain('<h1>No pudimos verificar tu cuenta</h1>')
        expect(res.text).toContain('El enlace no es valido o ya expiro. Pide uno nuevo desde la pantalla de inicio de sesion.')
    })

    test.each([
        ['sin token', ''],
        ['token manipulado', `?token=${'z'.repeat(64)}`],
        ['token corto', '?token=abc'],
        ['operador NoSQL', '?token[$ne]=x'],
        ['arreglo', `?token=${TOKEN}&token=${TOKEN}`],
        ['html inyectado', '?token=<script>alert(1)</script>']
    ])('%s -> 400 sin consultar la base de datos', async (_, query) => {
        const actualizar = jest.spyOn(Usuario, 'findOneAndUpdate')
        const res = await verificar(query)
        expect(res.status).toBe(400)
        expect(res.text).not.toContain('<script>alert')
        expect(actualizar).not.toHaveBeenCalled()
    })
})

describe('E5. POST /api/auth/reenviar-verificacion', () => {
    const MENSAJE = 'Si el correo esta registrado y sin verificar, enviaremos un nuevo enlace'
    const reenviar = (correo = REGISTRO.correo) => request(app).post('/api/auth/reenviar-verificacion').send({correo})

    test('con cuenta sin verificar: token nuevo (invalida el anterior), respetando la espera minima', async () => {
        conBrevo()
        const actualizar = jest.spyOn(Usuario, 'findOneAndUpdate').mockResolvedValue({_id: 'u1', correo: REGISTRO.correo, nombres: 'Ana'})
        const res = await reenviar(' Ana.Mora@epn.edu.ec ')
        expect(res.status).toBe(200)
        expect(res.body).toEqual({msg: MENSAJE})
        const [filtro, cambios] = actualizar.mock.calls[0]
        expect(filtro).toMatchObject({correo: REGISTRO.correo, emailVerificado: false})
        const limite = filtro.$or[0].verificacionEnviadaEn.$lte
        expect(Date.now() - limite.getTime()).toBeGreaterThanOrEqual(59e3)
        expect(cambios.$set.tokenVerificacionHash).toBe(hash(tokenDelCorreo()))
        expect(JSON.stringify(res.body)).not.toContain(tokenDelCorreo())
    })

    test('sin cuenta, ya verificada o dentro de la espera: la misma respuesta y ningun correo', async () => {
        conBrevo()
        jest.spyOn(Usuario, 'findOneAndUpdate').mockResolvedValue(null)
        const res = await reenviar('nadie@epn.edu.ec')
        expect(res.status).toBe(200)
        expect(res.body).toEqual({msg: MENSAJE})
        expect(global.fetch).not.toHaveBeenCalled()
    })

    test('la espera es configurable (VERIFICACION_ESPERA_SEG)', async () => {
        conBrevo()
        process.env.VERIFICACION_ESPERA_SEG = '300'
        const actualizar = jest.spyOn(Usuario, 'findOneAndUpdate').mockResolvedValue(null)
        await reenviar()
        const limite = actualizar.mock.calls[0][0].$or[0].verificacionEnviadaEn.$lte
        expect(Date.now() - limite.getTime()).toBeGreaterThanOrEqual(299e3)
    })

    test('correo invalido u operadores: 400', async () => {
        expect((await reenviar({$ne: null})).status).toBe(400)
        expect((await reenviar('no-es-correo')).status).toBe(400)
    })
})

describe('E6. Login', () => {
    const login = () => request(app).post('/api/login').send({correo: REGISTRO.correo, password: 'Clave1234'})
    const usuario = (cambios) => ({_id: '64b7f0f2a1b2c3d4e5f62e01', rol: 'estudiante', versionSesion: 0, nombres: 'Ana', apellidos: 'Mora',
        correo: REGISTRO.correo, matchPassword: async () => true, ...cambios})

    test('sin verificar responde 403 (no 401) con el mensaje', async () => {
        jest.spyOn(Usuario, 'findOne').mockResolvedValue(usuario({emailVerificado: false}))
        const res = await login()
        expect(res.status).toBe(403)
        expect(res.body).toEqual({msg: 'Verifica tu correo: te enviamos un enlace de verificacion'})
    })

    test('verificada, o cuenta anterior sin el campo, o administrador: inicia sesion', async () => {
        for (const cambios of [{emailVerificado: true}, {}, {rol: 'administrador'}]) {
            jest.spyOn(Usuario, 'findOne').mockResolvedValue(usuario(cambios))
            const res = await login()
            expect(res.status).toBe(200)
            expect(res.body.usuario.emailVerificado).toBe(true)
        }
    })

    test('la contraseña se valida antes que la verificacion', async () => {
        jest.spyOn(Usuario, 'findOne').mockResolvedValue(usuario({emailVerificado: false, matchPassword: async () => false}))
        const res = await login()
        expect(res.status).toBe(401)
        expect(res.body.msg).toBe('Contraseña incorrecta')
    })
})
