import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AdminMetricas from './AdminMetricas.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import {
  consultarReportePenalizaciones,
  consultarReportePrestamos,
  consultarReporteRecursos,
} from '../../services/reporteService.js'
import { descargarArchivo } from '../../utils/reporte.js'

vi.mock('../../hooks/useDashboardAdmin.js', () => ({ default: vi.fn() }))
vi.mock('../../services/reporteService.js', () => ({
  consultarReportePenalizaciones: vi.fn(),
  consultarReportePrestamos: vi.fn(),
  consultarReporteRecursos: vi.fn(),
}))
vi.mock('../../utils/reporte.js', () => ({ descargarArchivo: vi.fn() }))

const prestamos = [
  { estado: 'entregado', solicitadoEl: fechaSolicitud(2), correo: 'ana@epn.edu.ec' },
  { estado: 'pendiente', solicitadoEl: fechaSolicitud(5), correo: 'luis@epn.edu.ec' },
  { estado: 'cancelado', solicitadoEl: fechaSolicitud(1), correo: 'ana@epn.edu.ec' },
]
const recursos = [
  { recurso: 'Multímetro', categoria: 'tecnico', vecesPrestado: 2 },
  { recurso: 'Libro', categoria: 'academico', vecesPrestado: 1 },
]

const formatDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function fechaSolicitud(diasAntes) {
  const fecha = new Date()
  fecha.setDate(fecha.getDate() - diasAntes)
  fecha.setHours(12, 0, 0, 0)
  return fecha.toISOString()
}

beforeEach(() => {
  vi.clearAllMocks()
  useDashboardAdmin.mockReturnValue({
    cargando: false,
    error: '',
    errorMetricas: '',
    metricas: {
      recursos: { total: 4 },
      penalizaciones: {
        pendientes: { cantidad: 2, monto: 35.5 },
        enRevision: { cantidad: 1, monto: 8 },
        parciales: { cantidad: 1 },
        pagadas: { cantidad: 1, monto: 10 },
        anuladas: { cantidad: 1 },
        montoPorTipo: { atraso: 5.5, danio: 30, perdida: 10 },
        recaudado: {
          total: 47.5,
          porRecurso: [
            { recurso: 'rec-1', nombre: 'Osciloscopio', cantidad: 2, monto: 35, porcentaje: 73.7 },
            { recurso: 'rec-2', nombre: 'Libro de cálculo', cantidad: 1, monto: 12.5, porcentaje: 26.3 },
          ],
          porTipo: [
            { tipo: 'danio', cantidad: 2, monto: 35, porcentaje: 73.7 },
            { tipo: 'atraso', cantidad: 1, monto: 12.5, porcentaje: 26.3 },
          ],
        },
      },
      recursosParaReponer: [{
        recurso: { _id: 'rec-1', nombre: 'Osciloscopio en mantenimiento', estado: 'mantenimiento' },
        vecesPrestado: 4,
        ocupacion30Dias: 65,
        incidentes: 2,
        razones: ['en_mantenimiento', 'danos_frecuentes'],
      }],
    },
  })
  consultarReportePrestamos.mockResolvedValue({ prestamos })
  consultarReporteRecursos.mockResolvedValue({ recursos })
  consultarReportePenalizaciones.mockResolvedValue({ penalizaciones: [], total: 3, totalMonto: 17.5 })
})

describe('Métricas y reportes', () => {
  test('muestra en Resumen los indicadores, penalizaciones y recursos por reponer', async () => {
    render(<AdminMetricas />)

    const hoy = new Date()
    const desde = new Date(hoy)
    desde.setDate(desde.getDate() - 29)
    await waitFor(() => {
      expect(consultarReportePrestamos).toHaveBeenCalledWith({ desde: formatDate(desde), hasta: formatDate(hoy) })
      expect(consultarReporteRecursos).toHaveBeenCalledWith({ desde: formatDate(desde), hasta: formatDate(hoy) })
    })
    const resumen = within(await screen.findByRole('tabpanel', { name: 'Resumen' }))
    expect(resumen.getByText('Total de Recursos').nextElementSibling).toHaveTextContent('4')
    expect(resumen.getByText('Solicitudes Totales').nextElementSibling).toHaveTextContent('3')
    expect(resumen.getByText('Solicitudes Aprobadas').nextElementSibling).toHaveTextContent('1')
    expect(resumen.getByText('Usuarios Activos').nextElementSibling).toHaveTextContent('2')
    expect(resumen.getByText('Pendientes').nextElementSibling).toHaveTextContent('2')
    expect(resumen.getByText('Parciales').nextElementSibling).toHaveTextContent('1')
    expect(resumen.getByText('Daños frecuentes')).toBeInTheDocument()
    expect(resumen.getByText('65 % de ocupación')).toBeInTheDocument()
    expect(resumen.queryByRole('region', { name: 'Recaudación de penalizaciones' })).not.toBeInTheDocument()
    expect(resumen.queryByText('Tendencia de Préstamos')).not.toBeInTheDocument()
  })

  test('separa recaudación y tendencias en sus propias pestañas', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)
    await screen.findByRole('tabpanel', { name: 'Resumen' })

    await user.click(screen.getByRole('tab', { name: 'Recaudación por penalizaciones' }))
    const recaudacion = within(screen.getByRole('tabpanel', { name: 'Recaudación por penalizaciones' }))
    expect(recaudacion.getByText('Total recaudado').parentElement).toHaveTextContent('$47,50')
    expect(recaudacion.getByText('Osciloscopio')).toBeInTheDocument()
    expect(recaudacion.getByText('Libro de cálculo')).toBeInTheDocument()
    expect(recaudacion.getByText('Daño o incompleto')).toBeInTheDocument()
    expect(recaudacion.getAllByText('73,7 %')).toHaveLength(2)
    expect(recaudacion.getAllByText('2 penalizaciones')).toHaveLength(2)

    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    const analisis = within(screen.getByRole('tabpanel', { name: 'Tendencias y reportes' }))
    expect(analisis.getByText('Tendencia de Préstamos')).toBeInTheDocument()
    expect(analisis.getByText('Distribución por Categoría')).toBeInTheDocument()
    expect(analisis.getByText('Recursos Más Solicitados')).toBeInTheDocument()
    expect(analisis.getByText('2 préstamos')).toBeInTheDocument()
    expect(analisis.getByText('Reporte Rápido')).toBeInTheDocument()
    expect(analisis.getByText('Multímetro')).toBeInTheDocument()
    expect(analisis.getByText('Libro')).toBeInTheDocument()
    expect(analisis.getByText('Técnico')).toBeInTheDocument()
    expect(analisis.getByText('Académico')).toBeInTheDocument()
    expect(analisis.getByRole('img', { name: 'Solicitudes por día dentro del período seleccionado' })
      .querySelector('polyline').getAttribute('points')).toContain(',40')

    const rejillaTendencia = analisis.getByText('Tendencia de Préstamos').closest('section').parentElement
    const rejillaRecursos = analisis.getByText('Recursos Más Solicitados').closest('section').parentElement
    expect(rejillaTendencia.className).toBe(rejillaRecursos.className)

    await user.click(analisis.getByRole('button', { name: /Reporte de penalizaciones/ }))
    expect(await analisis.findByText(/3 registros/)).toBeInTheDocument()
    expect(analisis.getByRole('button', { name: 'Generar Reporte PDF' })).toBeEnabled()
  })

  test('mantiene visibles los reportes disponibles cuando falla una consulta', async () => {
    const user = userEvent.setup()
    consultarReportePenalizaciones.mockRejectedValue({
      response: { data: { msg: 'No se pudo consultar penalizaciones' } },
    })
    render(<AdminMetricas />)

    const resumen = within(await screen.findByRole('tabpanel', { name: 'Resumen' }))
    expect(resumen.getByText('Solicitudes Totales').nextElementSibling).toHaveTextContent('3')
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo consultar penalizaciones')

    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    const analisis = within(screen.getByRole('tabpanel', { name: 'Tendencias y reportes' }))
    expect(analisis.getByRole('img', { name: 'Solicitudes por día dentro del período seleccionado' })).toBeInTheDocument()
    expect(analisis.getByRole('img', { name: 'Solicitudes por día dentro del período seleccionado' }).querySelector('polyline').getAttribute('points')).toContain(',40')
    expect(analisis.getByText('Multímetro')).toBeInTheDocument()
    expect(analisis.getByRole('button', { name: 'Generar Reporte PDF' })).toBeEnabled()

    await user.click(analisis.getByRole('button', { name: /Reporte de penalizaciones/ }))
    expect(analisis.getByRole('button', { name: 'Generar Reporte PDF' })).toBeDisabled()
  })

  test('genera el PDF de préstamos con el rango visible', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)
    await screen.findByRole('tabpanel', { name: 'Resumen' })
    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    await user.click(screen.getByRole('button', { name: 'Generar Reporte PDF' }))

    await waitFor(() => {
      expect(descargarArchivo).toHaveBeenCalledWith(
        expect.any(Blob),
        expect.stringMatching(/^reporte-polirent-prestamos-\d{4}-\d{2}-\d{2}\.pdf$/),
        'application/pdf',
      )
    })
  })

  test('al cambiar el período vuelve a consultar y genera el PDF seleccionado', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)

    await screen.findByRole('tabpanel', { name: 'Resumen' })
    await user.selectOptions(screen.getByRole('combobox', { name: 'Período de métricas' }), '90')
    const hoy = new Date()
    const desde = new Date(hoy)
    desde.setDate(desde.getDate() - 89)
    await waitFor(() => {
      expect(consultarReportePrestamos).toHaveBeenLastCalledWith({ desde: formatDate(desde), hasta: formatDate(hoy) })
    })

    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    await user.click(screen.getByRole('button', { name: /Reporte de recursos/ }))
    await user.click(screen.getByRole('button', { name: 'Generar Reporte PDF' }))

    await waitFor(() => {
      expect(consultarReporteRecursos).toHaveBeenLastCalledWith({ desde: formatDate(desde), hasta: formatDate(hoy) })
    })
    const [archivo, nombre, tipo] = descargarArchivo.mock.calls.at(-1)
    expect(archivo).toBeInstanceOf(Blob)
    expect(nombre).toMatch(/^reporte-polirent-recursos-\d{4}-\d{2}-\d{2}\.pdf$/)
    expect(tipo).toBe('application/pdf')
  })

  test('permite aplicar un rango personalizado y bloquea fechas invertidas', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)
    await screen.findByRole('tabpanel', { name: 'Resumen' })

    await user.selectOptions(screen.getByRole('combobox', { name: 'Período de métricas' }), 'personalizado')
    const fechaDesde = screen.getByLabelText('Fecha desde')
    const fechaHasta = screen.getByLabelText('Fecha hasta')
    const hoy = new Date()
    const desde = new Date(hoy)
    const hasta = new Date(hoy)
    desde.setDate(desde.getDate() - 5)
    hasta.setDate(hasta.getDate() - 2)

    await user.clear(fechaDesde)
    await user.type(fechaDesde, formatDate(desde))
    await user.clear(fechaHasta)
    await user.type(fechaHasta, formatDate(hasta))

    await waitFor(() => {
      expect(consultarReportePrestamos).toHaveBeenLastCalledWith({
        desde: formatDate(desde),
        hasta: formatDate(hasta),
      })
    })
    const llamadasValidas = consultarReportePrestamos.mock.calls.length

    const fechaPosteriorAlFin = new Date(hasta)
    fechaPosteriorAlFin.setDate(fechaPosteriorAlFin.getDate() + 1)
    await user.clear(fechaDesde)
    await user.type(fechaDesde, formatDate(fechaPosteriorAlFin))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'La fecha inicial no puede ser posterior a la fecha final.',
    )
    expect(consultarReportePrestamos).toHaveBeenCalledTimes(llamadasValidas)
  })

  test('genera el PDF de penalizaciones con el período seleccionado', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)

    await screen.findByRole('tabpanel', { name: 'Resumen' })
    const hoy = new Date()
    const desde = new Date(hoy)
    desde.setDate(desde.getDate() - 29)
    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    await user.click(screen.getByRole('button', { name: /Reporte de penalizaciones/ }))
    expect(screen.getByText(/3 registros/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Generar Reporte PDF' }))

    await waitFor(() => {
      expect(consultarReportePenalizaciones).toHaveBeenLastCalledWith({
        desde: formatDate(desde),
        hasta: formatDate(hoy),
      })
    })
    const [archivo, nombre, tipo] = descargarArchivo.mock.calls.at(-1)
    expect(archivo).toBeInstanceOf(Blob)
    expect(nombre).toMatch(/^reporte-polirent-penalizaciones-\d{4}-\d{2}-\d{2}\.pdf$/)
    expect(tipo).toBe('application/pdf')
  })
})
