import {jest} from '@jest/globals'
import request from 'supertest'
import app from '../src/server.js'
import Usuario from '../src/models/Usuario.js'
import {crearTokenJWT} from '../src/helpers/jwtHelper.js'
import {consulta, documento} from './ayudantes.js'

// HU de perfil: GET /api/perfil y PUT /api/perfil para estudiante y administrador. Sin base de datos ni red.

process.env.JWT_SECRET ??= 'secreto-de-prueba'

const ESTUDIANTE = {
    _id: '64b7f0f2a1b2c3d4e5f61b01', rol: 'estudiante', versionSesion: 0,
    nombres: 'Ana', apellidos: 'Mora', cedula: '1712345675', correo: 'ana.mora@epn.edu.ec',
    telefono: '0991234567', facultad: 'Ingeniería de Sistemas'
}
const ADMIN = {
    _id: '64b7f0f2a1b2c3d4e5f61b02', rol: 'administrador', versionSesion: 0,
    nombres: 'Luis', apellidos: 'Paz', cedula: '1710034065', correo: 'luis.paz@epn.edu.ec',
    telefono: '0987654321', facultad: 'Escuela de Formación de Tecnólogos'
}
// campos sensibles que nunca deben salir en la respuesta
const SENSIBLES = {password: '$2b$10$hash', tokenRecuperacion: 'abc', tokenRecuperacionExpira: new Date(), tokenVerificacion: 'def'}
const token = (u) => `Bearer ${crearTokenJWT(u._id, u.rol)}`

// la sesion busca al usuario con findById().select(...)
const simularSesion = (u) => jest.spyOn(Usuario, 'findById').mockReturnValue(consulta(u))

afterEach(() => jest.restoreAllMocks())

describe('Visualizacion y edicion del perfil', () => {
    test.each([
        ['estudiante', ESTUDIANTE],
        ['administrador', ADMIN]
    ])('visualizacion exitosa del perfil del %s', async (rol, u) => {
        simularSesion({...u, ...SENSIBLES})
        const res = await request(app).get('/api/perfil').set('Authorization', token(u))
        expect(res.status).toBe(200)
        expect(res.body.usuario).toMatchObject({
            nombres: u.nombres, apellidos: u.apellidos, correo: u.correo,
            telefono: u.telefono, facultad: u.facultad, rol
        })
        for (const campo of Object.keys(SENSIBLES)) expect(res.body.usuario).not.toHaveProperty(campo)
        expect(res.body).not.toHaveProperty('token')
        expect(JSON.stringify(res.body)).not.toContain(SENSIBLES.password)
    })

    test('visualizacion sin token responde 401', async () => {
        const buscar = jest.spyOn(Usuario, 'findById')
        const res = await request(app).get('/api/perfil')
        expect(res.status).toBe(401)
        expect(res.body.msg).toBe('Acceso denegado: token no proporcionado')
        expect(buscar).not.toHaveBeenCalled()
    })

    test('edicion exitosa del telefono', async () => {
        const doc = documento({...ESTUDIANTE})
        jest.spyOn(Usuario, 'findById')
            .mockReturnValueOnce(consulta(ESTUDIANTE))
            .mockResolvedValueOnce(doc)
        const res = await request(app).put('/api/perfil').set('Authorization', token(ESTUDIANTE)).send({telefono: '0998887766'})
        expect(res.status).toBe(200)
        expect(res.body.msg).toBe('Perfil actualizado correctamente')
        expect(res.body.usuario.telefono).toBe('0998887766')
        expect(doc.telefono).toBe('0998887766')
        expect(res.body).not.toHaveProperty('token')
    })

    test('edicion sin campos responde 400', async () => {
        simularSesion(ESTUDIANTE)
        const res = await request(app).put('/api/perfil').set('Authorization', token(ESTUDIANTE)).send({})
        expect(res.status).toBe(400)
        expect(res.body.msg).toBe('Envia al menos un campo a modificar')
    })

    test('edicion con facultad invalida responde 400', async () => {
        simularSesion(ESTUDIANTE)
        const res = await request(app).put('/api/perfil').set('Authorization', token(ESTUDIANTE)).send({facultad: 'Medicina'})
        expect(res.status).toBe(400)
        expect(res.body.msg).toMatch(/^Selecciona una facultad valida/)
        // la validacion corta antes del controlador: solo se consulto la sesion
        expect(Usuario.findById).toHaveBeenCalledTimes(1)
    })
})
