import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import MisPenalizaciones from './MisPenalizaciones.jsx'
import DetallePenalizacionEstudiante from './DetallePenalizacionEstudiante.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import RutaProtegida from '../components/routes/RutaProtegida.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as penalizacionService from '../services/penalizacionService.js'

vi.mock('../services/penalizacionService.js', () => ({
  consultarMisPenalizaciones: vi.fn(),
  listarPenalizaciones: vi.fn(),
  pagarPenalizacion: vi.fn(),
  anularPenalizacion: vi.fn(),
  enviarComprobante: vi.fn(),
}))
vi.mock('../services/notificacionService.js', () => ({
  listarNotificaciones: vi.fn().mockResolvedValue({ notificaciones: [] }),
  marcarNotificacionLeida: vi.fn(),
  marcarTodasNotificacionesLeidas: vi.fn(),
}))
vi.mock('../components/recomendaciones/AsistenteFlotante.jsx', () => ({ default: () => null }))

const usuario = {
  id: '1',
  nombres: 'Jairo',
  apellidos: 'Maigua',
  correo: 'jairo.maigua@epn.edu.ec',
  cedula: '1712345675',
  rol: 'estudiante',
}
const respuesta = {
  total: 1,
  totalAdeudado: 12,
  totalAtrasoEnCurso: 3,
  atrasoEnCurso: [
    {
      prestamo: 'prestamo-1',
      recurso: {
        _id: 'recurso-1',
        nombre: 'Laptop de laboratorio',
        precio: 600,
        categoria: 'tecnico',
        imagen: 'https://ejemplo.test/laptop.jpg',
      },
      diasAtraso: 2,
      montoAcumulado: 3,
    },
  ],
  penalizaciones: [
    {
      _id: 'penalizacion-1',
      tipo: 'danio',
      monto: 12,
      dias: undefined,
      descripcion: 'Daño en el equipo',
      estado: 'pendiente',
      createdAt: '2026-11-10T10:00:00.000Z',
      recurso: {
        _id: 'recurso-1',
        nombre: 'Laptop de laboratorio',
        precio: 600,
        categoria: 'tecnico',
        imagen: 'https://ejemplo.test/laptop.jpg',
      },
      prestamo: 'prestamo-1',
    },
  ],
}
const respuestaConComprobante = {
  ...respuesta,
  totalEnRevision: 12,
  penalizaciones: [
    {
      ...respuesta.penalizaciones[0],
      estado: 'en_revision',
      comprobante: {
        url: 'https://ejemplo.test/comprobante.png',
        referencia: 'TRX-123',
        metodoPago: 'transferencia',
        observaciones: 'Transferencia del día',
        subidoEn: '2026-11-11T10:00:00.000Z',
      },
    },
  ],
}
const respuestaCompuesta = {
  total: 1,
  totalAdeudado: 4,
  totalEnRevision: 0,
  penalizaciones: [{
    _id: 'pen-compuesta',
    tipo: 'compuesta',
    monto: 10,
    montoPendiente: 4,
    montoPagado: 6,
    descripcion: 'Recurso dañado; atraso',
    estado: 'parcial',
    createdAt: '2026-11-10T10:00:00.000Z',
    recurso: { _id: 'recurso-1', nombre: 'Laptop de laboratorio', precio: 600 },
    componentes: [
      { idOriginal: 'pen-antigua', tipo: 'danio', monto: 6, estado: 'pagada', descripcion: 'Daño reportado' },
      { idOriginal: 'pen-atraso', tipo: 'atraso', monto: 4, estado: 'pendiente', descripcion: 'Atraso de 1 hora' },
    ],
  }],
}

const renderEn = (ruta = '/penalizaciones') =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/login" element={<p>Iniciar sesión</p>} />
        <Route element={<AppLayout />}>
          <Route element={<RutaProtegida roles={['estudiante']} />}>
            <Route path="/penalizaciones" element={<MisPenalizaciones />} />
            <Route path="/penalizaciones/:id" element={<DetallePenalizacionEstudiante />} />
          </Route>
        </Route>
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
  penalizacionService.consultarMisPenalizaciones.mockResolvedValue(respuesta)
  penalizacionService.enviarComprobante.mockResolvedValue({ msg: 'Comprobante enviado, el administrador lo revisará' })
})

describe('Mis penalizaciones', () => {
  test('muestra el estado parcial y el saldo pendiente al subir un comprobante', async () => {
    const user = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones.mockResolvedValue(respuestaCompuesta)
    renderEn()

    const historial = within(await screen.findByRole('table', { name: 'Historial de penalizaciones del estudiante' }))
    expect(historial.getByText('Daño + Atraso')).toBeInTheDocument()
    expect(historial.getByText('Parcial')).toBeInTheDocument()
    expect(historial.queryByRole('button', { name: 'Subir comprobante' })).not.toBeInTheDocument()
    await user.click(historial.getByRole('link', { name: 'Ver detalle de la penalización de Laptop de laboratorio' }))
    await user.click(await screen.findByRole('tab', { name: 'Comprobante' }))
    await user.click(await screen.findByRole('button', { name: 'Subir comprobante' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    expect(dialogo.getByText(/\$.*4,00/)).toBeInTheDocument()
  })

  test('omite el desglose por concepto en el detalle de la penalización', async () => {
    const user = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones.mockResolvedValue(respuestaCompuesta)
    renderEn()

    await user.click(await screen.findByRole('link', { name: 'Ver detalle de la penalización de Laptop de laboratorio' }))
    expect(screen.queryByRole('heading', { name: 'Desglose por concepto' })).not.toBeInTheDocument()
    expect(screen.queryByText('Daño reportado')).not.toBeInTheDocument()
    expect(screen.queryByText('Atraso de 1 hora')).not.toBeInTheDocument()
  })

  test('muestra los comprobantes de cada concepto en la sección de pago', async () => {
    const user = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones.mockResolvedValue({
      ...respuestaCompuesta,
      penalizaciones: [{
        ...respuestaCompuesta.penalizaciones[0],
        componentes: [
          {
            ...respuestaCompuesta.penalizaciones[0].componentes[0],
            comprobante: {
              url: 'https://ejemplo.test/danio.png',
              referencia: 'TRX-DANIO',
              metodoPago: 'transferencia',
              subidoEn: '2026-11-11T10:00:00.000Z',
            },
          },
          respuestaCompuesta.penalizaciones[0].componentes[1],
        ],
      }],
    })
    renderEn()

    await user.click(await screen.findByRole('link', { name: 'Ver detalle de la penalización de Laptop de laboratorio' }))
    await user.click(await screen.findByRole('tab', { name: 'Comprobante' }))

    const tabla = within(screen.getByRole('table', { name: 'Detalle de comprobantes por concepto' }))
    expect(tabla.getAllByRole('columnheader').map((columna) => columna.textContent))
      .toEqual(['Concepto', 'Estado', 'Monto', 'Detalle', 'Comprobante'])
    const filas = tabla.getAllByRole('row')
    expect(filas).toHaveLength(3)
    expect(filas[1].querySelector('td[rowspan="2"]')).toBeInTheDocument()
    expect(tabla.getByRole('link', { name: 'Ver comprobante' }))
      .toHaveAttribute('href', 'https://ejemplo.test/danio.png')
    expect(screen.getByText(/TRX-DANIO/)).toBeInTheDocument()
    expect(screen.getByText(/No hay un comprobante registrado/)).toBeInTheDocument()
  })

  test('muestra la deuda, el atraso en curso y el historial personal', async () => {
    renderEn()

    expect(screen.getByRole('heading', { level: 1, name: 'Mis penalizaciones' })).toBeInTheDocument()
    const resumen = within(await screen.findByRole('region', { name: 'Resumen de penalizaciones' }))
    expect(resumen.getByText('Total adeudado').closest('article')).toHaveTextContent('$12,00')
    expect(resumen.getByText('Atraso en curso').closest('article')).toHaveTextContent('$3,00')

    const atrasos = within(screen.getByRole('table', { name: 'Préstamos con atraso y monto acumulado' }))
    expect(atrasos.getByText('Laptop de laboratorio')).toBeInTheDocument()
    expect(atrasos.getAllByText('$600,00').length).toBeGreaterThan(0)
    expect(atrasos.getByText('2')).toBeInTheDocument()

    const tablaHistorial = screen.getByRole('table', { name: 'Historial de penalizaciones del estudiante' })
    expect(tablaHistorial).toHaveClass('table-fixed')
    expect(tablaHistorial.parentElement).toHaveClass('overflow-x-hidden')
    const historial = within(tablaHistorial)
    expect(historial.getByText('Daño')).toBeInTheDocument()
    expect(historial.getByText('Daño en el equipo')).toBeInTheDocument()
    expect(historial.getByText('Pendiente')).toBeInTheDocument()
    expect(historial.getByText('10/11/2026')).toBeInTheDocument()
    expect(historial.getAllByText('$600,00').length).toBeGreaterThan(0)
    expect(historial.getAllByRole('columnheader').map((header) => header.textContent))
      .not.toContain('Días')
    expect(historial.getAllByRole('columnheader').map((header) => header.textContent))
      .not.toContain('Motivo de anulación')
    expect(historial.getAllByRole('columnheader').map((header) => header.textContent))
      .not.toContain('Comprobante')
    expect(historial.getByRole('link', { name: 'Ver detalle de la penalización de Laptop de laboratorio' }))
      .toHaveAttribute('href', '/penalizaciones/penalizacion-1')
    expect(penalizacionService.consultarMisPenalizaciones).toHaveBeenCalledWith(
      {},
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
  })

  test('incluye el acceso en la barra lateral y lo marca como activo', () => {
    renderEn()
    const enlace = within(screen.getByRole('navigation', { name: 'Principal' }))
      .getByRole('link', { name: 'Mis penalizaciones' })
    expect(enlace).toHaveAttribute('href', '/penalizaciones')
    expect(enlace).toHaveAttribute('aria-current', 'page')
  })

  test('abre el detalle completo desde el ojito de acciones', async () => {
    const usuarioInterfaz = userEvent.setup()
    renderEn()

    await usuarioInterfaz.click(await screen.findByRole(
      'link',
      { name: 'Ver detalle de la penalización de Laptop de laboratorio' },
    ))

    expect(await screen.findByRole('heading', { level: 1, name: 'Detalle de penalización' })).toBeInTheDocument()
    expect(screen.getByText('Días de atraso')).toBeInTheDocument()
    expect(screen.getByText('Motivo de anulación')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Datos del estudiante' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Datos de la penalización' })).toBeInTheDocument()
    expect(screen.getAllByText('Jairo Maigua')).toHaveLength(2)
    expect(screen.getByText('jairo.maigua@epn.edu.ec')).toBeInTheDocument()
    expect(screen.getAllByRole('separator')).toHaveLength(1)
    const pestanas = screen.getByRole('tablist', { name: 'Secciones de la penalización' })
    expect(within(pestanas).getAllByRole('tab')).toHaveLength(3)
    expect(within(pestanas).getAllByRole('tab').map((pestana) => pestana.textContent))
      .toEqual(['Detalle', 'Recurso', 'Comprobante'])

    const pestanaDetalle = within(pestanas).getByRole('tab', { name: 'Detalle' })
    const pestanaRecurso = within(pestanas).getByRole('tab', { name: 'Recurso' })
    await usuarioInterfaz.click(pestanaDetalle)
    await usuarioInterfaz.keyboard('{ArrowRight}')
    expect(pestanaRecurso).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('heading', { name: 'Recurso asociado' })).toBeInTheDocument()
    expect(screen.getByText('Laptop de laboratorio')).toBeInTheDocument()

    await usuarioInterfaz.click(within(pestanas).getByRole('tab', { name: 'Comprobante' }))
    expect(screen.getByRole('heading', { name: 'Comprobante de pago' })).toBeInTheDocument()
    expect(screen.getByText(/No hay un comprobante registrado/)).toBeInTheDocument()

    await usuarioInterfaz.click(within(pestanas).getByRole('tab', { name: 'Recurso' }))
    expect(screen.getByRole('img', { name: 'Laptop de laboratorio' }))
      .toHaveAttribute('src', 'https://ejemplo.test/laptop.jpg')
  })

  test('permite enviar un comprobante sin referencia y muestra el estado y el total en revisión', async () => {
    const usuarioInterfaz = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones
      .mockResolvedValueOnce(respuesta)
      .mockResolvedValueOnce(respuestaConComprobante)
    renderEn()

    await usuarioInterfaz.click(await screen.findByRole(
      'link',
      { name: 'Ver detalle de la penalización de Laptop de laboratorio' },
    ))
    await usuarioInterfaz.click(await screen.findByRole('tab', { name: 'Comprobante' }))
    await usuarioInterfaz.click(await screen.findByRole('button', { name: 'Subir comprobante' }))
    const elementoDialogo = screen.getByRole('alertdialog')
    expect(elementoDialogo).toHaveClass('max-h-[calc(100dvh-2rem)]', 'overflow-y-auto')
    expect(elementoDialogo.parentElement).toHaveClass('lg:left-64')
    const dialogo = within(elementoDialogo)
    expect(dialogo.getByText('Monto a depositar o transferir')).toBeInTheDocument()
    expect(dialogo.getByText(/\$.*12,00/)).toBeInTheDocument()
    await usuarioInterfaz.click(dialogo.getByRole('radio', { name: 'Transferencia' }))
    expect(dialogo.getByText('QR para transferencia')).toBeInTheDocument()
    expect(dialogo.queryByText('Cuenta disponible')).not.toBeInTheDocument()
    expect(dialogo.queryByRole('combobox', { name: 'Cuenta disponible' })).not.toBeInTheDocument()
    expect(dialogo.getByRole('img', { name: 'Código QR de pago para Maigua Aimacana Jairo Efrain' }))
      .toHaveAttribute('src', '/images/qr-pago-maigua.png')
    await usuarioInterfaz.click(dialogo.getByRole('radio', { name: 'Depósito' }))
    expect(dialogo.getByRole('combobox', { name: 'Cuenta disponible' })).toBeInTheDocument()
    await usuarioInterfaz.click(dialogo.getByRole('radio', { name: 'Transferencia' }))
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Siguiente' }))
    const progreso = within(dialogo.getByRole('navigation', { name: 'Progreso del formulario' }))
    expect(progreso.getByText('Comprobante').parentElement).toHaveAttribute('aria-current', 'step')
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Siguiente' }))
    expect(dialogo.getByRole('alert')).toHaveTextContent('Adjunta el comprobante de pago')
    const archivo = new File(['imagen'], 'pago.png', { type: 'image/png' })
    await usuarioInterfaz.upload(dialogo.getByLabelText(/Comprobante/), archivo)
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Siguiente' }))
    expect(progreso.getByText('Observaciones').parentElement).toHaveAttribute('aria-current', 'step')
    expect(dialogo.queryByLabelText(/Referencia/)).not.toBeInTheDocument()
    await usuarioInterfaz.type(dialogo.getByLabelText(/Observaciones/), 'Transferencia del día')
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Enviar comprobante' }))

    expect(penalizacionService.enviarComprobante).toHaveBeenCalledWith('penalizacion-1', {
      comprobante: archivo,
      metodoPago: 'transferencia',
      observaciones: 'Transferencia del día',
    })
    expect(await screen.findByText(/TRX-123/)).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Detalle de comprobantes por concepto' }))
      .toContainElement(screen.getByRole('link', { name: 'Ver comprobante' }))
    expect(screen.getByRole('link', { name: 'Ver comprobante' }))
      .toHaveAttribute('href', 'https://ejemplo.test/comprobante.png')
  })

  test('muestra el motivo de rechazo para que el estudiante pueda corregir el comprobante', async () => {
    const usuarioInterfaz = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones.mockResolvedValue({
      ...respuesta,
      penalizaciones: [{
        ...respuesta.penalizaciones[0],
        motivoRechazoComprobante: 'La imagen no es legible',
      }],
    })
    renderEn()

    await usuarioInterfaz.click(await screen.findByRole(
      'link',
      { name: 'Ver detalle de la penalización de Laptop de laboratorio' },
    ))
    expect(await screen.findByText('La imagen no es legible')).toBeInTheDocument()
    await usuarioInterfaz.click(screen.getByRole('tab', { name: 'Comprobante' }))
    expect(screen.getByRole('button', { name: 'Subir comprobante' })).toBeInTheDocument()
  })

  test('requiere sesión de estudiante para entrar', () => {
    useAuthStore.getState().cerrarSesion()
    renderEn()
    expect(screen.getByText('Iniciar sesión')).toBeInTheDocument()
    expect(penalizacionService.consultarMisPenalizaciones).not.toHaveBeenCalled()
  })
})
