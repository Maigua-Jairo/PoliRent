import { describe, expect, test } from 'vitest'
import {
  ESTADOS_ACTIVOS,
  fechaDevolucionISO,
  mensajeMaximoSolicitudes,
  mensajeSolicitudesActivas,
  normalizarOrtografiaTerminos,
  obtenerProgramacionEntrega,
  puedeCancelar,
  validarFechaDevolucion,
  validarFechaEntrega,
  validarHoraDevolucion,
  validarHoraEntrega,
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
  test('acepta entrega para hoy y hasta 30 días de anticipación', () => {
    expect(validarFechaEntrega('2026-11-25', '10:00', AHORA)).toBe('')
    expect(validarFechaEntrega('2026-12-25', '10:00', AHORA)).toBe('')
    expect(validarFechaEntrega('2026-12-26', '10:00', AHORA)).toMatch(/30 días de anticipación/)
  })

  test('rechaza fechas pasadas y horas fuera del horario permitido', () => {
    expect(validarFechaEntrega('2026-11-24', '10:00', AHORA)).toMatch(/no puede ser pasada/)
    expect(validarHoraEntrega('06:59', '2026-11-26', AHORA)).toMatch(/07:00.*18:00/)
    expect(validarHoraEntrega('18:01', '2026-11-26', AHORA)).toMatch(/07:00.*18:00/)
    expect(validarHoraDevolucion('18:01')).toMatch(/07:00.*18:00/)
  })

  test('acepta devolución posterior el mismo día y rechaza una hora igual o anterior', () => {
    expect(validarFechaDevolucion('2026-11-25', '2026-11-25', '10:00', '11:00', AHORA)).toBe('')
    expect(validarFechaDevolucion('2026-11-25', '2026-11-25', '11:00', '11:00', AHORA))
      .toMatch(/posterior a la hora de entrega/)
    expect(validarFechaDevolucion('2026-11-25', '2026-11-25', '11:00', '10:30', AHORA))
      .toMatch(/posterior a la hora de entrega/)
  })

  test('limita la devolución a 30 días calendario desde la entrega', () => {
    expect(validarFechaDevolucion('2026-12-31', '2026-12-01', '10:00', '18:00', AHORA)).toBe('')
    expect(validarFechaDevolucion('2027-01-01', '2026-12-01', '10:00', '18:00', AHORA))
      .toMatch(/30 días desde la fecha de entrega/)
  })

  test('usa la próxima apertura como entrega predeterminada fuera del horario', () => {
    const tarde = new Date('2026-11-25T19:00:00-05:00')

    expect(obtenerProgramacionEntrega('', '', tarde)).toEqual({ fecha: '2026-11-26', hora: '07:00' })
    expect(validarFechaEntrega('2026-11-25', '', tarde)).toMatch(/elige una fecha de entrega/)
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
