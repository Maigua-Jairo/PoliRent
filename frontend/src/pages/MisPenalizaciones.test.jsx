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

const usuario = { id: '1', nombres: 'Jairo', apellidos: 'Maigua', rol: 'estudiante' }
const respuesta = {
  total: 1,
  totalAdeudado: 12,
  totalAtrasoEnCurso: 3,
  atrasoEnCurso: [
    {
      prestamo: 'prestamo-1',
      recurso: { _id: 'recurso-1', nombre: 'Laptop de laboratorio', precio: 600 },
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
      recurso: { _id: 'recurso-1', nombre: 'Laptop de laboratorio', precio: 600 },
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

    const historial = within(screen.getByRole('table', { name: 'Historial de penalizaciones del estudiante' }))
    expect(historial.getByText('Daño')).toBeInTheDocument()
    expect(historial.getByText('Daño en el equipo')).toBeInTheDocument()
    expect(historial.getByText('Pendiente')).toBeInTheDocument()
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
    expect(screen.getByText('Comprobante de pago')).toBeInTheDocument()
  })

  test('permite enviar un comprobante y muestra el estado, la referencia y el total en revisión', async () => {
    const usuarioInterfaz = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones
      .mockResolvedValueOnce(respuesta)
      .mockResolvedValueOnce(respuestaConComprobante)
    renderEn()

    await usuarioInterfaz.click(await screen.findByRole('button', { name: 'Subir comprobante' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    await usuarioInterfaz.click(dialogo.getByRole('radio', { name: 'Transferencia' }))
    expect(dialogo.getByText('QR para transferencia')).toBeInTheDocument()
    const archivo = new File(['imagen'], 'pago.png', { type: 'image/png' })
    await usuarioInterfaz.upload(dialogo.getByLabelText(/Comprobante/), archivo)
    await usuarioInterfaz.type(dialogo.getByLabelText(/Referencia/), 'TRX-123')
    await usuarioInterfaz.type(dialogo.getByLabelText(/Observaciones/), 'Transferencia del día')
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Enviar comprobante' }))

    expect(penalizacionService.enviarComprobante).toHaveBeenCalledWith('penalizacion-1', {
      comprobante: archivo,
      metodoPago: 'transferencia',
      referencia: 'TRX-123',
      observaciones: 'Transferencia del día',
    })
    const historial = within(await screen.findByRole('table', { name: 'Historial de penalizaciones del estudiante' }))
    expect(historial.getByText('En revisión')).toBeInTheDocument()
    await usuarioInterfaz.click(historial.getByRole('link', { name: 'Ver detalle de la penalización de Laptop de laboratorio' }))
    expect(await screen.findByText('TRX-123')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Comprobante de pago' }))
      .toHaveAttribute('src', 'https://ejemplo.test/comprobante.png')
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
    expect(screen.getByRole('button', { name: 'Subir comprobante' })).toBeInTheDocument()
  })

  test('rechaza una referencia fuera del rango antes de enviar el formulario', async () => {
    const usuarioInterfaz = userEvent.setup()
    renderEn()

    await usuarioInterfaz.click(await screen.findByRole('button', { name: 'Subir comprobante' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    await usuarioInterfaz.upload(
      dialogo.getByLabelText(/Comprobante/),
      new File(['imagen'], 'pago.png', { type: 'image/png' }),
    )
    await usuarioInterfaz.type(dialogo.getByLabelText(/Referencia/), 'AB')
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Enviar comprobante' }))

    expect(await dialogo.findByRole('alert')).toHaveTextContent('La referencia debe tener entre 3 y 50 caracteres')
    expect(penalizacionService.enviarComprobante).not.toHaveBeenCalled()
  })

  test('requiere sesión de estudiante para entrar', () => {
    useAuthStore.getState().cerrarSesion()
    renderEn()
    expect(screen.getByText('Iniciar sesión')).toBeInTheDocument()
    expect(penalizacionService.consultarMisPenalizaciones).not.toHaveBeenCalled()
  })
})
