import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminSolicitudDetalle from './AdminSolicitudDetalle.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'

vi.mock('../../hooks/useDashboardAdmin.js', () => ({ default: vi.fn() }))

const prestamo = {
  _id: '64b0000000000000000000a2',
  estado: 'pendiente',
  usuario: { nombres: 'Ana', apellidos: 'Pérez', correo: 'ana@epn.edu.ec', cedula: '1720000000' },
  recurso: { _id: 'r1', nombre: 'Laptop', categoria: 'tecnico' },
  cantidad: 2,
  createdAt: '2026-09-10T09:00:00Z',
  fechaRetiroProgramada: '2026-09-12T14:00:00Z',
  fechaDevolucionProgramada: '2026-09-15T23:00:00Z',
  motivoPrestamo: 'Proyecto académico',
  docenteReferencia: { nombre: 'María López', correo: 'maria@epn.edu.ec' },
}

beforeEach(() => {
  vi.clearAllMocks()
  useDashboardAdmin.mockReturnValue({ cargando: false, error: '', prestamos: [prestamo] })
})

describe('Detalle administrativo de solicitud', () => {
  test('muestra la información del préstamo y permite volver a la tabla', () => {
    render(
      <MemoryRouter initialEntries={['/admin/solicitudes/64b0000000000000000000a2']}>
        <Routes>
          <Route path="/admin/solicitudes/:id" element={<AdminSolicitudDetalle />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Detalle de la solicitud' })).toBeInTheDocument()
    expect(screen.getByText('ana@epn.edu.ec')).toBeInTheDocument()
    expect(screen.getByText('Proyecto académico')).toBeInTheDocument()
    expect(screen.getByText('María López')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Solicitudes de préstamo' })).toHaveAttribute('href', '/admin/solicitudes')
  })

  test('informa si la solicitud no existe', () => {
    useDashboardAdmin.mockReturnValue({ cargando: false, error: '', prestamos: [] })
    render(
      <MemoryRouter initialEntries={['/admin/solicitudes/no-existe']}>
        <Routes>
          <Route path="/admin/solicitudes/:id" element={<AdminSolicitudDetalle />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByText('No encontramos esta solicitud de préstamo.')).toBeInTheDocument()
  })
})
