import {jest} from '@jest/globals'
import request from 'supertest'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import Recurso from '../src/models/Recurso.js'
import Prestamo from '../src/models/Prestamo.js'
import Penalizacion from '../src/models/Penalizacion.js'
import Notificacion from '../src/models/Notificacion.js'
import {crearTokenJWT} from '../src/helpers/jwtHelper.js'
import {combinarFechaHora, calcularPenalizacionesDevolucion, resumenPenalizaciones} from '../src/helpers/politicasHelper.js'
import {responderDeuda, responderCalculoPenalizacion} from '../src/helpers/asistenteHelper.js'
import {recaudado} from '../src/helpers/metricasHelper.js'
import {deudaPenalizaciones} from '../src/helpers/penalizacionHelper.js'
import {consulta, documento, conEvidencia, simularCloudinary, simularPerdidas} from './ayudantes.js'

// Etapa C: caso de prueba del revisor. Esfero de $5.00 (1 unidad), prestamo de hoy para hoy: solicitud a las 12:00,
// retiro a las 13:00 y devolucion a las 14:00. Cuatro devoluciones de extremo a extremo con modelos simulados.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const ESTUDIANTE = {_id: '64b7f0f2a1b2c3d4e5f62c01', rol: 'estudiante', versionSesion: 0, nombres: 'Ana', apellidos: 'Mora'}
const ADMIN = {_id: '64b7f0f2a1b2c3d4e5f62c02', rol: 'administrador', versionSesion: 0, nombres: 'Luis', apellidos: 'Paz'}
const ID_RECURSO = '64b7f0f2a1b2c3d4e5f62c03'
const ID_PRESTAMO = '64b7f0f2a1b2c3d4e5f62c04'
const token = (u) => `Bearer ${crearTokenJWT(u._id, u.rol)}`
// dia habil fijo (jueves): las pruebas no dependen de la fecha real
const DIA = '2026-12-03'
const a = (hora) => combinarFechaHora(DIA, hora)
const fijarHora = (hora) => jest.setSystemTime(a(hora))
const ESTADOS_DEUDA = ['pendiente', 'en_revision', 'parcial']

let recurso
let prestamo
let penalizaciones
beforeEach(() => {
    jest.useFakeTimers({now: a('12:00'), doNotFake: ['nextTick', 'setImmediate', 'clearImmediate', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask', 'hrtime', 'performance']})
    recurso = documento({_id: ID_RECURSO, nombre: 'Esfero', categoria: 'academico', estado: 'disponible', precio: 5, cantidad: 1})
    prestamo = null
    penalizaciones = []
    jest.spyOn(Usuario, 'findById').mockImplementation((id) => ({select: () => Promise.resolve(String(id) === ADMIN._id ? ADMIN : ESTUDIANTE)}))
    jest.spyOn(Usuario, 'find').mockReturnValue({select: () => Promise.resolve([{_id: ADMIN._id}])})
    jest.spyOn(Notificacion, 'create').mockResolvedValue({})
    jest.spyOn(Recurso, 'findById').mockImplementation(() => consulta(() => recurso))
    jest.spyOn(Prestamo, 'countDocuments').mockResolvedValue(0)
    jest.spyOn(Prestamo, 'find').mockImplementation(() => consulta([]))
    jest.spyOn(Prestamo, 'findById').mockImplementation(() => consulta(() => prestamo))
    jest.spyOn(Prestamo, 'deleteOne').mockResolvedValue({})
    jest.spyOn(Prestamo, 'create').mockImplementation(async (datos) => {
        prestamo = documento({_id: ID_PRESTAMO, estado: 'pendiente', createdAt: new Date(), ...datos})
        return prestamo
    })
    // la deuda se consulta con el filtro de estado: se simula sobre las penalizaciones creadas
    jest.spyOn(Penalizacion, 'find').mockImplementation(() => consulta(() => penalizaciones
        .filter(p => ESTADOS_DEUDA.includes(p.estado))
        .map(p => ({...p, recurso: {nombre: recurso.nombre}}))))
    jest.spyOn(Penalizacion, 'insertMany').mockImplementation(async (lista) => {
        const creadas = lista.map((p, i) => ({_id: `pen${penalizaciones.length + i}`, createdAt: new Date(), ...p}))
        penalizaciones.push(...creadas)
        return creadas
    })
    simularCloudinary()
    simularPerdidas(Recurso, () => recurso)
})
afterEach(() => {
    jest.useRealTimers()
    jest.restoreAllMocks()
})

// las solicitudes posteriores a la devolucion (15:30) piden otro horario libre del mismo dia
const solicitar = (horaRetiro = '13:00', horaDevolucion = '14:00') => request(app).post('/api/prestamos').set('Authorization', token(ESTUDIANTE)).send({
    recursoId: ID_RECURSO, cantidad: 1, fechaRetiro: DIA, horaRetiro, fechaDevolucion: DIA, horaDevolucion,
    motivoPrestamo: 'Exposicion de la materia', aceptaTerminos: true, docenteReferencia: {nombre: 'Carlos Ruiz', correo: 'carlos.ruiz@epn.edu.ec'}
})

// solicitud (12:00) -> aprobacion (12:30) -> entrega (13:00) -> devolucion a la hora indicada
const prestarYDevolver = async (horaDevolucion, condicion) => {
    fijarHora('12:00')
    const solicitud = await solicitar()
    expect(solicitud.status).toBe(201)
    expect(prestamo.fechaRetiroProgramada).toEqual(a('13:00'))
    fijarHora('12:30')
    expect((await request(app).put(`/api/prestamos/${ID_PRESTAMO}/aprobar`).set('Authorization', token(ADMIN))).status).toBe(200)
    fijarHora('13:00')
    expect((await conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/entregar`).set('Authorization', token(ADMIN)))).status).toBe(200)
    expect(recurso.estado).toBe('prestado')
    fijarHora(horaDevolucion)
    return conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/devolver`).set('Authorization', token(ADMIN)), {condicion})
}

describe('C1. Esfero de $5.00, prestamo de hoy para hoy (13:00 -> 14:00)', () => {
    test.each([
        ['1. devuelto a las 15:00 en buen estado (1 hora tarde)', '15:00', 'bueno', 'atraso', 0.10],
        ['2. devuelto a las 14:00 danado', '14:00', 'danado', 'danio', 1.00],
        ['3. devuelto a las 14:00 incompleto', '14:00', 'incompleto', 'danio', 1.00],
        ['4. perdido a las 14:00', '14:00', 'perdido', 'perdida', 5.00]
    ])('%s', async (_, hora, condicion, tipo, monto) => {
        const res = await prestarYDevolver(hora, condicion)
        expect(res.status).toBe(200)
        expect(res.body.penalizaciones).toHaveLength(1)
        expect(res.body.penalizaciones[0]).toMatchObject({tipo, monto, estado: 'pendiente'})
        expect(res.body.totalPenalizado).toBe(monto)
        if (tipo === 'atraso') expect(res.body.penalizaciones[0]).toMatchObject({horasAtraso: 1})
        // notificacion de la penalizacion al estudiante
        expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({
            usuario: ESTUDIANTE._id, tipo: 'penalizacion', mensaje: expect.stringContaining(`Total: $${monto.toFixed(2)}`)
        }))

        // bloqueado para nuevas solicitudes hasta que pague
        prestamo = null
        fijarHora('15:30')
        const bloqueada = await solicitar('16:00', '17:00')
        expect(bloqueada.status).toBe(400)
        expect(bloqueada.body.msg).toBe(`Tienes penalizaciones pendientes por $${monto.toFixed(2)}. Debes realizar el pago antes de solicitar otro recurso`)
        expect(Prestamo.create).toHaveBeenCalledTimes(1)
    })

    test('al pasar a pagada o anulada el estudiante vuelve a solicitar', async () => {
        await prestarYDevolver('15:00', 'bueno')
        for (const estado of ['pagada', 'anulada']) {
            penalizaciones[0].estado = 'pendiente'
            prestamo = null
            fijarHora('15:30')
            expect((await solicitar('16:00', '17:00')).status).toBe(400)
            penalizaciones[0].estado = estado
            expect((await solicitar('16:00', '17:00')).status).toBe(201)
        }
    })

    test('con el comprobante en revision sigue bloqueado', async () => {
        await prestarYDevolver('14:00', 'danado')
        penalizaciones[0].estado = 'en_revision'
        fijarHora('15:30')
        const res = await solicitar('16:00', '17:00')
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('Tienes penalizaciones pendientes por $1.00, de las cuales $1.00 estan en revision. Podras solicitar otro recurso cuando el administrador confirme el pago')
    })
})

describe('C3. Las penalizaciones se suman (atraso + perdida, atraso + dano)', () => {
    test.each([
        ['danado a las 15:00: dano $1.00 + atraso $0.10', '15:00', 'danado', 1.10, 'Debes $1.10: dano $1.00 + atraso $0.10',
            [{tipo: 'danio', monto: 1, porcentaje: 20}, {tipo: 'atraso', monto: 0.1, porcentaje: 2}]],
        ['perdido a las 15:00: perdida $5.00 + atraso $0.10', '15:00', 'perdido', 5.10, 'Debes $5.10: perdida $5.00 + atraso $0.10',
            [{tipo: 'perdida', monto: 5, porcentaje: 100}, {tipo: 'atraso', monto: 0.1, porcentaje: 2}]]
    ])('%s', async (_, hora, condicion, total, resumen, desglose) => {
        const res = await prestarYDevolver(hora, condicion)
        expect(res.status).toBe(200)
        expect(res.body.totalPenalizado).toBe(total)
        expect(res.body.resumenPenalizaciones).toBe(resumen)
        expect(res.body.desglosePenalizaciones).toEqual(desglose.map(d => expect.objectContaining({...d, formula: expect.any(String)})))
        // los dos conceptos quedan en la penalizacion del prestamo (documento compuesto, cada componente con su tipo y monto)
        expect(res.body.penalizaciones).toHaveLength(1)
        expect(res.body.penalizaciones[0]).toMatchObject({tipo: 'compuesta', monto: total, estado: 'pendiente'})
        expect(res.body.penalizaciones[0].componentes.map(c => [c.tipo, c.monto])).toEqual(desglose.map(d => [d.tipo, d.monto]))
        // notificacion (y correo) al estudiante con el desglose y el total
        expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({usuario: ESTUDIANTE._id, tipo: 'penalizacion', mensaje: expect.stringContaining(resumen)}))
        expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({usuario: ESTUDIANTE._id, tipo: 'devuelto', mensaje: expect.stringContaining(resumen)}))

        // totalAdeudado suma todos los conceptos pendientes y bloquea nuevas solicitudes
        expect((await deudaPenalizaciones(ESTUDIANTE._id)).total).toBe(total)
        prestamo = null
        fijarHora('15:30')
        const bloqueada = await solicitar('16:00', '17:00')
        expect(bloqueada.body.msg).toBe(`Tienes penalizaciones pendientes por $${total.toFixed(2)}. Debes realizar el pago antes de solicitar otro recurso`)

        // metricas: el recaudo agrupa por tipo aunque los conceptos esten en un solo documento
        penalizaciones[0].componentes.forEach(c => { c.estado = 'pagada' })
        penalizaciones[0].estado = 'pagada'
        const recaudo = recaudado(penalizaciones.map(p => ({...p, recurso: {_id: ID_RECURSO, nombre: 'Esfero'}})))
        expect(recaudo.total).toBe(total)
        expect(Object.fromEntries(recaudo.porTipo.map(t => [t.tipo, t.monto]))).toEqual(Object.fromEntries(desglose.map(d => [d.tipo, d.monto])))
    })

    // funcion pura usada por la devolucion y el asistente
    const esfero = (condicion, {cantidad = 1, devolucion = a('14:00'), real, retiro = a('13:00')} = {}) =>
        calcularPenalizacionesDevolucion({precio: 5, cantidad, fechaRetiro: retiro, fechaDevolucion: devolucion, fechaDevolucionReal: real, condicion})

    test('ejemplos del revisor (esfero de $5.00, 13:00 -> 14:00)', () => {
        expect(esfero('bueno', {real: a('15:00')}).total).toBe(0.10)
        expect(esfero('danado', {real: a('14:00')}).total).toBe(1.00)
        expect(esfero('danado', {real: a('15:00')}).total).toBe(1.10)
        expect(esfero('perdido', {real: a('14:00')}).total).toBe(5.00)
        const perdidoTarde = esfero('perdido', {real: a('15:00')})
        expect(perdidoTarde.total).toBe(5.10)
        expect(perdidoTarde.items.map(p => p.tipo)).toEqual(['perdida', 'atraso'])
        expect(resumenPenalizaciones(perdidoTarde.items, perdidoTarde.total)).toBe('Debes $5.10: perdida $5.00 + atraso $0.10')
    })

    test('prestamo de varios dias, perdido con 2 dias de atraso: $5.00 + 10 % = $5.50 (sin tope conjunto)', () => {
        const r = esfero('perdido', {retiro: combinarFechaHora('2026-12-01', '13:00'), devolucion: a('14:00'), real: combinarFechaHora('2026-12-05', '14:00')})
        expect(r.items).toEqual([
            expect.objectContaining({tipo: 'perdida', monto: 5, porcentaje: 100}),
            expect.objectContaining({tipo: 'atraso', monto: 0.5, porcentaje: 10})
        ])
        expect(r.total).toBe(5.50)
    })

    test('con cantidad 2 los montos se multiplican por 2', () => {
        expect(esfero('perdido', {cantidad: 2, real: a('15:00')}).total).toBe(10.20)
        expect(esfero('danado', {cantidad: 2, real: a('15:00')}).total).toBe(2.20)
        expect(esfero('bueno', {cantidad: 2, real: a('15:00')}).total).toBe(0.20)
    })

    test('el asistente suma la perdida y el atraso con la misma funcion', () => {
        const r = responderCalculoPenalizacion('cuanto pago si perdi el esfero y lo devolvi tarde: debia devolverlo a las 14:00 y lo devolvi a las 15:00',
            {recursos: [{nombre: 'Esfero', precio: 5}], ahora: a('16:00')})
        expect(r.respuesta).toContain('Debes $5.10: perdida $5.00 + atraso $0.10')
    })
})

describe('C2. Chat: cuantas penalizaciones tengo y cuanto debo', () => {
    const detalle = (recurso, tipo, monto, estado = 'pendiente') => ({recurso, tipo, monto, estado})
    const lineas = (texto) => texto.split(/(?<=[.!?])\s+/).filter(Boolean)

    test('sin penalizaciones', () => {
        expect(responderDeuda('cuantas penalizaciones tengo', {totalAdeudado: 0, totalEnRevision: 0, totalAtrasoEnCurso: 0, detalle: []}).respuesta)
            .toBe('No tienes penalizaciones pendientes.')
    })

    test('una penalizacion', () => {
        const r = responderDeuda('cuanto debo pagar', {totalAdeudado: 0.1, totalEnRevision: 0, totalAtrasoEnCurso: 0, detalle: [detalle('Esfero', 'atraso', 0.1)]})
        expect(r.respuesta).toBe('Tienes 1 penalización pendiente por $0.10: Esfero (atraso) $0.10. En revisión: $0.00. Debes realizar el pago para solicitar otro recurso.')
    })

    test('varias penalizaciones con desglose por recurso y tipo (ejemplo del revisor)', () => {
        const r = responderDeuda('cuantas penalizaciones tengo', {totalAdeudado: 1.1, totalEnRevision: 0, totalAtrasoEnCurso: 0,
            detalle: [detalle('Esfero', 'dañado', 1), detalle('Esfero', 'atraso', 0.1)]})
        expect(r.respuesta).toMatch(/^Tienes 2 penalizaciones pendientes por \$1\.10: Esfero \(dañado\) \$1\.00, Esfero \(atraso\) \$0\.10\. En revisión: \$0\.00\./)
        expect(lineas(r.respuesta).length).toBeLessThanOrEqual(5)
    })

    test('con montos en revision (comprobante enviado)', () => {
        const mixto = responderDeuda('cuanto debo', {totalAdeudado: 6, totalEnRevision: 5, totalAtrasoEnCurso: 0,
            detalle: [detalle('Esfero', 'dañado', 1), detalle('Esfero', 'pérdida', 5, 'en_revision')]})
        expect(mixto.respuesta).toBe('Tienes 1 penalización pendiente por $1.00: Esfero (dañado) $1.00. '
            + 'En revisión: $5.00 (comprobante enviado; el administrador lo está verificando). Debes realizar el pago para solicitar otro recurso.')
        const solo = responderDeuda('cuanto debo', {totalAdeudado: 5, totalEnRevision: 5, totalAtrasoEnCurso: 0, detalle: [detalle('Esfero', 'pérdida', 5, 'en_revision')]})
        expect(solo.respuesta).toMatch(/^Tienes 1 penalización en revisión por \$5\.00 .*Podrás solicitar otro recurso cuando el administrador confirme el pago\.$/)
    })

    test('con mas de 5 muestra las 3 mayores y cuantas mas hay', () => {
        const lista = [1, 2, 3, 4, 5, 6].map(n => detalle(`Recurso ${n}`, 'atraso', n))
        const r = responderDeuda('cuantas penalizaciones tengo', {totalAdeudado: 21, totalEnRevision: 0, totalAtrasoEnCurso: 0, detalle: lista})
        expect(r.respuesta).toMatch(/^Tienes 6 penalizaciones pendientes por \$21\.00: Recurso 6 \(atraso\) \$6\.00, Recurso 5 \(atraso\) \$5\.00, Recurso 4 \(atraso\) \$4\.00 y 3 más\./)
        expect(lineas(r.respuesta).length).toBeLessThanOrEqual(5)
    })

    test('sin sesion pide iniciar sesion', () => {
        expect(responderDeuda('cuantas penalizaciones tengo', null).respuesta).toBe('Para consultar tus penalizaciones inicia sesión con tu cuenta de estudiante.')
    })

    test('POST /api/asistente responde con las penalizaciones reales del estudiante', async () => {
        await prestarYDevolver('14:00', 'danado')
        jest.spyOn(Prestamo, 'findOne').mockReturnValue(consulta(null))
        const res = await request(app).post('/api/asistente').set('Authorization', token(ESTUDIANTE)).send({mensaje: 'cuantas penalizaciones tengo'})
        expect(res.status).toBe(200)
        expect(res.body.respuesta).toMatch(/^Tienes 1 penalización pendiente por \$1\.00: Esfero \(dañado\) \$1\.00\./)
    })
})
