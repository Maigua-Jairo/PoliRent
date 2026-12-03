import { describe, expect, test } from 'vitest'
import { generarReportePDF } from './reportePDF.js'

const rango = { desde: '2026-10-01', hasta: '2026-10-31' }
const reportes = [
  {
    tipo: 'prestamos',
    datos: { prestamos: [{ estado: 'pendiente', recurso: 'Multímetro', motivoPrestamo: 'Práctica de laboratorio' }] },
  },
  {
    tipo: 'recursos',
    datos: { recursos: [{ recurso: 'Multímetro', categoria: 'tecnico', estado: 'disponible', vecesPrestado: 2 }] },
  },
  {
    tipo: 'penalizaciones',
    datos: { penalizaciones: [{ estudiante: 'Ana Pérez', tipo: 'atraso', monto: 5, estado: 'pendiente' }] },
  },
]

describe('generarReportePDF', () => {
  test.each(reportes)('genera un PDF válido para $tipo', async ({ tipo, datos }) => {
    const archivo = generarReportePDF(tipo, datos, rango)

    expect(archivo).toBeInstanceOf(Blob)
    expect(archivo.type).toBe('application/pdf')
    const firma = new TextDecoder().decode((await archivo.arrayBuffer()).slice(0, 4))
    expect(firma).toBe('%PDF')
  })

  test('genera una tabla informativa cuando no hay registros', async () => {
    const archivo = generarReportePDF('prestamos', { prestamos: [] }, rango)

    expect(archivo.type).toBe('application/pdf')
    const bytes = new Uint8Array(await archivo.arrayBuffer())
    expect(bytes.length).toBeGreaterThan(0)
  })

  test('rechaza tipos de reporte desconocidos', () => {
    expect(() => generarReportePDF('otro', {}, rango)).toThrow('El tipo de reporte no es válido.')
  })
})
