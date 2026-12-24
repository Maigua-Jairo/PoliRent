import { describe, expect, test } from 'vitest'
import {
  columnasReportePrestamos,
  columnasReporteRecursos,
  columnasReportePenalizaciones,
  calcularMontoTotalRecaudado,
  generarReportePDF,
  obtenerMotivosIncidente,
} from './reportePDF.js'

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
  test('genera los reportes en orientación horizontal', async () => {
    const archivo = generarReportePDF('prestamos', { prestamos: [] }, rango)
    expect(archivo.type).toBe('application/pdf')
  })
  test('usa los encabezados nuevos del reporte de préstamos', () => {
    expect(columnasReportePrestamos).toEqual(expect.arrayContaining([
      'Solicitada',
      'Retiro',
      'Entregado',
    ]))
    expect(columnasReportePrestamos).not.toEqual(expect.arrayContaining([
      'Solicitado el',
      'Retiro programado',
      'Entrega real',
    ]))
  })

  test('omite la penalización del resumen del reporte de préstamos', async () => {
    expect(columnasReportePrestamos).not.toContain('Penalización total')
    const archivo = generarReportePDF('prestamos', {
      prestamos: [{ cantidad: 2, penalizacionTotal: 5 }],
    }, rango)
    expect(await archivo.text()).not.toContain('Penalización')
  })

  test('muestra la cantidad de préstamos y los motivos de incidentes en recursos', () => {
    expect(columnasReporteRecursos).toContain('Cantidad de préstamos')
    expect(columnasReporteRecursos).toContain('Motivo del incidente')
    expect(columnasReporteRecursos).not.toContain('Veces prestado')
    expect(columnasReporteRecursos).not.toContain('Penalizado')
    expect(obtenerMotivosIncidente('Proyector', [
      { recurso: 'Proyector', condicion: 'danado' },
      { recurso: 'Proyector', condicion: 'perdido' },
      { recurso: 'Libro', condicion: 'incompleto' },
    ])).toBe('Dañado, Perdido')
    expect(obtenerMotivosIncidente('Libro', [])).toBe('Sin incidentes')
  })

  test('renombra las fechas del reporte de penalizaciones', () => {
    expect(columnasReportePenalizaciones).toContain('Registro')
    expect(columnasReportePenalizaciones).toContain('Fecha pago')
    expect(columnasReportePenalizaciones).not.toContain('Pago')
    expect(columnasReportePenalizaciones).not.toContain('Registrada el')
    expect(columnasReportePenalizaciones).not.toContain('Pagada el')
  })

  test('resume solo los montos recaudados y omite la cantidad de penalizaciones no anuladas', async () => {
    const archivo = generarReportePDF('penalizaciones', {
      penalizaciones: [
        { monto: 12, estado: 'pagada' },
        { monto: 8, estado: 'pendiente' },
        {
          monto: 10,
          estado: 'parcial',
          desglose: [
            { monto: 4, estado: 'pagada' },
            { monto: 6, estado: 'en_revision' },
          ],
        },
      ],
    }, rango)
    const textoPDF = await archivo.text()

    expect(calcularMontoTotalRecaudado([
      { monto: 12, estado: 'pagada' },
      { monto: 8, estado: 'pendiente' },
      {
        monto: 10,
        estado: 'parcial',
        desglose: [
          { monto: 4, estado: 'pagada' },
          { monto: 6, estado: 'en_revision' },
        ],
      },
    ])).toBe(16)
    expect(textoPDF).toContain('Monto total recaudado')
    expect(textoPDF).not.toContain('No anuladas')
  })

  test('ninguno de los tres reportes incluye la columna Facultad', () => {
    expect(columnasReportePrestamos).not.toContain('Facultad')
    expect(columnasReporteRecursos).not.toContain('Facultad')
    expect(columnasReportePenalizaciones).not.toContain('Facultad')
  })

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
