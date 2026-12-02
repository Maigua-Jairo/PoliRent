import {jest} from '@jest/globals'
import request from 'supertest'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import {crearTokenJWT} from '../src/helpers/jwtHelper.js'
import {FACULTADES_EPN, normalizarFacultad} from '../src/config/facultades.js'

// Etapa A (facultades): lista oficial, GET /api/facultades, registro y perfil de estudiante y administrador. Sin base de datos.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const ESTUDIANTE = {_id: '64b7f0f2a1b2c3d4e5f61a01', rol: 'estudiante', versionSesion: 0, nombres: 'Ana', apellidos: 'Mora', facultad: 'Ingeniería Civil'}
const ADMIN = {_id: '64b7f0f2a1b2c3d4e5f61a02', rol: 'administrador', versionSesion: 0, nombres: 'Luis', apellidos: 'Paz', facultad: 'Escuela de Formación de Tecnólogos'}
const token = (u) => `Bearer ${crearTokenJWT(u._id, u.rol)}`

// sesion (findById().select) y luego el documento que actualiza el perfil (findById directo)
const sesionYPerfil = (u) => {
    const doc = {...u, save: async () => doc}
    jest.spyOn(Usuario, 'findById')
        .mockReturnValueOnce({select: () => Promise.resolve(u)})
        .mockResolvedValueOnce(doc)
    return doc
}

afterEach(() => jest.restoreAllMocks())

describe('A1. Lista oficial de facultades', () => {
    test('GET /api/facultades es publico y devuelve codigo y nombre', async () => {
        const res = await request(app).get('/api/facultades')
        expect(res.status).toBe(200)
        expect(res.body.facultades.map(f => f.codigo)).toEqual(['ESFOT', 'FIS', 'FIEE', 'FIM', 'FICA', 'FIQA', 'FIGP', 'FC', 'FCA'])
        expect(res.body.facultades[0]).toEqual({codigo: 'ESFOT', nombre: 'Escuela de Formación de Tecnólogos'})
    })

    test.each([
        ['ESFOT', 'Escuela de Formación de Tecnólogos'],
        ['fim', 'Ingeniería Mecánica'],
        ['ingenieria mecanica', 'Ingeniería Mecánica'],
        ['  INGENIERÍA   QUÍMICA y agroindustria ', 'Ingeniería Química y Agroindustria'],
        // nombres de la lista anterior: se aceptan y se guardan con el nombre nuevo
        ['Ingeniería en Sistemas', 'Ingeniería de Sistemas'],
        ['Ingeniería Civil', 'Ingeniería Civil y Ambiental'],
        ['Medicina', null],
        ['', null]
    ])('normaliza %j -> %j', (valor, esperado) => {
        expect(normalizarFacultad(valor)).toBe(esperado)
    })

    test('no tiene caracteres invisibles', () => {
        for (const f of FACULTADES_EPN) expect(f.nombre).toMatch(/^[\p{L} ]+$/u)
    })
})

describe('A3. Registro y perfil', () => {
    const valido = {nombres: 'Juan', apellidos: 'Perez', cedula: '1712345675', correo: 'juan.perez@epn.edu.ec', telefono: '0991234567', facultad: 'fis', password: 'Clave1234'}

    test('registro con el codigo guarda el nombre completo', async () => {
        jest.spyOn(Usuario, 'exists').mockResolvedValue(null)
        jest.spyOn(Usuario.prototype, 'save').mockImplementation(async function () { return this })
        const res = await request(app).post('/api/registro').send(valido)
        expect(res.status).toBe(201)
        expect(res.body.usuario.facultad).toBe('Ingeniería de Sistemas')
    })

    test('registro con una facultad fuera de la lista -> 400 con la lista', async () => {
        const res = await request(app).post('/api/registro').send({...valido, facultad: 'Medicina'})
        expect(res.status).toBe(400)
        expect(res.body.msg).toMatch(/^Selecciona una facultad valida: ESFOT \(Escuela de Formación de Tecnólogos\), FIS/)
    })

    test('el administrador cambia su facultad (de ESFOT a Mecanica)', async () => {
        const doc = sesionYPerfil(ADMIN)
        const res = await request(app).put('/api/perfil').set('Authorization', token(ADMIN)).send({facultad: 'Ingenieria Mecanica'})
        expect(res.status).toBe(200)
        expect(doc.facultad).toBe('Ingeniería Mecánica')
        expect(res.body.usuario).toMatchObject({rol: 'administrador', facultad: 'Ingeniería Mecánica'})
    })

    test('el estudiante con facultad antigua sigue funcionando si no la envia', async () => {
        const doc = sesionYPerfil(ESTUDIANTE)
        const res = await request(app).put('/api/perfil').set('Authorization', token(ESTUDIANTE)).send({telefono: '0987654321'})
        expect(res.status).toBe(200)
        expect(doc.facultad).toBe('Ingeniería Civil')
    })

    test('perfil con facultad invalida -> 400 para ambos roles', async () => {
        for (const u of [ESTUDIANTE, ADMIN]) {
            jest.spyOn(Usuario, 'findById').mockReturnValue({select: () => Promise.resolve(u)})
            const res = await request(app).put('/api/perfil').set('Authorization', token(u)).send({facultad: 'XYZ'})
            expect(res.status).toBe(400)
            expect(res.body.msg).toMatch(/^Selecciona una facultad valida/)
        }
    })

    test('el login devuelve la facultad del administrador', async () => {
        jest.spyOn(Usuario, 'findOne').mockResolvedValue({...ADMIN, matchPassword: async () => true})
        const res = await request(app).post('/api/login').send({correo: 'admin@asociacion.org', password: 'Clave1234'})
        expect(res.status).toBe(200)
        expect(res.body.usuario.facultad).toBe('Escuela de Formación de Tecnólogos')
    })

    test('el modelo acepta un administrador sin facultad y exige la del estudiante', () => {
        const admin = new Usuario({nombres: 'Luis', apellidos: 'Paz', cedula: '1710034065', correo: 'a@b.org', telefono: '0991234567', password: 'x', rol: 'administrador'})
        expect(admin.validateSync()?.errors?.facultad).toBeUndefined()
        const antiguo = new Usuario({nombres: 'Ana', apellidos: 'Mora', cedula: '1710034065', correo: 'ana@epn.edu.ec', telefono: '0991234567', password: 'x', facultad: 'Ingeniería Ambiental'})
        expect(antiguo.validateSync()?.errors?.facultad).toBeUndefined()
    })
})

describe('F2. Swagger documenta los cambios de la revision', () => {
    test('facultades, retiro, cantidad, cancelacion y errores nuevos', async () => {
        const {default: api} = await import('../src/docs/openapi.js')
        const esquemas = api.components.schemas
        expect(api.paths['/api/facultades'].get).toBeDefined()
        expect(esquemas.Prestamo.properties).toMatchObject({fechaRetiroProgramada: expect.any(Object), cantidad: expect.any(Object), motivoCancelacion: expect.any(Object)})
        expect(esquemas.Prestamo.properties.fechaEntregaProgramada.deprecated).toBe(true)
        expect(esquemas.Recurso.properties).toMatchObject({cantidad: expect.any(Object), cantidadDisponible: expect.any(Object)})
        const solicitud = api.paths['/api/prestamos'].post
        const cuerpo = solicitud.requestBody.content['application/json']
        expect(cuerpo.schema.properties.fechaEntrega.deprecated).toBe(true)
        expect(cuerpo.example).toMatchObject({fechaRetiro: '2026-12-03', horaRetiro: '10:00', fechaDevolucion: '2026-12-04'})
        // los ejemplos de fecha son dias habiles
        for (const dia of [cuerpo.example.fechaRetiro, cuerpo.example.fechaDevolucion]) expect([0, 6]).not.toContain(new Date(`${dia}T12:00:00Z`).getUTCDay())
        const ejemplos = Object.values(solicitud.responses[400].content['application/json'].examples).map(e => e.value.msg)
        expect(ejemplos).toEqual(expect.arrayContaining([
            'No se atiende los fines de semana; elige un dia de lunes a viernes para el retiro',
            expect.stringMatching(/^El recurso no esta disponible en ese horario/),
            'Solo hay 2 unidad(es) de este recurso'
        ]))
        expect(api.paths['/api/prestamos/{id}/cancelar'].put.requestBody.content['application/json'].schema.required).toEqual(['motivoCancelacion'])
    })
})
