import {jest} from '@jest/globals'
import request from 'supertest'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import Recurso from '../src/models/Recurso.js'
import Prestamo from '../src/models/Prestamo.js'
import Penalizacion from '../src/models/Penalizacion.js'
import Notificacion from '../src/models/Notificacion.js'
import {crearTokenJWT} from '../src/helpers/jwtHelper.js'
import {combinarFechaHora, calcularPenalizacionAtraso, calcularPenalizaciones, tarifas} from '../src/helpers/politicasHelper.js'
import {consulta, documento, conEvidencia, simularCloudinary} from './ayudantes.js'

// Etapa D: penalizacion por hora en prestamos del mismo dia (con tope diario) y por dia en los demas. Sin base de datos.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const en = (hora, dia = '2026-11-26') => combinarFechaHora(dia, hora)
// caso del revisor: retiro el 26 a las 08:00, debia devolver el 26 a las 11:00 y devolvio el 26 a las 13:00
const CASO = {fechaRetiro: en('08:00'), fechaDevolucion: en('11:00'), fechaReal: en('13:00')}

afterEach(() => {
    jest.useRealTimers()
    jest.restoreAllMocks()
    delete process.env.PENALIZACION_ATRASO_HORA
})

describe('D. calcularPenalizacionAtraso', () => {
    test('el 26 de 11:00 a 13:00: 2 horas -> 4 % (laptop con GPU de $1400 = $56.00)', () => {
        const r = calcularPenalizacionAtraso({...CASO, precio: 1400})
        expect(r).toMatchObject({tipoCalculo: 'hora', unidades: 2, porcentaje: 4, monto: 56})
        expect(r.formula).toBe('2 % x 2 hora(s) = 4 % (tope 5 % el primer dia); $1400.00 x 1 unidad(es) x 4 % = $56.00')
    })

    test('domino de $8: $0.32', () => {
        expect(calcularPenalizacionAtraso({...CASO, precio: 8}).monto).toBe(0.32)
    })

    test('fraccion de hora cuenta como hora completa', () => {
        expect(calcularPenalizacionAtraso({...CASO, fechaReal: en('11:01'), precio: 100})).toMatchObject({unidades: 1, porcentaje: 2, monto: 2})
    })

    test('por hora nunca supera la tarifa de un dia (5 %)', () => {
        expect(calcularPenalizacionAtraso({...CASO, fechaReal: en('17:00'), precio: 100})).toMatchObject({tipoCalculo: 'hora', unidades: 6, porcentaje: 5, monto: 5})
    })

    test('con 24 horas o mas pasa a la regla por dia', () => {
        const r = calcularPenalizacionAtraso({...CASO, fechaReal: en('12:00', '2026-11-27'), precio: 100})
        expect(r).toMatchObject({tipoCalculo: 'dia', unidades: 2, porcentaje: 10, monto: 10})
    })

    test('prestamo de varios dias: por dia aunque el atraso sea de horas', () => {
        const r = calcularPenalizacionAtraso({fechaRetiro: en('08:00', '2026-11-25'), fechaDevolucion: en('11:00'), fechaReal: en('13:00'), precio: 1400})
        expect(r).toMatchObject({tipoCalculo: 'dia', unidades: 1, porcentaje: 5, monto: 70})
    })

    test('se multiplica por la cantidad y respeta el tope de 100 % por dia', () => {
        expect(calcularPenalizacionAtraso({...CASO, precio: 8, cantidad: 3}).monto).toBe(0.96)
        expect(calcularPenalizacionAtraso({fechaDevolucion: en('11:00'), fechaReal: en('11:00', '2026-12-30'), precio: 10, cantidad: 2})).toMatchObject({porcentaje: 100, monto: 20})
    })

    test('sin atraso no hay penalizacion; sin fecha de retiro (solicitudes antiguas) se cobra por dia', () => {
        expect(calcularPenalizacionAtraso({...CASO, fechaReal: en('10:59'), precio: 100})).toMatchObject({unidades: 0, monto: 0, formula: 'Sin atraso: no hay penalizacion'})
        expect(calcularPenalizacionAtraso({fechaDevolucion: en('11:00'), fechaReal: en('13:00'), precio: 100})).toMatchObject({tipoCalculo: 'dia', porcentaje: 5})
    })

    test('la tarifa por hora sale de PENALIZACION_ATRASO_HORA', () => {
        process.env.PENALIZACION_ATRASO_HORA = '1'
        expect(tarifas().atrasoPorHora).toBe(1)
        expect(calcularPenalizacionAtraso({...CASO, precio: 100}).porcentaje).toBe(2)
    })

    test('calcularPenalizaciones guarda las horas en la penalizacion de atraso', () => {
        const r = calcularPenalizaciones({precio: 1400, fechaRetiro: CASO.fechaRetiro, fechaDevolucion: CASO.fechaDevolucion, fechaDevolucionReal: CASO.fechaReal})
        expect(r.penalizaciones).toEqual([{tipo: 'atraso', monto: 56, dias: 1, horas: 2, porcentaje: 4, etiqueta: 'atraso',
            formula: '2 % x 2 hora(s) = 4 % (tope 5 % el primer dia); $1400.00 x 1 unidad(es) x 4 % = $56.00', descripcion: 'Atraso de 2 hora(s) en la devolucion (prestamo del mismo dia)'}])
    })
})

describe('D. Devolucion tarde del mismo dia (PUT /api/prestamos/:id/devolver)', () => {
    test('11:00 -> 13:00 con la laptop de $1400 genera $56.00 y horasAtraso 2', async () => {
        const ADMIN = {_id: '64b7f0f2a1b2c3d4e5f61d02', rol: 'administrador', versionSesion: 0, nombres: 'Luis', apellidos: 'Paz'}
        const ID = '64b7f0f2a1b2c3d4e5f61d03'
        jest.useFakeTimers({now: CASO.fechaReal, doNotFake: ['nextTick', 'setImmediate', 'clearImmediate', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask', 'hrtime', 'performance']})
        jest.spyOn(Usuario, 'findById').mockReturnValue({select: () => Promise.resolve(ADMIN)})
        jest.spyOn(Notificacion, 'create').mockResolvedValue({})
        const prestamo = documento({_id: ID, usuario: 'e1', recurso: 'r1', estado: 'entregado', cantidad: 1, fechaRetiroProgramada: CASO.fechaRetiro, fechaDevolucion: CASO.fechaDevolucion})
        jest.spyOn(Prestamo, 'findById').mockImplementation(() => consulta(prestamo))
        jest.spyOn(Recurso, 'findById').mockImplementation(() => consulta(documento({_id: 'r1', nombre: 'Laptop con GPU', estado: 'prestado', precio: 1400})))
        jest.spyOn(Penalizacion, 'insertMany').mockImplementation(async (lista) => lista)
        simularCloudinary()
        const res = await conEvidencia(request(app).put(`/api/prestamos/${ID}/devolver`).set('Authorization', `Bearer ${crearTokenJWT(ADMIN._id, ADMIN.rol)}`))
        expect(res.status).toBe(200)
        expect(res.body.totalPenalizado).toBe(56)
        expect(res.body.penalizaciones[0]).toMatchObject({tipo: 'atraso', monto: 56, diasAtraso: 1, horasAtraso: 2})
    })
})
