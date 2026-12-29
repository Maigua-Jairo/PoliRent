import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import PenalizacionesAdmin from './PenalizacionesAdmin.jsx'
import * as penalizacionService from '../../services/penalizacionService.js'

vi.mock('../../services/penalizacionService.js', () => ({
  listarPenalizaciones: vi.fn(),
  pagarPenalizacion: vi.fn(),
  rechazarComprobante: vi.fn(),
}))

const PENALIZACIONES = [
  {
    _id: 'p1',
    tipo: 'atraso',
    monto: 4.5,
    dias: 2,
    descripcion: 'Atraso de 2 días',
    estado: 'pendiente',
    createdAt: '2026-09-12T10:24:00.000Z',
    usuario: { nombres: 'Carlos', apellidos: 'Méndez', correo: 'carlos@epn.edu.ec', cedula: '1723456789' },
    recurso: { nombre: 'Multímetro digital', categoria: 'tecnico', precio: 45 },
    prestamo: { _id: '64b0000000000000000000a1' },
  },
  {
    _id: 'p2',
    tipo: 'danio',
    monto: 9,
    descripcion: 'Daño reportado',
    estado: 'pagada',
    createdAt: '2026-09-10T09:00:00.000Z',
    fechaPago: '2026-09-11T09:00:00.000Z',
    usuario: { nombres: 'María', apellidos: 'López', correo: 'maria@epn.edu.ec', cedula: '1712345678' },
    recurso: { nombre: 'Libro de cálculo', categoria: 'academico', precio: 20 },
    prestamo: { _id: '64b0000000000000000000a2' },
  },
]
const PENALIZACION_EN_REVISION = {
  _id: 'p3',
  tipo: 'danio',
  monto: 7.25,
  descripcion: 'Daño reportado',
  estado: 'en_revision',
  createdAt: '2026-09-13T10:24:00.000Z',
  usuario: { nombres: 'Ana', apellidos: 'Paz', correo: 'ana@epn.edu.ec' },
  recurso: { nombre: 'Proyector' },
  comprobante: {
    url: 'https://ejemplo.test/comprobante.png',
    subidoEn: '2026-09-14T10:24:00.000Z',
    referencia: 'TRX-123',
    observaciones: 'Transferencia de reposición',
  },
}
const PENALIZACION_PARCIAL = {
  _id: 'p4',
  tipo: 'compuesta',
  monto: 10,
  montoPendiente: 4,
  estado: 'parcial',
  createdAt: '2026-09-15T10:24:00.000Z',
  usuario: { nombres: 'Elena', apellidos: 'Paz', correo: 'elena@epn.edu.ec' },
  recurso: { nombre: 'Proyector' },
  componentes: [
    { tipo: 'danio', monto: 6, estado: 'pagada' },
    { tipo: 'atraso', monto: 4, estado: 'en_revision' },
  ],
}

const renderSeccion = (props = {}) =>
  render(
    <MemoryRouter>
      <PenalizacionesAdmin
        total={PENALIZACIONES.length}
        totalPendiente={4.5}
        totalEnRevision={0}
        cargando={false}
        error=""
        penalizaciones={PENALIZACIONES}
        onActualizar={vi.fn()}
        {...props}
      />
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  penalizacionService.pagarPenalizacion.mockResolvedValue({ msg: 'Pago registrado correctamente' })
  penalizacionService.rechazarComprobante.mockResolvedValue({ msg: 'Comprobante rechazado correctamente' })
})

describe('Penalizaciones del administrador', () => {
  test('mantiene acciones disponibles para componentes de grupos parciales y confirma el saldo abierto', async () => {
    const user = userEvent.setup()
    renderSeccion({ total: 1, totalPendiente: 0, totalEnRevision: 4, penalizaciones: [PENALIZACION_PARCIAL] })

    const tabla = within(screen.getByRole('table', { name: 'Listado de penalizaciones registradas' }))
    expect(tabla.getByText('Daño + Atraso')).toBeInTheDocument()
    expect(tabla.getByText('Parcial')).toBeInTheDocument()
    const botonRegistrar = screen.getByRole('button', { name: 'Registrar pago de Elena Paz por Proyector' })
    expect(botonRegistrar).toHaveTextContent(/^Registrar$/)
    await user.click(botonRegistrar)
    const dialogoPago = within(screen.getByRole('alertdialog'))
    expect(dialogoPago.getByText(/\$.*4,00/)).toBeInTheDocument()
    await user.click(dialogoPago.getByRole('button', { name: 'Volver' }))

    const botonRechazar = screen.getByRole('button', { name: 'Rechazar comprobante de Elena Paz por Proyector' })
    expect(botonRechazar).toHaveTextContent(/^Rechazar$/)
    await user.click(botonRechazar)
    expect(screen.getByRole('alertdialog')).toHaveTextContent('El estudiante podrá enviar uno nuevo.')
  })

  test('muestra solo las columnas solicitadas y permite abrir el detalle de cada registro', () => {
    renderSeccion()

    const seccion = within(screen.getByRole('region', { name: 'Penalizaciones' }))
    const tabla = within(screen.getByRole('table', { name: 'Listado de penalizaciones registradas' }))
    expect(seccion.getByText('2 registros')).toBeInTheDocument()
    expect(tabla.getAllByRole('columnheader').map((header) => header.textContent)).toEqual([
      'ID', 'Estudiante', 'Tipo', 'Monto', 'Precio del recurso', 'Estado', 'Acciones',
    ])
    expect(tabla.getByText('Carlos Méndez')).toBeInTheDocument()
    expect(tabla.getByText('Atraso')).toBeInTheDocument()
    expect(tabla.getByText('$4,50')).toBeInTheDocument()
    expect(tabla.getByText('$45,00')).toBeInTheDocument()
    expect(tabla.getByText('Pendiente')).toBeInTheDocument()
    expect(tabla.queryByText('carlos@epn.edu.ec')).not.toBeInTheDocument()
    expect(tabla.queryByText('Multímetro digital')).not.toBeInTheDocument()
    const filas = tabla.getAllByRole('row')
    expect(within(filas[1]).getAllByRole('cell')[0]).toHaveTextContent('1')
    expect(within(filas[1]).getByRole('link', { name: 'Ver detalle de penalización de Carlos Méndez' }))
      .toHaveAttribute('href', '/admin/penalizaciones/p1')
    expect(within(filas[1]).getByRole('button', { name: 'Registrar pago de Carlos Méndez por Multímetro digital' })).toBeInTheDocument()
    expect(within(filas[2]).getAllByRole('cell')[0]).toHaveTextContent('2')
    expect(within(filas[2]).getByRole('link', { name: 'Ver detalle de penalización de María López' }))
      .toHaveAttribute('href', '/admin/penalizaciones/p2')
  })

  test('filtra por estudiante, estado y rango de fechas', async () => {
    const user = userEvent.setup()
    renderSeccion()
    const tabla = screen.getByRole('table', { name: 'Listado de penalizaciones registradas' })

    await user.type(screen.getByRole('searchbox', { name: 'Buscar por estudiante' }), 'mendez')
    expect(within(tabla).getByText('Carlos Méndez')).toBeInTheDocument()
    expect(within(tabla).queryByText('María López')).not.toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox', { name: 'Buscar por estudiante' }))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'pagada')
    expect(within(tabla).getByText('María López')).toBeInTheDocument()
    expect(within(tabla).queryByText('Carlos Méndez')).not.toBeInTheDocument()

    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), '')
    await user.type(screen.getByLabelText('Fecha desde'), '2026-09-11')
    expect(within(tabla).getByText('Carlos Méndez')).toBeInTheDocument()
    expect(within(tabla).queryByText('María López')).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText('Fecha desde'))
    await user.type(screen.getByLabelText('Fecha hasta'), '2026-09-11')
    expect(within(tabla).getByText('María López')).toBeInTheDocument()
    expect(within(tabla).queryByText('Carlos Méndez')).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText('Fecha hasta'))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por tipo de recurso' }), 'academico')
    expect(within(tabla).getByText('María López')).toBeInTheDocument()
    expect(within(tabla).queryByText('Carlos Méndez')).not.toBeInTheDocument()
    const filasFiltradas = within(tabla).getAllByRole('row')
    expect(within(filasFiltradas[1]).getAllByRole('cell')[0]).toHaveTextContent('1')
  })

  test('solicita confirmación antes de registrar un pago y actualiza la lista', async () => {
    const user = userEvent.setup()
    const onActualizar = vi.fn()
    renderSeccion({ onActualizar })

    await user.click(screen.getByRole('button', { name: 'Registrar pago de Carlos Méndez por Multímetro digital' }))
    const elementoDialogo = screen.getByRole('alertdialog')
    expect(elementoDialogo.parentElement).toHaveClass('lg:left-64')
    const dialogo = within(elementoDialogo)
    expect(dialogo.getByText(/¿Confirmas el pago de/)).toBeInTheDocument()
    await user.click(dialogo.getByRole('button', { name: 'Sí, registrar pago' }))

    expect(penalizacionService.pagarPenalizacion).toHaveBeenCalledWith('p1')
    expect(await screen.findByText('Pago registrado correctamente')).toBeInTheDocument()
    expect(onActualizar).toHaveBeenCalledOnce()
  })

  test('filtra la cola en revisión y muestra el comprobante y sus datos', async () => {
    const user = userEvent.setup()
    renderSeccion({
      total: 3,
      totalEnRevision: 7.25,
      penalizaciones: [...PENALIZACIONES, PENALIZACION_EN_REVISION],
    })
    const tabla = screen.getByRole('table', { name: 'Listado de penalizaciones registradas' })

    expect(screen.getByText(/En revisión:/)).toHaveTextContent('$7,25')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'en_revision')

    const fila = within(tabla).getAllByRole('row')[1]
    expect(within(fila).getByText('Ana Paz')).toBeInTheDocument()
    expect(within(fila).getByText('En revisión')).toBeInTheDocument()
    expect(within(fila).getByRole('link', { name: 'Ver detalle de penalización de Ana Paz' }))
      .toHaveAttribute('href', '/admin/penalizaciones/p3')
  })

  test('permite registrar el pago de una penalización en revisión', async () => {
    const user = userEvent.setup()
    const onActualizar = vi.fn()
    renderSeccion({
      total: 1,
      totalPendiente: 0,
      totalEnRevision: 7.25,
      penalizaciones: [PENALIZACION_EN_REVISION],
      onActualizar,
    })

    await user.click(screen.getByRole('button', { name: 'Registrar pago de Ana Paz por Proyector' }))
    await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Sí, registrar pago' }))

    expect(penalizacionService.pagarPenalizacion).toHaveBeenCalledWith('p3')
    expect(onActualizar).toHaveBeenCalledOnce()
  })

  test('no ofrece la acción de anular en penalizaciones pendientes ni en revisión', () => {
    renderSeccion({
      total: 2,
      penalizaciones: [PENALIZACIONES[0], PENALIZACION_EN_REVISION],
    })
    const filas = within(screen.getByRole('table', { name: 'Listado de penalizaciones registradas' })).getAllByRole('row')

    expect(within(filas[1]).queryByRole('button', { name: /Anular/ })).not.toBeInTheDocument()
    expect(within(filas[2]).queryByRole('button', { name: /Anular/ })).not.toBeInTheDocument()
  })

  test('rechaza un comprobante con motivo obligatorio de 3 a 200 caracteres', async () => {
    const user = userEvent.setup()
    const onActualizar = vi.fn()
    renderSeccion({
      total: 1,
      totalPendiente: 0,
      totalEnRevision: 7.25,
      penalizaciones: [PENALIZACION_EN_REVISION],
      onActualizar,
    })

    await user.click(screen.getByRole('button', { name: 'Rechazar comprobante de Ana Paz por Proyector' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    const motivo = dialogo.getByLabelText(/Motivo del rechazo/)
    const confirmar = dialogo.getByRole('button', { name: 'Sí, rechazar comprobante' })
    expect(confirmar).toBeDisabled()

    await user.type(motivo, 'No')
    expect(confirmar).toBeDisabled()
    await user.type(motivo, ' se lee')
    expect(confirmar).toBeEnabled()
    await user.click(confirmar)

    expect(penalizacionService.rechazarComprobante).toHaveBeenCalledWith('p3', 'No se lee')
    expect(await screen.findByText('Comprobante rechazado correctamente')).toBeInTheDocument()
    expect(onActualizar).toHaveBeenCalledOnce()
  })

  test('muestra un estado vacío cuando aún no hay registros', () => {
    renderSeccion({ total: 0, totalPendiente: 0, penalizaciones: [] })
    expect(screen.getByText('Aún no hay penalizaciones registradas.')).toBeInTheDocument()
  })
})
