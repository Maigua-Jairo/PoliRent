import {jest} from '@jest/globals'
import request from 'supertest'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import Recurso from '../src/models/Recurso.js'
import Prestamo from '../src/models/Prestamo.js'
import {crearTokenJWT} from '../src/helpers/jwtHelper.js'
import {PREGUNTAS_FRECUENTES, buscarPreguntaFrecuente, esPreguntaCalculoPenalizacion, interpretarHoras} from '../src/helpers/asistenteHelper.js'
import {reglasNegocio} from '../src/helpers/geminiHelper.js'
import {combinarFechaHora} from '../src/helpers/politicasHelper.js'
import {consulta} from './ayudantes.js'

// Etapa E: el asistente calcula penalizaciones con la formula, conoce las reglas nuevas y las recomendaciones
// descartan recursos sin unidades libres. Sin red ni base de datos.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const ESTUDIANTE = {_id: '64b7f0f2a1b2c3d4e5f61e01', rol: 'estudiante', versionSesion: 0, nombres: 'Ana', apellidos: 'Mora'}
const DIA = 864e5
const RECURSOS = [
    {_id: '64b7f0f2a1b2c3d4e5f61e11', nombre: 'Laptop con GPU', precio: 1400, categoria: 'tecnico', descripcion: 'Laptop para renderizado y videojuegos', etiquetas: ['laptop', 'gpu'], estado: 'disponible'},
    {_id: '64b7f0f2a1b2c3d4e5f61e12', nombre: 'Domino', precio: 8, categoria: 'recreativo', descripcion: 'Juego de domino', etiquetas: ['juego', 'mesa'], estado: 'disponible'}
]
const preguntar = (mensaje, conSesion = false) => {
    const req = request(app).post('/api/asistente')
    if (conSesion) req.set('Authorization', `Bearer ${crearTokenJWT(ESTUDIANTE._id, 'estudiante')}`)
    return req.send({mensaje})
}
const respuestaDe = (id) => PREGUNTAS_FRECUENTES.find(p => p.id === id).respuesta

beforeEach(() => {
    delete process.env.GEMINI_API_KEY
    jest.spyOn(Usuario, 'findById').mockReturnValue({select: () => Promise.resolve(ESTUDIANTE)})
    jest.spyOn(Recurso, 'find').mockReturnValue(consulta(RECURSOS))
    jest.spyOn(Prestamo, 'findOne').mockReturnValue(consulta(null))
    jest.spyOn(Prestamo, 'find').mockReturnValue(consulta([]))
    jest.spyOn(Prestamo, 'countDocuments').mockResolvedValue(0)
    jest.spyOn(console, 'log').mockImplementation(() => {})
})
afterEach(() => {
    jest.restoreAllMocks()
    delete process.env.PENALIZACION_ATRASO_DIA
})

describe('E1. Cuanto pagaria por no devolver a tiempo', () => {
    test.each([
        ['Cuanto deberia pagar por un recurso que no entregue en la fecha establecida', true],
        ['si el 26 a las 11 tenia que entregar y lo entregue el 26 a las 13, cuanto pago', true],
        ['cuánto me cobran si devuelvo tarde la laptop', true],
        ['cuanto debo', false],
        ['que pasa si devuelvo tarde un recurso', false],
        ['cuanto cuesta la laptop', false]
    ])('"%s" -> %s', (mensaje, esperado) => {
        expect(esPreguntaCalculoPenalizacion(mensaje)).toBe(esperado)
    })

    test('sin sesion: formula paso a paso con las tarifas vigentes y un ejemplo', async () => {
        const res = await preguntar('Cuanto deberia pagar por un recurso que no entregue en la fecha establecida')
        expect(res.status).toBe(200)
        expect(res.body).toMatchObject({tipo: 'ayuda', motor: 'local', recomendaciones: [], prestamoActivo: null})
        const texto = res.body.respuesta
        expect(texto).toContain('Por atraso: 5 % del precio x días de atraso (cada día o fracción, tope 100 %)')
        expect(texto).toContain('2 % del precio x horas de atraso (cada hora o fracción, tope 5 % el primer día')
        expect(texto).toContain('Daño o incompleto: 20 % del precio. Pérdida: 100 %')
        expect(texto).toContain('2 días tarde -> 5 % x 2 dia(s) = 10 %')
        expect(texto).toContain('$100.00 x 1 unidad(es) x 10 % = $10.00')
        expect(res.body.enlaces).toEqual(expect.arrayContaining([{texto: 'Mis penalizaciones', ruta: '/penalizaciones'}]))
    })

    test('el ejemplo del revisor (26 a las 11 -> 26 a las 13) se calcula por hora', async () => {
        const res = await preguntar('si el 26 a las 11 tenia que entregar y lo entregue el 26 a las 13, cuanto pago')
        expect(res.body.respuesta).toContain('el atraso es de 2 hora(s) y se cobra por hora: 2 % x 2 hora(s) = 4 % (tope 5 % el primer dia)')
        expect(res.body.respuesta).toContain('Si el préstamo era de varios días, se cobra por día: 5 % x 1 dia(s) = 5 %')
    })

    test('con un recurso conocido usa su precio real (laptop con GPU: $56.00; domino: $0.32)', async () => {
        const laptop = await preguntar('debia devolver la laptop con GPU el 26 a las 11:00 y la devolvi el 26 a las 13:00, cuanto pago?')
        expect(laptop.body.respuesta).toContain('$1400.00 x 1 unidad(es) x 4 % = $56.00 (Laptop con GPU ($1400.00))')
        const domino = await preguntar('cuanto pago si devolvi el domino a las 13:00 y era a las 11:00')
        expect(domino.body.respuesta).toContain('$8.00 x 1 unidad(es) x 4 % = $0.32')
    })

    test('si no se pueden interpretar las fechas pide los datos', async () => {
        const res = await preguntar('cuanto pago si lo devolvi tarde el 45')
        expect(res.body.respuesta).toMatch(/No pude interpretar las fechas/)
    })

    test('interpretarHoras entiende "26 a las 11" y "13:00"', () => {
        const ahora = combinarFechaHora('2026-11-27', '10:00')
        const r = interpretarHoras('tenia que devolver el 26 a las 11 y lo devolvi a las 13:00', ahora)
        expect(r.programada).toEqual(combinarFechaHora('2026-11-26', '11:00'))
        expect(r.real).toEqual(combinarFechaHora('2026-11-26', '13:00'))
        expect(r.mismoDia).toBe(true)
        expect(interpretarHoras('a las 11', ahora)).toBeNull()
    })

    test('con sesion y un prestamo vencido calcula lo que lleva acumulado hoy', async () => {
        Prestamo.find.mockReturnValue(consulta([{_id: 'v1', estado: 'entregado', cantidad: 1, recurso: {nombre: 'Proyector', precio: 100},
            fechaRetiroProgramada: new Date(Date.now() - 4 * DIA), fechaDevolucion: new Date(Date.now() - 30 * 36e5)}]))
        const res = await preguntar('cuanto tendria que pagar por devolver tarde?', true)
        expect(res.body.respuesta).toContain('Tus préstamos vencidos: Proyector lleva 2 día(s) de atraso: hoy acumulas $10.00')
        expect(Prestamo.find).toHaveBeenCalledWith(expect.objectContaining({usuario: ESTUDIANTE._id, estado: 'entregado'}))
    })

    test('las tarifas salen de las variables de entorno (nunca escritas a mano)', async () => {
        process.env.PENALIZACION_ATRASO_DIA = '6'
        const res = await preguntar('cuanto me cobran por entregar tarde')
        expect(res.body.respuesta).toContain('Por atraso: 6 % del precio x días')
        expect(res.body.respuesta).toContain('tope 6 % el primer día')
    })
})

describe('E3. Reglas nuevas en las preguntas frecuentes y en Gemini', () => {
    test.each([
        ['atienden los sabados?', 'horario'],
        ['puedo devolver el recurso un domingo', 'horario'],
        ['puedo pedir varias unidades de un recurso', 'cantidad_disponibilidad'],
        ['por que dice que el recurso esta ocupado en ese horario', 'cantidad_disponibilidad'],
        ['como cancelo una solicitud', 'cancelar'],
        ['como cambio mi facultad', 'perfil']
    ])('"%s" -> %s', (mensaje, id) => {
        expect(buscarPreguntaFrecuente(mensaje)?.pregunta.id).toBe(id)
    })

    test('las respuestas usan "retiro", fines de semana, cantidad, motivo de cancelacion, vencimiento y facultad', () => {
        expect(respuestaDe('horario')).toMatch(/de lunes a viernes.*no se atiende los sábados ni los domingos/)
        expect(respuestaDe('reservar')).toMatch(/cuántas unidades necesitas.*fecha y hora de retiro.*ya está ocupado en ese horario/)
        expect(respuestaDe('cancelar')).toMatch(/debes escribir el motivo de la cancelación \(de 10 a 200 caracteres\)/)
        expect(respuestaDe('recordatorios')).toMatch(/aviso único si el préstamo vence/)
        expect(respuestaDe('perfil')).toMatch(/cambiar tu facultad/)
        expect(respuestaDe('penalizaciones')).toMatch(/2 % por cada hora o fracción/)
    })

    test('no hay preguntas frecuentes repetidas', () => {
        const ids = PREGUNTAS_FRECUENTES.map(p => p.id)
        expect(new Set(ids).size).toBe(ids.length)
    })

    test('Gemini recibe las reglas nuevas (sin llamadas de red)', () => {
        const reglas = reglasNegocio()
        expect(reglas).toContain('fecha y hora de retiro')
        expect(reglas).toContain('de lunes a viernes')
        expect(reglas).toContain('no se atiende sabados ni domingos')
        expect(reglas).toContain('No se puede pedir un recurso ocupado en ese horario')
        expect(reglas).toContain('debe escribir el motivo (10 a 200 caracteres)')
        expect(reglas).toContain('aviso unico cuando el prestamo vence')
        expect(reglas).toContain('2 horas x 2 % = 4 % del precio')
        expect(reglas).toContain('ESFOT (Escuela de Formación de Tecnólogos)')
    })
})

describe('E4. Recomendaciones: sin mantenimiento ni recursos sin unidades libres', () => {
    test('POST /api/recomendaciones descarta los recursos sin unidades libres ahora', async () => {
        Recurso.find.mockReturnValue(consulta([
            {...RECURSOS[0], cantidad: 1},
            {_id: '64b7f0f2a1b2c3d4e5f61e13', nombre: 'Laptop de oficina', categoria: 'tecnico', descripcion: 'Laptop para documentos', etiquetas: ['laptop'], estado: 'disponible', cantidad: 2}
        ]))
        Prestamo.aggregate.mockResolvedValue([{_id: RECURSOS[0]._id, unidades: 1}])
        const res = await request(app).post('/api/recomendaciones').set('Authorization', `Bearer ${crearTokenJWT(ESTUDIANTE._id, 'estudiante')}`)
            .send({contexto: 'necesito una laptop para mi proyecto'})
        expect(res.status).toBe(200)
        expect(res.body.recomendaciones.map(r => r.recurso.nombre)).toEqual(['Laptop de oficina'])
        expect(res.body.recomendaciones[0].recurso).toMatchObject({cantidad: 2, cantidadDisponible: 2})
        // nunca se consultan los recursos en mantenimiento
        expect(Recurso.find).toHaveBeenCalledWith({estado: {$ne: 'mantenimiento'}})
    })

    test('el asistente sin sesion tampoco recomienda un recurso sin unidades libres', async () => {
        Recurso.find.mockReturnValue(consulta([{...RECURSOS[0], cantidad: 1}]))
        Prestamo.aggregate.mockResolvedValue([{_id: RECURSOS[0]._id, unidades: 1}])
        const res = await preguntar('necesito una laptop con gpu para renderizar mi proyecto')
        expect(res.status).toBe(200)
        expect(res.body.recomendaciones).toEqual([])
    })
})
