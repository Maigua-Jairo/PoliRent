import {jest} from '@jest/globals'
import request from 'supertest'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import Recurso from '../src/models/Recurso.js'
import Prestamo from '../src/models/Prestamo.js'
import Penalizacion from '../src/models/Penalizacion.js'
import Notificacion from '../src/models/Notificacion.js'
import {crearTokenJWT} from '../src/helpers/jwtHelper.js'
import {combinarFechaHora, calcularPenalizaciones, esFinDeSemana} from '../src/helpers/politicasHelper.js'
import {picoOcupacion, verificarCapacidad} from '../src/helpers/disponibilidadHelper.js'
import {consulta, documento, conEvidencia, simularCloudinary} from './ayudantes.js'

// Etapa B: retiro (antes entrega), cantidad, solapamiento de horarios y fines de semana. Sin base de datos.
// La hora se inyecta con relojes falsos (solo Date): no depende del dia real en que se ejecutan las pruebas.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const ESTUDIANTE = {_id: '64b7f0f2a1b2c3d4e5f61b01', rol: 'estudiante', versionSesion: 0, nombres: 'Ana', apellidos: 'Mora'}
const ADMIN = {_id: '64b7f0f2a1b2c3d4e5f61b02', rol: 'administrador', versionSesion: 0, nombres: 'Luis', apellidos: 'Paz'}
const ID_RECURSO = '64b7f0f2a1b2c3d4e5f61b03'
const ID_PRESTAMO = '64b7f0f2a1b2c3d4e5f61b04'
const token = (u) => `Bearer ${crearTokenJWT(u._id, u.rol)}`
const sesion = (u) => jest.spyOn(Usuario, 'findById').mockReturnValue({select: () => Promise.resolve(u)})

// semana fija de dias habiles: miercoles 2 de diciembre de 2026 a las 10:00 de Ecuador
const MIERCOLES = '2026-12-02'
const JUEVES = '2026-12-03'
const VIERNES = '2026-12-04'
const SABADO = '2026-12-05'
const DOMINGO = '2026-12-06'
const LUNES = '2026-12-07'
const fijarAhora = (dia, hora) => jest.useFakeTimers({
    now: combinarFechaHora(dia, hora),
    doNotFake: ['nextTick', 'setImmediate', 'clearImmediate', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask', 'hrtime', 'performance']
})
const en = (dia, hora) => combinarFechaHora(dia, hora)

beforeEach(() => {
    jest.spyOn(Notificacion, 'create').mockResolvedValue({})
    jest.spyOn(Usuario, 'find').mockReturnValue({select: () => Promise.resolve([{_id: ADMIN._id}])})
    jest.spyOn(console, 'error').mockImplementation(() => {})
    simularCloudinary()
})
afterEach(() => {
    jest.useRealTimers()
    jest.restoreAllMocks()
    for (const v of ['VALIDAR_HORARIO', 'MAX_CANTIDAD_POR_SOLICITUD']) delete process.env[v]
})

describe('B. Solicitud: retiro, cantidad y solapamiento', () => {
    let recurso
    let activos
    const base = () => ({recursoId: ID_RECURSO, motivoPrestamo: 'Exposicion', aceptaTerminos: true, docenteReferencia: {nombre: 'Carlos Ruiz', correo: 'carlos.ruiz@epn.edu.ec'}})
    const solicitar = (cuerpo) => request(app).post('/api/prestamos').set('Authorization', token(ESTUDIANTE)).send({...base(), ...cuerpo})
    const ocupado = (desde, hasta, cambios = {}) => ({_id: `p${Math.random()}`, estado: 'aprobado', cantidad: 1, fechaRetiroProgramada: desde, fechaDevolucion: hasta, createdAt: en(MIERCOLES, '08:00'), ...cambios})

    beforeEach(() => {
        fijarAhora(MIERCOLES, '09:00')
        sesion(ESTUDIANTE)
        recurso = {_id: ID_RECURSO, nombre: 'Proyector Epson', estado: 'disponible', cantidad: 1}
        activos = []
        jest.spyOn(Recurso, 'findById').mockImplementation(async () => recurso)
        jest.spyOn(Prestamo, 'countDocuments').mockResolvedValue(0)
        jest.spyOn(Prestamo, 'find').mockImplementation(() => consulta(() => activos))
        jest.spyOn(Penalizacion, 'find').mockReturnValue(consulta([]))
        jest.spyOn(Prestamo, 'create').mockImplementation(async (datos) => ({_id: 'nuevo', estado: 'pendiente', createdAt: new Date(), ...datos}))
        jest.spyOn(Prestamo, 'deleteOne').mockResolvedValue({})
    })

    test('B1. fechaRetiro y horaRetiro: se guarda fechaRetiroProgramada y sale con su alias', async () => {
        const res = await solicitar({fechaRetiro: JUEVES, horaRetiro: '10:00', fechaDevolucion: JUEVES, horaDevolucion: '16:00'})
        expect(res.status).toBe(201)
        expect(Prestamo.create.mock.calls[0][0].fechaRetiroProgramada).toEqual(en(JUEVES, '10:00'))
        expect(res.body.prestamo).toMatchObject({
            cantidad: 1, fechaRetiroProgramada: en(JUEVES, '10:00').toISOString(), fechaEntregaProgramada: en(JUEVES, '10:00').toISOString(),
            motivoCancelacion: '', canceladoEn: null
        })
        // aviso a los administradores con la cantidad y el retiro
        expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({tipo: 'solicitud_nueva', mensaje: expect.stringContaining('(1 unidad(es)) para retirarlo el 03/12/2026 10:00')}))
    })

    test('B1. fechaRetiro y fechaEntrega iguales se aceptan', async () => {
        const res = await solicitar({fechaRetiro: JUEVES, fechaEntrega: JUEVES, fechaDevolucion: VIERNES})
        expect(res.status).toBe(201)
    })

    test('B3. mismo recurso a la misma hora (cantidad 1) -> 400', async () => {
        activos = [ocupado(en(JUEVES, '10:00'), en(JUEVES, '12:00'))]
        const res = await solicitar({fechaRetiro: JUEVES, horaRetiro: '11:00', fechaDevolucion: JUEVES, horaDevolucion: '13:00'})
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('El recurso no esta disponible en ese horario; el siguiente horario libre empieza el 03/12/2026 12:00')
        expect(Prestamo.create).not.toHaveBeenCalled()
        // la consulta solo cuenta solicitudes activas: rechazadas y canceladas liberan el horario
        expect(Prestamo.find).toHaveBeenCalledWith({recurso: ID_RECURSO, estado: {$in: ['pendiente', 'aprobado', 'entregado']}})
    })

    test('B3. una solicitud pendiente tambien ocupa el horario', async () => {
        activos = [ocupado(en(JUEVES, '10:00'), en(JUEVES, '12:00'), {estado: 'pendiente'})]
        const res = await solicitar({fechaRetiro: JUEVES, horaRetiro: '09:00', fechaDevolucion: JUEVES, horaDevolucion: '10:30'})
        expect(res.status).toBe(400)
        expect(res.body.msg).toMatch(/^El recurso no esta disponible en ese horario/)
    })

    test('B3. intervalos que solo se tocan en el borde no se solapan', async () => {
        activos = [ocupado(en(JUEVES, '08:00'), en(JUEVES, '10:00'))]
        const res = await solicitar({fechaRetiro: JUEVES, horaRetiro: '10:00', fechaDevolucion: JUEVES, horaDevolucion: '12:00'})
        expect(res.status).toBe(201)
    })

    test('B2. con 3 unidades y 2 ocupadas quedan 1: pedir 2 -> 400 con las que quedan; pedir 1 -> 201', async () => {
        recurso.cantidad = 3
        activos = [ocupado(en(JUEVES, '08:00'), en(VIERNES, '12:00'), {cantidad: 2})]
        const dos = await solicitar({fechaRetiro: JUEVES, horaRetiro: '10:00', fechaDevolucion: JUEVES, horaDevolucion: '12:00', cantidad: 2})
        expect(dos.status).toBe(400)
        expect(dos.body.msg).toBe('El recurso no esta disponible en ese horario: solo quedan 1 unidad(es) libres en ese horario')
        const una = await solicitar({fechaRetiro: JUEVES, horaRetiro: '10:00', fechaDevolucion: JUEVES, horaDevolucion: '12:00', cantidad: 1})
        expect(una.status).toBe(201)
        expect(una.body.prestamo.cantidad).toBe(1)
    })

    test('B2. dos prestamos que no se cruzan entre si pueden reutilizar las mismas unidades', () => {
        const lista = [ocupado(en(JUEVES, '08:00'), en(JUEVES, '10:00')), ocupado(en(JUEVES, '11:00'), en(JUEVES, '13:00'))]
        expect(picoOcupacion(lista, en(JUEVES, '07:00').getTime(), en(JUEVES, '18:00').getTime())).toBe(1)
        expect(verificarCapacidad({cantidad: 2}, lista, {inicio: en(JUEVES, '07:00'), fin: en(JUEVES, '18:00'), cantidad: 1}).cabe).toBe(true)
    })

    test.each([
        [{cantidad: 2}, 'Solo hay 1 unidad(es) de este recurso'],
        [{cantidad: 0}, 'La cantidad debe ser un numero entero entre 1 y 10'],
        [{cantidad: 1.5}, 'La cantidad debe ser un numero entero entre 1 y 10'],
        [{cantidad: 11}, 'La cantidad debe ser un numero entero entre 1 y 10'],
        [{cantidad: {$gt: 0}}, 'La cantidad debe ser un numero entero entre 1 y 10']
    ])('B2. cantidad %j -> 400 "%s"', async (cambios, msg) => {
        const res = await solicitar({fechaRetiro: JUEVES, fechaDevolucion: VIERNES, ...cambios})
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe(msg)
    })

    test('B2. el maximo por solicitud sale de MAX_CANTIDAD_POR_SOLICITUD', async () => {
        process.env.MAX_CANTIDAD_POR_SOLICITUD = '3'
        const res = await solicitar({fechaRetiro: JUEVES, fechaDevolucion: VIERNES, cantidad: 4})
        expect(res.body.msg).toBe('La cantidad debe ser un numero entero entre 1 y 3')
    })

    test('B3. un recurso en mantenimiento no se puede solicitar en ningun horario', async () => {
        recurso.estado = 'mantenimiento'
        const res = await solicitar({fechaRetiro: JUEVES, fechaDevolucion: VIERNES})
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('El recurso no esta disponible: esta en mantenimiento')
    })

    test('B3. "prestado" ya no bloquea una reserva en otro horario', async () => {
        recurso.estado = 'prestado'
        activos = [ocupado(en(MIERCOLES, '08:00'), en(MIERCOLES, '17:00'), {estado: 'entregado'})]
        const res = await solicitar({fechaRetiro: JUEVES, fechaDevolucion: VIERNES})
        expect(res.status).toBe(201)
    })

    test('B3. carrera: si otra solicitud anterior tomo la unidad, la nueva se borra (400)', async () => {
        let consultas = 0
        Prestamo.find.mockImplementation(() => consulta(() => {
            consultas += 1
            // 1a consulta (antes de crear): libre. Despues: aparece otra solicitud creada antes que esta
            return consultas === 1 ? [] : [ocupado(en(JUEVES, '10:00'), en(JUEVES, '12:00'), {estado: 'pendiente', createdAt: new Date(Date.now() - 1000)})]
        }))
        const res = await solicitar({fechaRetiro: JUEVES, horaRetiro: '10:00', fechaDevolucion: JUEVES, horaDevolucion: '12:00'})
        expect(res.status).toBe(400)
        expect(res.body.msg).toMatch(/^El recurso no esta disponible en ese horario/)
        expect(Prestamo.deleteOne).toHaveBeenCalledWith({_id: 'nuevo'})
    })
})

describe('B4. Fines de semana', () => {
    const base = () => ({recursoId: ID_RECURSO, aceptaTerminos: true, docenteReferencia: {nombre: 'Carlos Ruiz', correo: 'carlos.ruiz@epn.edu.ec'}})
    const solicitar = (cuerpo) => request(app).post('/api/prestamos').set('Authorization', token(ESTUDIANTE)).send({...base(), ...cuerpo})

    beforeEach(() => {
        process.env.VALIDAR_FINES_DE_SEMANA = 'true'
        sesion(ESTUDIANTE)
        jest.spyOn(Recurso, 'findById').mockResolvedValue({_id: ID_RECURSO, nombre: 'Proyector', estado: 'disponible'})
        jest.spyOn(Prestamo, 'countDocuments').mockResolvedValue(0)
        jest.spyOn(Prestamo, 'find').mockReturnValue(consulta([]))
        jest.spyOn(Penalizacion, 'find').mockReturnValue(consulta([]))
        jest.spyOn(Prestamo, 'create').mockImplementation(async (datos) => ({_id: 'nuevo', estado: 'pendiente', ...datos}))
    })

    test('esFinDeSemana usa el dia de Ecuador', () => {
        expect(esFinDeSemana(en(SABADO, '10:00'))).toBe(true)
        expect(esFinDeSemana(en(DOMINGO, '23:30'))).toBe(true)
        expect(esFinDeSemana(en(LUNES, '00:30'))).toBe(false)
        // viernes 23:30 en Ecuador ya es sabado en UTC
        expect(esFinDeSemana(en(VIERNES, '23:30'))).toBe(false)
    })

    test('retiro en sabado -> 400', async () => {
        fijarAhora(MIERCOLES, '10:00')
        const res = await solicitar({fechaRetiro: SABADO, fechaDevolucion: LUNES})
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('No se atiende los fines de semana; elige un dia de lunes a viernes')
    })

    test('devolucion en domingo (solo la fecha) -> 400', async () => {
        fijarAhora(MIERCOLES, '10:00')
        const res = await solicitar({fechaRetiro: JUEVES, fechaDevolucion: DOMINGO})
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('No se atiende los fines de semana; elige un dia de lunes a viernes')
    })

    test('un sabado se puede enviar la solicitud para el lunes', async () => {
        fijarAhora(SABADO, '11:00')
        const res = await solicitar({fechaRetiro: LUNES, horaRetiro: '10:00', fechaDevolucion: LUNES, horaDevolucion: '15:00'})
        expect(res.status).toBe(201)
    })

    test('un sabado sin fechaRetiro (por defecto hoy) -> 400', async () => {
        fijarAhora(SABADO, '11:00')
        const res = await solicitar({fechaDevolucion: LUNES})
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('No se atiende los fines de semana; elige un dia de lunes a viernes')
    })

    test('viernes despues del cierre sin fechaRetiro: el retiro pasa al lunes a la apertura', async () => {
        process.env.VALIDAR_HORARIO = 'true'
        fijarAhora(VIERNES, '20:00')
        const res = await solicitar({fechaDevolucion: LUNES, horaDevolucion: '15:00'})
        expect(res.status).toBe(201)
        expect(Prestamo.create.mock.calls[0][0].fechaRetiroProgramada).toEqual(en(LUNES, '07:00'))
    })

    test('con VALIDAR_FINES_DE_SEMANA=false se permite', async () => {
        process.env.VALIDAR_FINES_DE_SEMANA = 'false'
        fijarAhora(MIERCOLES, '10:00')
        expect((await solicitar({fechaRetiro: SABADO, fechaDevolucion: LUNES})).status).toBe(201)
    })

    describe('el administrador no entrega ni recibe en fin de semana (por id y por QR)', () => {
        let prestamo
        beforeEach(() => {
            sesion(ADMIN)
            jest.spyOn(Prestamo, 'findById').mockImplementation(() => consulta(prestamo))
            jest.spyOn(Prestamo, 'findOne').mockImplementation(() => consulta(prestamo))
            jest.spyOn(Recurso, 'findById').mockImplementation(() => consulta(documento({_id: ID_RECURSO, nombre: 'Proyector', estado: 'prestado', precio: 100})))
            jest.spyOn(Penalizacion, 'insertMany').mockResolvedValue([])
        })

        test.each([
            ['entregar', 'aprobado', (r) => conEvidencia(r.put(`/api/prestamos/${ID_PRESTAMO}/entregar`).set('Authorization', token(ADMIN)))],
            ['devolver', 'entregado', (r) => conEvidencia(r.put(`/api/prestamos/${ID_PRESTAMO}/devolver`).set('Authorization', token(ADMIN)))],
            ['escanear', 'aprobado', (r) => r.post('/api/prestamos/escanear').set('Authorization', token(ADMIN)).send({codigo: 'b'.repeat(32)})]
        ])('%s un sabado -> 400', async (_, estado, ruta) => {
            fijarAhora(SABADO, '10:00')
            prestamo = documento({_id: ID_PRESTAMO, usuario: ESTUDIANTE._id, recurso: ID_RECURSO, estado, fechaDevolucion: en(LUNES, '18:00'), codigoQR: 'b'.repeat(32)})
            const res = await ruta(request(app))
            expect(res.status).toBe(400)
            expect(res.body.msg).toBe('No se atiende los fines de semana')
            expect(prestamo.estado).toBe(estado)
        })

        test('un lunes si se registra la devolucion', async () => {
            fijarAhora(LUNES, '10:00')
            prestamo = documento({_id: ID_PRESTAMO, usuario: ESTUDIANTE._id, recurso: ID_RECURSO, estado: 'entregado', fechaDevolucion: en(LUNES, '18:00')})
            const res = await conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/devolver`).set('Authorization', token(ADMIN)))
            expect(res.status).toBe(200)
        })
    })
})

describe('B1/B3. Entrega, aprobacion y estado del recurso', () => {
    let prestamo
    let recurso
    let entregados
    beforeEach(() => {
        fijarAhora(JUEVES, '10:00')
        sesion(ADMIN)
        entregados = []
        jest.spyOn(Prestamo, 'findById').mockImplementation(() => consulta(prestamo))
        jest.spyOn(Recurso, 'findById').mockImplementation(() => consulta(recurso))
        jest.spyOn(Prestamo, 'find').mockImplementation(() => consulta(() => entregados))
        jest.spyOn(Penalizacion, 'insertMany').mockImplementation(async (lista) => lista)
    })
    const nuevo = (cambios) => documento({_id: ID_PRESTAMO, usuario: ESTUDIANTE._id, recurso: ID_RECURSO, cantidad: 1, ...cambios})

    test('una solicitud antigua con fechaEntregaProgramada sigue validando el retiro', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Proyector', estado: 'disponible'})
        prestamo = nuevo({estado: 'aprobado', fechaEntregaProgramada: en(VIERNES, '10:00'), fechaDevolucion: en(VIERNES, '15:00')})
        const res = await conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/entregar`).set('Authorization', token(ADMIN)))
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('Esta solicitud esta programada para retirarse el 04/12/2026 10:00, no se puede entregar antes')
    })

    test('aprobar no cambia el estado del recurso; entregar lo deja prestado', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Proyector', estado: 'disponible'})
        prestamo = nuevo({estado: 'pendiente', fechaRetiroProgramada: en(JUEVES, '10:00'), fechaDevolucion: en(JUEVES, '15:00')})
        const aprobar = await request(app).put(`/api/prestamos/${ID_PRESTAMO}/aprobar`).set('Authorization', token(ADMIN))
        expect(aprobar.status).toBe(200)
        expect(recurso.estado).toBe('disponible')
        const entregar = await conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/entregar`).set('Authorization', token(ADMIN)))
        expect(entregar.status).toBe(200)
        expect(recurso.estado).toBe('prestado')
    })

    test('al aprobar se vuelve a comprobar la capacidad con las aprobadas', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Proyector', estado: 'disponible'})
        prestamo = nuevo({estado: 'pendiente', fechaRetiroProgramada: en(VIERNES, '10:00'), fechaDevolucion: en(VIERNES, '15:00')})
        entregados = [{_id: 'otro', estado: 'aprobado', cantidad: 1, fechaRetiroProgramada: en(VIERNES, '09:00'), fechaDevolucion: en(VIERNES, '11:00')}]
        const res = await request(app).put(`/api/prestamos/${ID_PRESTAMO}/aprobar`).set('Authorization', token(ADMIN))
        expect(res.status).toBe(400)
        expect(res.body.msg).toMatch(/^El recurso no esta disponible en ese horario.*ya hay otras solicitudes aprobadas$/)
        expect(prestamo.estado).toBe('pendiente')
    })

    test('con varias unidades, devolver una en buen estado deja el recurso prestado si quedan otras fuera', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Laptop', estado: 'prestado', cantidad: 3, precio: 100})
        prestamo = nuevo({estado: 'entregado', fechaRetiroProgramada: en(JUEVES, '08:00'), fechaDevolucion: en(JUEVES, '17:00')})
        entregados = [{_id: 'otro', estado: 'entregado', cantidad: 1, fechaDevolucion: en(VIERNES, '17:00')}]
        const res = await conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/devolver`).set('Authorization', token(ADMIN)))
        expect(res.status).toBe(200)
        expect(recurso.estado).toBe('prestado')
        entregados = []
        prestamo = nuevo({estado: 'entregado', fechaRetiroProgramada: en(JUEVES, '08:00'), fechaDevolucion: en(JUEVES, '17:00')})
        await conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/devolver`).set('Authorization', token(ADMIN)))
        expect(recurso.estado).toBe('disponible')
    })

    test('con varias unidades no se entregan mas de las que hay', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Laptop', estado: 'prestado', cantidad: 2})
        prestamo = nuevo({estado: 'aprobado', cantidad: 2, fechaDevolucion: en(VIERNES, '17:00')})
        entregados = [{_id: 'otro', estado: 'entregado', cantidad: 1, fechaDevolucion: en(VIERNES, '17:00')}]
        const res = await conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/entregar`).set('Authorization', token(ADMIN)))
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('El recurso no esta disponible para la entrega')
    })

    test('las penalizaciones se multiplican por la cantidad prestada', async () => {
        recurso = documento({_id: ID_RECURSO, nombre: 'Laptop', estado: 'prestado', cantidad: 3, precio: 100})
        prestamo = nuevo({estado: 'entregado', cantidad: 2, fechaRetiroProgramada: en('2026-11-30', '08:00'), fechaDevolucion: en(MIERCOLES, '17:00')})
        const res = await conEvidencia(request(app).put(`/api/prestamos/${ID_PRESTAMO}/devolver`).set('Authorization', token(ADMIN)))
        expect(res.status).toBe(200)
        // 17 h de atraso en un prestamo de varios dias: 1 dia x 5 % x $100 x 2 unidades = $10
        expect(res.body.totalPenalizado).toBe(10)
        expect(Notificacion.create).toHaveBeenCalledWith(expect.objectContaining({tipo: 'devuelto', mensaje: expect.stringMatching(/^Devolucion registrada de "Laptop".*Debes \$10\.00: atraso \$10\.00\./)}))
    })

    test('con cantidad 1 el calculo queda igual que antes', () => {
        const uno = calcularPenalizaciones({precio: 100, fechaDevolucion: en(MIERCOLES, '10:00'), fechaDevolucionReal: en(VIERNES, '09:00'), condicion: 'danado'})
        expect(uno.penalizaciones.map(p => [p.tipo, p.monto])).toEqual([['danio', 20], ['atraso', 10]])
        // perdida 100 % de $300 + atraso de 2 dias (10 % de $300): desde el commit de Jairo el atraso se suma a la condicion
        const tres = calcularPenalizaciones({precio: 100, cantidad: 3, fechaDevolucion: en(MIERCOLES, '10:00'), fechaDevolucionReal: en(VIERNES, '09:00'), condicion: 'perdido'})
        expect(tres.total).toBe(330)
    })
})

describe('B2. Recurso: cantidad y cantidadDisponible', () => {
    beforeEach(() => {
        sesion(ADMIN)
        jest.spyOn(Recurso, 'findOne').mockReturnValue(consulta(null))
        jest.spyOn(Recurso, 'create').mockImplementation(async (datos) => ({_id: ID_RECURSO, ...datos}))
    })
    const crear = (cambios) => request(app).post('/api/recursos').set('Authorization', token(ADMIN)).send({
        nombre: 'Laptop gamer', categoria: 'tecnico', precio: 100, etiquetas: ['computadora'],
        imagen: 'https://res.cloudinary.com/demo/laptop.jpg', ...cambios
    })

    test.each([0, -1, 1.5, 1001, '2.5', 'diez', {$gt: 1}, [3]])('cantidad %j -> 400', async (cantidad) => {
        const res = await crear({cantidad})
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('La cantidad del recurso debe ser un numero entero entre 1 y 1000')
    })

    test('cantidad como texto (multipart) se guarda como numero', async () => {
        const res = await crear({cantidad: '4'})
        expect(res.status).toBe(201)
        expect(Recurso.create.mock.calls[0][0].cantidad).toBe(4)
    })

    test('GET /api/recursos calcula cantidadDisponible con una sola agregacion', async () => {
        jest.spyOn(Recurso, 'find').mockReturnValue(consulta([
            {_id: 'r1', nombre: 'Laptop', estado: 'prestado', cantidad: 3},
            {_id: 'r2', nombre: 'Proyector', estado: 'disponible'},
            {_id: 'r3', nombre: 'Balon', estado: 'mantenimiento', cantidad: 2}
        ]))
        Prestamo.aggregate.mockResolvedValue([{_id: 'r1', unidades: 2}])
        const res = await request(app).get('/api/recursos')
        expect(res.status).toBe(200)
        expect(res.body.recursos.map(r => [r._id, r.cantidad, r.cantidadDisponible])).toEqual([['r1', 3, 1], ['r2', 1, 1], ['r3', 2, 0]])
        expect(Prestamo.aggregate).toHaveBeenCalledTimes(1)
        expect(Prestamo.aggregate.mock.calls[0][0][0]).toEqual({$match: {recurso: {$in: ['r1', 'r2', 'r3']}, estado: {$in: ['aprobado', 'entregado']}}})
    })
})
