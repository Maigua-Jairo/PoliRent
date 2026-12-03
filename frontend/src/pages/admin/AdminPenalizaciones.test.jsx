import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AdminPenalizaciones from './AdminPenalizaciones.jsx'
import * as penalizacionService from '../../services/penalizacionService.js'

vi.mock('../../services/penalizacionService.js', () => ({
  listarPenalizaciones: vi.fn(),
  pagarPenalizacion: vi.fn(),
  anularPenalizacion: vi.fn(),
  rechazarComprobante: vi.fn(),
}))

beforeEach(() => {
  vi.clearAllMocks()
  penalizacionService.listarPenalizaciones.mockResolvedValue({
    total: 1,
    totalPendiente: 8,
    totalEnRevision: 0,
    penalizaciones: [
      {
        _id: 'penalizacion-1',
        tipo: 'perdida',
        monto: 8,
        descripcion: 'Pérdida de equipo',
        estado: 'pendiente',
        createdAt: '2026-11-01T10:00:00.000Z',
        updatedAt: '2026-11-01T10:00:00.000Z',
        usuario: { nombres: 'Luis', apellidos: 'Vega', correo: 'luis@epn.edu.ec' },
        recurso: { nombre: 'Cámara' },
      },
    ],
  })
})

describe('Gestión de penalizaciones del administrador', () => {
  test('muestra la tabla desde su propia pantalla y consulta el servicio', async () => {
    render(<MemoryRouter><AdminPenalizaciones /></MemoryRouter>)

    expect(screen.getByRole('heading', { level: 1, name: 'Gestión de penalizaciones' })).toBeInTheDocument()
    const tabla = within(await screen.findByRole('table', { name: 'Listado de penalizaciones registradas' }))
    expect(tabla.getByText('Luis Vega')).toBeInTheDocument()
    expect(tabla.getByText('Pérdida')).toBeInTheDocument()
    expect(tabla.getByRole('link', { name: 'Ver detalle de penalización de Luis Vega' }))
      .toHaveAttribute('href', '/admin/penalizaciones/penalizacion-1')
    expect(penalizacionService.listarPenalizaciones).toHaveBeenCalledWith(
      {},
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
  })

  test('muestra el error del servidor al no poder cargar penalizaciones', async () => {
    penalizacionService.listarPenalizaciones.mockRejectedValue({
      response: { data: { msg: 'No se pudieron cargar las penalizaciones.' } },
    })
    render(<MemoryRouter><AdminPenalizaciones /></MemoryRouter>)

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar las penalizaciones.')
  })

  test('consulta la cola de comprobantes en revisión usando el filtro del API', async () => {
    const user = userEvent.setup()
    penalizacionService.listarPenalizaciones
      .mockResolvedValueOnce({
        total: 1,
        totalPendiente: 8,
        totalEnRevision: 0,
        penalizaciones: [{
          _id: 'penalizacion-pendiente',
          estado: 'pendiente',
          monto: 8,
          createdAt: '2026-11-01T10:00:00.000Z',
          usuario: { nombres: 'Luis', apellidos: 'Vega' },
          recurso: { nombre: 'Cámara' },
        }],
      })
      .mockResolvedValueOnce({
        total: 1,
        totalPendiente: 0,
        totalEnRevision: 7.25,
        penalizaciones: [{
          _id: 'penalizacion-revision',
          tipo: 'danio',
          monto: 7.25,
          descripcion: 'Daño reportado',
          estado: 'en_revision',
          createdAt: '2026-11-02T10:00:00.000Z',
          usuario: { nombres: 'Ana', apellidos: 'Paz' },
          recurso: { nombre: 'Proyector' },
          comprobante: { url: 'https://ejemplo.test/comprobante.png', referencia: 'TRX-123' },
        }],
      })
    render(<MemoryRouter><AdminPenalizaciones /></MemoryRouter>)

    await user.selectOptions(await screen.findByRole('combobox', { name: 'Filtrar por estado' }), 'en_revision')

    expect(await screen.findByText('Ana Paz')).toBeInTheDocument()
    expect(penalizacionService.listarPenalizaciones).toHaveBeenLastCalledWith(
      { estado: 'en_revision' },
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
    expect(screen.getByText(/En revisión:/)).toHaveTextContent('$7,25')
  })
})
