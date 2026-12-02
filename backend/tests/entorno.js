import {jest} from '@jest/globals'
import Prestamo from '../src/models/Prestamo.js'

// Configuracion comun de las pruebas (setupFilesAfterEnv en jest.config.js). Sin base de datos.

// Como VALIDAR_HORARIO, la regla de fines de semana se apaga por defecto: los tests no dependen del dia real
// en que se ejecutan. Las pruebas de fines de semana la activan e inyectan la fecha.
process.env.VALIDAR_FINES_DE_SEMANA = 'false'
// los correos solo se intentan en las pruebas que lo piden (NOTIFICAR_POR_CORREO=true y SMTP simulado)
process.env.NOTIFICAR_POR_CORREO = 'false'

beforeEach(() => {
    // unidades comprometidas ahora (cantidadDisponible de GET /api/recursos): ninguna, salvo que el test la simule
    jest.spyOn(Prestamo, 'aggregate').mockResolvedValue([])
})

afterEach(() => {
    process.env.VALIDAR_FINES_DE_SEMANA = 'false'
    process.env.NOTIFICAR_POR_CORREO = 'false'
})
