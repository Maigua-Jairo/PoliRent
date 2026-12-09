import { describe, expect, test } from 'vitest'
import {
  ESTADOS_ACTIVOS,
  fechaDevolucionISO,
  mensajeMaximoSolicitudes,
  mensajeSolicitudesActivas,
  normalizarOrtografiaTerminos,
  normalizarFechaRetiro,
  obtenerProgramacionEntrega,
  puedeCancelar,
  validarFechaDevolucion,
  validarFechaEntrega,
} from './prestamos.js'

const AHORA = new Date('2026-11-25T10:00:00-05:00')

describe('presentación ortográfica de los términos', () => {
  test('normaliza las palabras sin tildes recibidas por el backend', () => {
    expect(normalizarOrtografiaTerminos(
      'Si el recurso se devuelve danado, pagaras el daño. Puedes tener como maximo 5 solicitudes.',
    )).toBe(
      'Si el recurso se devuelve dañado, pagarás el daño. Puedes tener como máximo 5 solicitudes.',
    )
  })
})

describe('validaciones de fecha y hora del préstamo', () => {
  test('no restringe temporalmente el rango de fechas ni el horario en el frontend', () => {
    expect(validarFechaEntrega('2026-11-24', '10:00', AHORA)).toBe('')
    expect(validarFechaEntrega('2026-12-26', '10:00', AHORA)).toBe('')
  })

  test('conserva la validación para que la devolución sea posterior el mismo día', () => {
    expect(validarFechaDevolucion('2026-11-25', '2026-11-25', '10:00', '11:00', AHORA)).toBe('')
    expect(validarFechaDevolucion('2026-11-25', '2026-11-25', '11:00', '11:00', AHORA))
      .toMatch(/posterior a la hora de entrega/)
    expect(validarFechaDevolucion('2026-11-25', '2026-11-25', '11:00', '10:30', AHORA))
      .toMatch(/posterior a la hora de entrega/)
  })

  test('no limita temporalmente la fecha de devolución por rango', () => {
    expect(validarFechaDevolucion('2027-01-01', '2026-12-01', '10:00', '18:42', AHORA)).toBe('')
  })

  test('usa la próxima apertura como entrega predeterminada fuera del horario', () => {
    const tarde = new Date('2026-11-25T19:00:00-05:00')

    expect(obtenerProgramacionEntrega('', '', tarde)).toEqual({ fecha: '2026-11-26', hora: '07:00' })
    expect(validarFechaEntrega('2026-11-25', '', tarde)).toBe('')
    expect(normalizarFechaRetiro('2026-11-25', '', tarde)).toBeUndefined()
    expect(normalizarFechaRetiro('2026-11-25', '17:00', tarde)).toBe('2026-11-25')
  })

  test('envía la devolución como fecha sin hora para usar el cierre predeterminado del backend', () => {
    expect(fechaDevolucionISO('2026-11-25')).toBe('2026-11-25')
  })
})

describe('reglas de solicitudes activas', () => {
  test('cuenta como activas las solicitudes pendientes, aprobadas y entregadas', () => {
    expect(ESTADOS_ACTIVOS).toEqual(['pendiente', 'aprobado', 'entregado'])
  })

  test('solo permite cancelar solicitudes pendientes', () => {
    expect(puedeCancelar({ estado: 'pendiente' })).toBe(true)
    expect(puedeCancelar({ estado: 'aprobado' })).toBe(false)
    expect(puedeCancelar({ estado: 'entregado' })).toBe(false)
  })

  test('construye avisos usando el límite configurado', () => {
    expect(mensajeSolicitudesActivas(3, 5)).toBe('Tienes 3 de 5 solicitudes activas; puedes pedir 2 recursos más.')
    expect(mensajeSolicitudesActivas(4, 5)).toBe('Tienes 4 de 5 solicitudes activas; puedes pedir 1 recurso más.')
    expect(mensajeMaximoSolicitudes(5)).toMatch(/máximo de 5 solicitudes activas; cancela una solicitud pendiente, espera una respuesta o devuelve un recurso/)
  })
})
