import {jest} from '@jest/globals'
import request from 'supertest'
import nodemailer from 'nodemailer'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import Recurso from '../src/models/Recurso.js'
import Prestamo from '../src/models/Prestamo.js'
import Notificacion from '../src/models/Notificacion.js'
import {crearTokenJWT} from '../src/helpers/jwtHelper.js'
import {combinarFechaHora} from '../src/helpers/politicasHelper.js'
import {enviarAvisosVencimiento, ejecutarSiCorresponde, reiniciarRecordatorios} from '../src/helpers/recordatorioHelper.js'
import {reiniciarTransportador} from '../src/config/mailer.js'
import {consulta, documento} from './ayudantes.js'

// Etapa C: motivo de cancelacion, avisos a los administradores, aviso unico de vencimiento y correo sin bloquear. Sin base de datos.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const ESTUDIANTE = {_id: '64b7f0f2a1b2c3d4e5f61c01', rol: 'estudiante', versionSesion: 0, nombres: 'Ana', apellidos: 'Mora', correo: 'ana.mora@epn.edu.ec'}
const ADMINS = [{_id: '64b7f0f2a1b2c3d4e5f61c02'}, {_id: '64b7f0f2a1b2c3d4e5f61c05'}]
const ID = '64b7f0f2a1b2c3d4e5f61c03'
const ID_RECURSO = '64b7f0f2a1b2c3d4e5f61c04'
const token = (u) => `Bearer ${crearTokenJWT(u._id, u.rol)}`
const SMTP = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS']
const respaldoSMTP = Object.fromEntries(SMTP.map(v => [v, process.env[v]]))
// deja que terminen los envios disparados sin esperar
const esperarEnvios = async () => { for (let i = 0; i < 5; i++) await new Promise(r => setImmediate(r)) }

let prestamo
beforeEach(() => {
    reiniciarTransportador()
    jest.spyOn(Notificacion, 'create').mockResolvedValue({})
    jest.spyOn(Usuario, 'find').mockReturnValue({select: () => Promise.resolve(ADMINS)})
    jest.spyOn(Usuario, 'findById').mockReturnValue({select: () => Promise.resolve(ESTUDIANTE)})
    jest.spyOn(Prestamo, 'findById').mockImplementation(() => Promise.resolve(prestamo))
    jest.spyOn(Recurso, 'findById').mockReturnValue(consulta({_id: ID_RECURSO, nombre: 'Proyector Epson'}))
    jest.spyOn(console, 'error').mockImplementation(() => {})
    prestamo = documento({_id: ID, usuario: ESTUDIANTE._id, recurso: ID_RECURSO, estado: 'pendiente', cantidad: 2, fechaDevolucion: new Date(Date.now() + 864e5)})
})
afterEach(() => {
    jest.restoreAllMocks()
    for (const v of SMTP) {
        if (respaldoSMTP[v] === undefined) delete process.env[v]
        else process.env[v] = respaldoSMTP[v]
    }
})

const cancelar = (cuerpo) => request(app).put(`/api/prestamos/${ID}/cancelar`).set('Authorization', token(ESTUDIANTE)).send(cuerpo)

describe('C1. Motivo de cancelacion obligatorio', () => {
    test.each([
        [{}, 'El motivo de cancelacion es obligatorio'],
        [{motivoCancelacion: '    '}, 'El motivo de cancelacion es obligatorio'],
        [{motivoCancelacion: 'Ya no'}, 'El motivo de cancelacion debe tener entre 10 y 200 caracteres'],
        [{motivoCancelacion: 'x'.repeat(201)}, 'El motivo de cancelacion debe tener entre 10 y 200 caracteres'],
        [{motivoCancelacion: {$ne: ''}}, 'El motivo de cancelacion debe ser texto']
    ])('%j -> 400', async (cuerpo, msg) => {
        const res = await cancelar(cuerpo)
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe(msg)
        expect(prestamo.estado).toBe('pendiente')
    })

    test('con motivo valido: guarda motivo y fecha, sale en la respuesta y avisa a todos los administradores', async () => {
        const res = await cancelar({motivoCancelacion: '  Ya no   necesito el proyector  '})
        expect(res.status).toBe(200)
        expect(prestamo).toMatchObject({estado: 'cancelado', motivoCancelacion: 'Ya no necesito el proyector'})
        expect(prestamo.canceladoEn).toBeInstanceOf(Date)
        expect(res.body.prestamo).toMatchObject({motivoCancelacion: 'Ya no necesito el proyector', cantidad: 2})
        const mensaje = 'Ana Mora cancelo la solicitud de Proyector Epson (2 unidad(es)): Ya no necesito el proyector'
        for (const admin of ADMINS) {
            expect(Notificacion.create).toHaveBeenCalledWith({usuario: admin._id, prestamo: ID, tipo: 'cancelado', mensaje})
        }
    })

    test('sigue siendo solo desde pendiente', async () => {
        prestamo.estado = 'aprobado'
        const res = await cancelar({motivoCancelacion: 'Ya no necesito el proyector'})
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('Solo se puede cancelar una solicitud pendiente')
    })
})

describe('C3. Aviso unico de vencimiento', () => {
    const AHORA = combinarFechaHora('2026-12-03', '12:00')
    let prestamos
    beforeEach(() => {
        reiniciarRecordatorios()
        jest.spyOn(Prestamo, 'find').mockImplementation((filtro) => consulta(() => filtro.avisoVencimientoEnviado ? prestamos : []))
        jest.spyOn(Prestamo, 'updateOne').mockImplementation(async (filtro) => {
            const p = prestamos.find(x => x._id === filtro._id)
            if (!p || p.avisoVencimientoEnviado) return {modifiedCount: 0}
            p.avisoVencimientoEnviado = true
            return {modifiedCount: 1}
        })
    })

    test('varios dias: avisa una sola vez con la tarifa por dia', async () => {
        prestamos = [{_id: 'v1', usuario: ESTUDIANTE._id, estado: 'entregado', recurso: {nombre: 'Laptop'},
            fechaRetiroProgramada: combinarFechaHora('2026-12-01', '09:00'), fechaDevolucion: combinarFechaHora('2026-12-02', '18:00')}]
        expect(await enviarAvisosVencimiento(AHORA)).toBe(1)
        expect(await enviarAvisosVencimiento(AHORA)).toBe(0)
        expect(Notificacion.create).toHaveBeenCalledTimes(1)
        expect(Notificacion.create).toHaveBeenCalledWith({usuario: ESTUDIANTE._id, prestamo: 'v1', tipo: 'vencido',
            mensaje: 'Tu prestamo de Laptop vencio el 02/12/2026 18:00; desde ahora se genera penalizacion (5 % del precio por dia o fraccion, hasta 100 %)'})
    })

    test('mismo dia: la tarifa es por hora', async () => {
        prestamos = [{_id: 'v2', usuario: ESTUDIANTE._id, estado: 'entregado', recurso: {nombre: 'Domino'}, cantidad: 2,
            fechaRetiroProgramada: combinarFechaHora('2026-12-03', '08:00'), fechaDevolucion: combinarFechaHora('2026-12-03', '11:00')}]
        await enviarAvisosVencimiento(AHORA)
        expect(Notificacion.create.mock.calls[0][0].mensaje).toBe('Tu prestamo de Domino vencio el 03/12/2026 11:00; desde ahora se genera penalizacion '
            + '(2 % del precio por hora o fraccion, hasta 5 % el primer dia, y luego 5 % por dia, por cada una de las 2 unidades)')
    })

    test('corre en el mismo job que los recordatorios', async () => {
        prestamos = [{_id: 'v3', usuario: ESTUDIANTE._id, estado: 'entregado', recurso: {nombre: 'Laptop'}, fechaDevolucion: combinarFechaHora('2026-12-02', '18:00')}]
        await ejecutarSiCorresponde(AHORA)
        expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({tipo: 'vencido'}))
    })
})

describe('C4. Correo electronico (mejor esfuerzo, sin bloquear)', () => {
    const configurarSMTP = () => {
        process.env.NOTIFICAR_POR_CORREO = 'true'
        process.env.SMTP_HOST = 'smtp.prueba.local'
        process.env.SMTP_USER = 'polirent@prueba.local'
        process.env.SMTP_PASS = 'no-es-real'
    }

    test('se intenta el correo y su fallo no afecta la respuesta', async () => {
        configurarSMTP()
        const sendMail = jest.fn().mockRejectedValue(new Error('SMTP caido'))
        jest.spyOn(nodemailer, 'createTransport').mockReturnValue({sendMail})
        const res = await cancelar({motivoCancelacion: 'Cambio de <b>planes</b> del grupo'})
        expect(res.status).toBe(200)
        await esperarEnvios()
        expect(sendMail).toHaveBeenCalled()
        const correo = sendMail.mock.calls[0][0]
        expect(correo.subject).toBe('[PoliRent] Solicitud cancelada')
        // el texto del usuario se escapa en el HTML
        expect(correo.html).toContain('Cambio de &lt;b&gt;planes&lt;/b&gt; del grupo')
        expect(correo.html).not.toContain('<b>planes')
        expect(console.error).toHaveBeenCalledWith(expect.stringMatching(/No se pudo enviar el correo \(cancelado\): SMTP caido/))
    })

    test('la respuesta no espera al correo', async () => {
        configurarSMTP()
        // un envio que nunca termina no retrasa la respuesta
        jest.spyOn(nodemailer, 'createTransport').mockReturnValue({sendMail: () => new Promise(() => {})})
        const res = await cancelar({motivoCancelacion: 'Ya no necesito el proyector'})
        expect(res.status).toBe(200)
    })

    test('sin SMTP configurado se omite en silencio', async () => {
        process.env.NOTIFICAR_POR_CORREO = 'true'
        for (const v of SMTP) delete process.env[v]
        const crear = jest.spyOn(nodemailer, 'createTransport')
        const res = await cancelar({motivoCancelacion: 'Ya no necesito el proyector'})
        expect(res.status).toBe(200)
        await esperarEnvios()
        expect(crear).not.toHaveBeenCalled()
        expect(console.error).not.toHaveBeenCalled()
    })

    test('con NOTIFICAR_POR_CORREO=false no se envia', async () => {
        configurarSMTP()
        process.env.NOTIFICAR_POR_CORREO = 'false'
        const crear = jest.spyOn(nodemailer, 'createTransport')
        await cancelar({motivoCancelacion: 'Ya no necesito el proyector'})
        await esperarEnvios()
        expect(crear).not.toHaveBeenCalled()
    })

    test('los avisos que no son importantes (entregado) no van por correo', async () => {
        configurarSMTP()
        const {notificar} = await import('../src/helpers/notificacionHelper.js')
        const sendMail = jest.fn().mockResolvedValue({})
        jest.spyOn(nodemailer, 'createTransport').mockReturnValue({sendMail})
        await notificar(ESTUDIANTE._id, 'entregado', 'Se registro la entrega', ID)
        await notificar(ESTUDIANTE._id, 'aprobado', 'Tu solicitud fue aprobada', ID)
        await esperarEnvios()
        expect(sendMail).toHaveBeenCalledTimes(1)
        expect(sendMail.mock.calls[0][0]).toMatchObject({to: 'ana.mora@epn.edu.ec', subject: '[PoliRent] Solicitud aprobada'})
    })
})
