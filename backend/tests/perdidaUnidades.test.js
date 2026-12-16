import {jest} from '@jest/globals'
import request from 'supertest'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import Recurso from '../src/models/Recurso.js'
import Prestamo from '../src/models/Prestamo.js'
import Penalizacion from '../src/models/Penalizacion.js'
import Notificacion from '../src/models/Notificacion.js'
import {crearTokenJWT} from '../src/helpers/jwtHelper.js'
import {combinarFechaHora} from '../src/helpers/politicasHelper.js'
import {recursosParaReponer, unidadesInventario} from '../src/helpers/metricasHelper.js'
import {consulta, documento, conEvidencia, simularCloudinary, simularPerdidas} from './ayudantes.js'

// Etapa B: un recurso perdido si se cuenta (penalizacion, unidades del inventario, metricas y reporte). Sin base de datos.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const ESTUDIANTE = {_id: '64b7f0f2a1b2c3d4e5f62b01', rol: 'estudiante', versionSesion: 0, nombres: 'Ana', apellidos: 'Mora'}
const ADMIN = {_id: '64b7f0f2a1b2c3d4e5f62b02', rol: 'administrador', versionSesion: 0, nombres: 'Luis', apellidos: 'Paz'}
const ID_RECURSO = '64b7f0f2a1b2c3d4e5f62b03'
const ID_PRESTAMO = '64b7f0f2a1b2c3d4e5f62b04'
const token = (u) => `Bearer ${crearTokenJWT(u._id, u.rol)}`
// jueves habil a las 10:00 de Ecuador (no depende del dia real)
const JUEVES = '2026-12-03'
const en = (hora) => combinarFechaHora(JUEVES, hora)

let recurso
let prestamo
let otrosEntregados
beforeEach(() => {
    jest.useFakeTimers({now: en('10:00'), doNotFake: ['nextTick', 'setImmediate', 'clearImmediate', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask', 'hrtime', 'performance']})
    jest.spyOn(Usuario, 'findById').mockReturnValue({select: () => Promise.resolve(ADMIN)})
    jest.spyOn(Notificacion, 'create').mockResolvedValue({})
    otrosEntregados = []
    jest.spyOn(Prestamo, 'findById').mockImplementation(() => consulta(prestamo))
    jest.spyOn(Prestamo, 'find').mockImplementation(() => consulta(() => otrosEntregados))
    jest.spyOn(Recurso, 'findById').mockImplementation(() => consulta(recurso))
    jest.spyOn(Penalizacion, 'insertMany').mockImplementation(async (lista) => lista.map((p, i) => ({_id: `pen${i}`, ...p})))
    simularCloudinary()
    simularPerdidas(Recurso, () => recurso)
})
afterEach(() => {
    jest.useRealTimers()
    jest.restoreAllMocks()
})

const nuevoPrestamo = (cambios = {}) => documento({_id: ID_PRESTAMO, usuario: ESTUDIANTE._id, recurso: ID_RECURSO, estado: 'entregado', cantidad: 1,
    fechaRetiroProgramada: en('08:00'), fechaDevolucion: en('12:00'), ...cambios})
const devolver = (condicion) => conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/devolver`).set('Authorization', token(ADMIN)), {condicion})

describe('B1/B2. Devolucion con condicion perdido', () => {
    test('se pierde 1 de 3 unidades: penalizacion del 100 %, quedan 2, perdidos 1 y el recurso sigue disponible', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Esfero', estado: 'prestado', precio: 5, cantidad: 3})
        prestamo = nuevoPrestamo()
        const res = await devolver('perdido')
        expect(res.status).toBe(200)
        // a tiempo: solo la perdida (precio x cantidad x 100 %), sin atraso
        expect(res.body.penalizaciones).toHaveLength(1)
        expect(res.body.penalizaciones[0]).toMatchObject({tipo: 'perdida', monto: 5})
        expect(res.body.totalPenalizado).toBe(5)
        // descuento atomico: condicion para no bajar de 0
        expect(Recurso.findOneAndUpdate).toHaveBeenCalledWith({_id: ID_RECURSO, cantidad: {$gte: 1}}, {$inc: {cantidad: -1, cantidadPerdida: 1}}, {new: true})
        expect(res.body.recurso).toMatchObject({estado: 'disponible', cantidad: 2, cantidadPerdida: 1})
        expect(Recurso.updateOne).toHaveBeenCalledWith({_id: ID_RECURSO}, {$set: {estado: 'disponible'}})
        expect(res.body.prestamo.devolucion).toMatchObject({condicion: 'perdido', cantidadPerdida: 1})
        expect(prestamo.devolucion.cantidadPerdida).toBe(1)
    })

    test('con otras unidades entregadas el recurso sigue prestado', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Esfero', estado: 'prestado', precio: 5, cantidad: 3})
        prestamo = nuevoPrestamo()
        otrosEntregados = [{_id: 'otro', estado: 'entregado', cantidad: 1}]
        const res = await devolver('perdido')
        expect(res.body.recurso).toMatchObject({estado: 'prestado', cantidad: 2})
    })

    test('se pierde la ultima unidad: cantidad 0 y el recurso pasa a mantenimiento', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Esfero', estado: 'prestado', precio: 5, cantidad: 1, cantidadPerdida: 2})
        prestamo = nuevoPrestamo()
        const res = await devolver('perdido')
        expect(res.status).toBe(200)
        expect(res.body.recurso).toMatchObject({estado: 'mantenimiento', cantidad: 0, cantidadPerdida: 3})
    })

    test('un prestamo de 2 unidades descuenta 2 y cobra precio x 2', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Esfero', estado: 'prestado', precio: 5, cantidad: 3})
        prestamo = nuevoPrestamo({cantidad: 2})
        const res = await devolver('perdido')
        expect(res.body.totalPenalizado).toBe(10)
        expect(res.body.recurso).toMatchObject({estado: 'disponible', cantidad: 1, cantidadPerdida: 2})
        expect(res.body.prestamo.devolucion.cantidadPerdida).toBe(2)
    })

    test('si otra perdida simultanea ya dejo menos unidades, no baja de 0', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Esfero', estado: 'prestado', precio: 5, cantidad: 1})
        prestamo = nuevoPrestamo({cantidad: 2})
        const res = await devolver('perdido')
        expect(Recurso.findOneAndUpdate).toHaveBeenLastCalledWith({_id: ID_RECURSO}, {$set: {cantidad: 0}, $inc: {cantidadPerdida: 2}}, {new: true})
        expect(res.body.recurso).toMatchObject({estado: 'mantenimiento', cantidad: 0})
    })

    test('danado e incompleto mantienen el comportamiento: mantenimiento y sin tocar las unidades', async () => {
        for (const condicion of ['danado', 'incompleto']) {
            recurso = documento({_id: ID_RECURSO, nombre: 'Esfero', estado: 'prestado', precio: 5, cantidad: 3})
            prestamo = nuevoPrestamo()
            const res = await devolver(condicion)
            expect(res.body.recurso.estado).toBe('mantenimiento')
            expect(recurso.cantidad).toBe(3)
        }
        expect(Recurso.findOneAndUpdate).not.toHaveBeenCalled()
    })
})

describe('B3/B4. Metricas y reporte con unidades perdidas', () => {
    const RECURSOS = [
        {_id: 'r1', nombre: 'Esfero', categoria: 'academico', estado: 'disponible', cantidad: 2, cantidadPerdida: 1},
        {_id: 'r2', nombre: 'Proyector', categoria: 'tecnico', estado: 'prestado', cantidad: 1},
        {_id: 'r3', nombre: 'Balon', categoria: 'recreativo', estado: 'mantenimiento', cantidad: 0, cantidadPerdida: 2}
    ]

    test('unidadesInventario: porEstado + perdidas = total', () => {
        const u = unidadesInventario(RECURSOS)
        expect(u).toEqual({total: 6, porEstado: {disponible: 2, prestado: 1, mantenimiento: 0}, perdidas: 3})
        expect(Object.values(u.porEstado).reduce((s, n) => s + n, 0) + u.perdidas).toBe(u.total)
    })

    test('recursosParaReponer marca "perdido" con las unidades a reponer', () => {
        const lista = recursosParaReponer(RECURSOS, [], new Date())
        expect(lista.find(r => r.recurso.nombre === 'Esfero')).toMatchObject({razones: ['perdido'], unidadesPerdidas: 1})
        expect(lista.find(r => r.recurso.nombre === 'Balon')).toMatchObject({razones: ['perdido', 'en_mantenimiento'], unidadesPerdidas: 2})
        // perdidas anteriores al campo cantidadPerdida: se cuentan las unidades de esos prestamos
        const antiguas = recursosParaReponer([{_id: 'r9', nombre: 'Dron', estado: 'disponible'}],
            [{recurso: 'r9', estado: 'devuelto', cantidad: 2, devolucion: {condicion: 'perdido'}}], new Date())
        expect(antiguas[0]).toMatchObject({razones: ['perdido'], unidadesPerdidas: 2})
    })

    test('GET /api/metricas incluye perdidos y las unidades cuadran con el total', async () => {
        jest.spyOn(Recurso, 'find').mockReturnValue(consulta(RECURSOS))
        jest.spyOn(Prestamo, 'find').mockReturnValue(consulta([]))
        jest.spyOn(Usuario, 'countDocuments').mockResolvedValue(1)
        jest.spyOn(Penalizacion, 'find').mockReturnValue(consulta([{tipo: 'perdida', estado: 'pendiente', monto: 5}]))
        const res = await request(app).get('/api/metricas').set('Authorization', token(ADMIN))
        expect(res.status).toBe(200)
        expect(res.body.recursos).toMatchObject({total: 3, perdidos: 3, unidades: {total: 6, perdidas: 3}})
        expect(res.body.recursosParaReponer.find(r => r.recurso.nombre === 'Esfero')).toMatchObject({unidadesPerdidas: 1, razones: ['perdido']})
    })

    test('el reporte de recursos agrega Unidades y Unidades perdidas (JSON y CSV)', async () => {
        jest.spyOn(Recurso, 'find').mockReturnValue(consulta([RECURSOS[0]]))
        jest.spyOn(Prestamo, 'find').mockReturnValue(consulta([]))
        const json = await request(app).get('/api/reportes/recursos').set('Authorization', token(ADMIN))
        expect(json.body.recursos[0]).toMatchObject({cantidad: 2, unidadesPerdidas: 1})
        const csv = await request(app).get('/api/reportes/recursos?formato=csv').set('Authorization', token(ADMIN))
        const [encabezado, fila] = csv.text.replace('\ufeff', '').split('\r\n')
        expect(encabezado).toMatch(/,Unidades,Unidades perdidas$/)
        expect(fila).toMatch(/,2,1$/)
    })
})
