import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminEntregaDetalle from './AdminEntregaDetalle.jsx'

vi.mock('../../hooks/useDashboardAdmin.js', () => ({
  default: vi.fn(),
}))

import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'

const prestamo = {
  _id: 'p-devuelto',
  estado: 'devuelto',
  usuario: {
    nombres: 'Ana',
    apellidos: 'Pérez',
    correo: 'ana@epn.edu.ec',
    cedula: '1234567890',
  },
  recurso: {
    _id: 'r-multimetro',
    nombre: 'Multímetro',
    categoria: 'tecnico',
  },
  fechaEntregaReal: '2026-10-12T10:00:00.000Z',
  fechaDevolucionReal: '2026-10-20T14:30:00.000Z',
  fechaDevolucionProgramada: '2026-10-20T18:00:00.000Z',
  entrega: {
    entregadoPor: 'María López',
    condicion: 'bueno',
    observaciones: 'Entregado completo',
    evidencia: { url: 'https://example.com/entrega.jpg' },
  },
  devolucion: {
    recibidoPor: 'Carlos Mora',
    condicion: 'danado',
    observaciones: 'Pantalla rayada',
    evidencia: { url: 'https://example.com/devolucion.jpg' },
  },
}

beforeEach(() => {
  vi.clearAllMocks()
  useDashboardAdmin.mockReturnValue({
    cargando: false,
    error: '',
    prestamos: [prestamo],
  })
})

const renderDetalle = (tipoMovimiento = 'devolucion') => render(
  <MemoryRouter
    initialEntries={[{
      pathname: '/admin/entrega/p-devuelto',
      state: { prestamo, tipoMovimiento },
    }]}
  >
    <Routes>
      <Route path="/admin/entrega/:id" element={<AdminEntregaDetalle />} />
    </Routes>
  </MemoryRouter>,
)

describe('Detalle administrativo de entrega y devolución', () => {
  test('muestra el detalle completo y la foto de una devolución devuelta', async () => {
    renderDetalle()

    expect(await screen.findByRole('heading', { name: 'Detalle de devolución' })).toBeInTheDocument()
    expect(screen.getAllByText('Devuelto').length).toBeGreaterThan(0)
    expect(screen.getByText('Carlos Mora')).toBeInTheDocument()
    expect(screen.getByText('Dañado')).toBeInTheDocument()
    expect(screen.getByText('Pantalla rayada')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Foto de evidencia de la devolución' }))
      .toHaveAttribute('src', 'https://example.com/devolucion.jpg')
  })

  test('muestra el detalle completo y la foto de una entrega registrada', async () => {
    renderDetalle('entrega')

    expect(await screen.findByRole('heading', { name: 'Detalle de entrega' })).toBeInTheDocument()
    expect(screen.getAllByText('Entregado').length).toBeGreaterThan(0)
    expect(screen.getByText('María López')).toBeInTheDocument()
    expect(screen.getByText('Entregado completo')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Foto de evidencia de la entrega' }))
      .toHaveAttribute('src', 'https://example.com/entrega.jpg')
  })
})
