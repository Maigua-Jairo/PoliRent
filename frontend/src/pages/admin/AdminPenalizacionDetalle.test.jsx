import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminPenalizacionDetalle from './AdminPenalizacionDetalle.jsx'
import { listarPenalizaciones } from '../../services/penalizacionService.js'
import { obtenerRecurso } from '../../services/recursoService.js'

vi.mock('../../services/penalizacionService.js', () => ({
  listarPenalizaciones: vi.fn(),
}))
vi.mock('../../services/recursoService.js', () => ({
  obtenerRecurso: vi.fn(),
}))

const penalizacion = {
  _id: 'pen-1',
  tipo: 'atraso',
  monto: 12.5,
  diasAtraso: 3,
  descripcion: 'Devolución tardía del equipo',
  estado: 'anulada',
  fechaRegistro: '2026-10-10T12:00:00.000Z',
  fechaPago: null,
  fechaRevision: '2026-10-11T13:00:00.000Z',
  motivoRechazoComprobante: 'La imagen no es legible',
  motivoAnulacion: 'Se comprobó la devolución a tiempo',
  createdAt: '2026-10-10T12:00:00.000Z',
  updatedAt: '2026-10-11T13:00:00.000Z',
  usuario: { nombres: 'Ana', apellidos: 'Pérez', correo: 'ana@epn.edu.ec', cedula: '1712345675' },
  recurso: { _id: 'rec-1', nombre: 'Cámara', categoria: 'tecnico', precio: 100 },
  comprobante: {
    url: 'https://imagenes.example/comprobante.webp',
    referencia: 'TRX-123',
    metodoPago: 'transferencia',
    observaciones: 'Transferencia realizada',
    subidoEn: '2026-10-10T11:00:00.000Z',
  },
  prestamo: {
    _id: 'prestamo-1',
    estado: 'devuelto',
    fechaDevolucionProgramada: '2026-10-10T10:00:00.000Z',
    fechaDevolucionReal: '2026-10-10T12:00:00.000Z',
    docenteReferencia: { nombre: 'María Docente', correo: 'maria@epn.edu.ec', telefono: '0991234567' },
  },
}

const recurso = {
  ...penalizacion.recurso,
  descripcion: 'Cámara para trabajos audiovisuales',
  estado: 'mantenimiento',
  etiquetas: ['fotografía', 'video'],
  imagen: 'https://imagenes.example/camara.webp',
}

const renderDetalle = (entry) =>
  render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/admin/penalizaciones/:id" element={<AdminPenalizacionDetalle />} />
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  listarPenalizaciones.mockResolvedValue({ penalizaciones: [penalizacion] })
  obtenerRecurso.mockResolvedValue(recurso)
})

describe('Detalle de penalización del administrador', () => {
  test('muestra los campos de la penalización y el detalle con foto del recurso', async () => {
    const user = userEvent.setup()
    renderDetalle({
      pathname: '/admin/penalizaciones/pen-1',
      state: { penalizacion },
    })

    expect(await screen.findByRole('heading', { name: 'Detalle de penalización' })).toBeInTheDocument()
    const pestanas = screen.getByRole('tablist', { name: 'Secciones de la penalización' })
    expect(within(pestanas).getAllByRole('tab')).toHaveLength(4)
    expect(within(pestanas).getAllByRole('tab').map((pestana) => pestana.textContent))
      .toEqual(['Detalle', 'Recurso', 'Comprobante', 'Préstamo'])
    expect(screen.getByText('pen-1')).toBeInTheDocument()
    expect(screen.getByText('Ana Pérez')).toBeInTheDocument()
    expect(screen.getByText('ana@epn.edu.ec')).toBeInTheDocument()
    expect(screen.getByText('Cédula')).toBeInTheDocument()
    expect(screen.getByText('Atraso')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('Devolución tardía del equipo')).toBeInTheDocument()
    expect(screen.getByText('No registrada')).toBeInTheDocument()
    expect(screen.getByText('Se comprobó la devolución a tiempo')).toBeInTheDocument()
    expect(screen.getByText('La imagen no es legible')).toBeInTheDocument()
    expect(screen.getByText('Última revisión')).toBeInTheDocument()

    await user.click(within(pestanas).getByRole('tab', { name: 'Recurso' }))
    const imagenRecurso = await screen.findByRole('img', { name: 'Cámara' })
    expect(imagenRecurso).toHaveAttribute('src', recurso.imagen)
    expect(imagenRecurso).toHaveClass('h-48', 'w-full', 'object-cover')
    expect(screen.getByText('Cámara para trabajos audiovisuales')).toBeInTheDocument()
    expect(screen.getByText('Mantenimiento')).toBeInTheDocument()

    await user.click(within(pestanas).getByRole('tab', { name: 'Comprobante' }))
    expect(screen.getByRole('heading', { name: 'Comprobante de pago' })).toBeInTheDocument()
    const imagenComprobante = screen.getByRole('img', { name: 'Comprobante de pago de Ana Pérez' })
    expect(imagenComprobante).toHaveAttribute('src', penalizacion.comprobante.url)
    expect(imagenComprobante).toHaveClass('h-48', 'w-full', 'object-cover')
    expect(screen.getByText('TRX-123')).toBeInTheDocument()
    expect(screen.getByText('Transferencia')).toBeInTheDocument()
    expect(screen.getByText('Transferencia realizada')).toBeInTheDocument()

    await user.click(within(pestanas).getByRole('tab', { name: 'Préstamo' }))
    expect(screen.getByRole('heading', { name: 'Préstamo asociado' })).toBeInTheDocument()
    expect(screen.getByText('prestamo-1')).toBeInTheDocument()
    expect(screen.getByText('María Docente')).toBeInTheDocument()
    expect(obtenerRecurso).toHaveBeenCalledWith('rec-1', { signal: expect.any(AbortSignal) })
    expect(listarPenalizaciones).not.toHaveBeenCalled()
  })

  test('carga la penalización desde el servicio al abrir un enlace directo', async () => {
    const user = userEvent.setup()
    renderDetalle({ pathname: '/admin/penalizaciones/pen-1' })

    expect(await screen.findByText('Ana Pérez')).toBeInTheDocument()
    expect(listarPenalizaciones).toHaveBeenCalledWith({}, { signal: expect.any(AbortSignal) })
    await user.click(screen.getByRole('tab', { name: 'Recurso' }))
    expect(await screen.findByRole('img', { name: 'Cámara' })).toBeInTheDocument()
  })

  test('no muestra el desglose por concepto para una penalización compuesta', async () => {
    const compuesta = {
      ...penalizacion,
      tipo: 'compuesta',
      estado: 'parcial',
      componentes: [
        { tipo: 'danio', monto: 5, estado: 'pagada', descripcion: 'Daño reportado' },
        { tipo: 'atraso', monto: 7.5, estado: 'pendiente', descripcion: 'Atraso registrado' },
      ],
    }

    renderDetalle({
      pathname: '/admin/penalizaciones/pen-1',
      state: { penalizacion: compuesta },
    })

    expect(await screen.findByText('Ana Pérez')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Desglose por concepto' })).not.toBeInTheDocument()
    expect(screen.queryByText('Daño reportado')).not.toBeInTheDocument()
    expect(screen.queryByText('Atraso registrado')).not.toBeInTheDocument()
  })
})
