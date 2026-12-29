import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard.jsx'
import Catalogo from './Catalogo.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import PublicLayout from '../components/layout/PublicLayout.jsx'
import RutaProtegida from '../components/routes/RutaProtegida.jsx'
import { iniciales } from '../utils/usuario.js'
import { useAuthStore } from '../store/authStore.js'
import { useConsultasStore } from '../store/consultasStore.js'
import * as prestamoService from '../services/prestamoService.js'
import * as recomendacionService from '../services/recomendacionService.js'
import * as asistenteService from '../services/asistenteService.js'
import * as notificacionService from '../services/notificacionService.js'

vi.mock('../services/prestamoService.js', () => ({ listarMisPrestamos: vi.fn() }))
vi.mock('../services/recomendacionService.js', () => ({ obtenerRecomendaciones: vi.fn() }))
vi.mock('../services/asistenteService.js', () => ({ conversarConAsistente: vi.fn() }))
vi.mock('../services/notificacionService.js', () => ({
  listarNotificaciones: vi.fn().mockResolvedValue({ notificaciones: [] }),
  marcarNotificacionLeida: vi.fn(),
  marcarTodasNotificacionesLeidas: vi.fn(),
}))

const usuario = {
  id: '1',
  nombres: 'Jairo Andrés',
  apellidos: 'Maigua Pérez',
  correo: 'jairo.maigua@epn.edu.ec',
  facultad: 'Escuela de Formación de Tecnólogos',
  rol: 'estudiante',
}

const laptop = { _id: '64b000000000000000000a01', nombre: 'Laptop Dell Inspiron 15', categoria: 'tecnico', imagen: 'https://res.cloudinary.com/demo/laptop.jpg' }
const kit = { _id: '64b000000000000000000a02', nombre: 'Kit de herramientas básicas', categoria: 'tecnico', imagen: '' }

const PRESTAMOS = [
  { _id: 'p1', estado: 'entregado', recurso: laptop, fechaEntrega: '2026-09-15T10:00:00Z', fechaDevolucion: '2099-09-22T10:00:00Z', createdAt: '2026-09-10T10:00:00Z', updatedAt: '2026-09-15T10:00:00Z' },
  { _id: 'p2', estado: 'pendiente', recurso: kit, fechaDevolucion: '2099-10-01T10:00:00Z', createdAt: '2026-09-14T10:00:00Z', updatedAt: '2026-09-14T10:00:00Z' },
  { _id: 'p3', estado: 'rechazado', recurso: kit, fechaDevolucion: '2026-09-01T10:00:00Z', createdAt: '2026-08-01T10:00:00Z', updatedAt: '2026-08-08T10:00:00Z' },
]

const renderPanel = (ruta = '/dashboard') =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/" element={<p>Landing</p>} />
        <Route path="/login" element={<p>Login</p>} />
        <Route element={<AppLayout />}>
          <Route element={<RutaProtegida roles={['estudiante']} />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/recomendaciones" element={<p>Pantalla de recomendaciones</p>} />
          </Route>
        </Route>
        <Route path="/recursos" element={<Catalogo />} />
        <Route element={<PublicLayout />}>
          <Route path="/recursos/:id" element={<p>Ficha del recurso</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  useConsultasStore.setState({ porUsuario: {} })
  prestamoService.listarMisPrestamos.mockResolvedValue({ total: PRESTAMOS.length, prestamos: PRESTAMOS })
  recomendacionService.obtenerRecomendaciones.mockResolvedValue({
    total: 1,
    recomendaciones: [{ recurso: { _id: 'r9', nombre: 'Microscopio óptico', descripcion: 'Para laboratorios', categoria: 'academico', imagen: 'https://res.cloudinary.com/demo/micro.jpg' }, razon: 'Coincide con tu facultad' }],
  })
  asistenteService.conversarConAsistente.mockResolvedValue({
    tipo: 'recomendacion',
    respuesta: 'Encontré recursos relacionados con tu consulta:',
    enlaces: [],
    recomendaciones: [{ recurso: { _id: 'r9', nombre: 'Microscopio óptico', descripcion: 'Para laboratorios', categoria: 'academico', imagen: 'https://res.cloudinary.com/demo/micro.jpg' }, razon: 'Coincide con tu facultad' }],
  })
})

afterEach(() => {
  vi.useRealTimers()
})

describe('Dashboard del estudiante', () => {
  test('no muestra el lema en la barra lateral del estudiante', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    expect(screen.queryByText('“La tecnología y el conocimiento también se prestan”')).not.toBeInTheDocument()
  })

  test('sin sesión redirige al login', () => {
    renderPanel()
    expect(screen.getByText('Login')).toBeInTheDocument()
  })

  test('un administrador no entra al panel del estudiante', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario: { ...usuario, rol: 'administrador' } })
    renderPanel()
    expect(screen.getByText('Landing')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Abrir asistente PoliRent' })).not.toBeInTheDocument()
  })

  test('actualiza las notificaciones automáticamente cada 30 segundos', async () => {
    vi.useFakeTimers()
    const notificacion = { _id: 'n1', leida: false, mensaje: 'Tu solicitud fue aprobada', createdAt: '2026-11-11T12:00:00Z' }
    notificacionService.listarNotificaciones
      .mockResolvedValueOnce({ notificaciones: [], noLeidas: 0 })
      .mockResolvedValueOnce({
        notificaciones: [notificacion],
        noLeidas: 1,
      })
      .mockResolvedValue({ notificaciones: [notificacion], noLeidas: 1 })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await act(async () => {
      await Promise.resolve()
    })
    expect(notificacionService.listarNotificaciones).toHaveBeenCalledTimes(1)

    await act(async () => {
      await vi.advanceTimersByTimeAsync(30_000)
    })
    expect(notificacionService.listarNotificaciones).toHaveBeenCalledTimes(2)
    expect(within(screen.getByRole('button', { name: 'Notificaciones' })).getByText('1')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Notificaciones' }))
    expect(screen.getByText('Tu solicitud fue aprobada')).toBeInTheDocument()
  })

  test('diferencia visualmente recordatorios, vencimientos, cancelaciones y penalizaciones', async () => {
    notificacionService.listarNotificaciones.mockResolvedValue({
      notificaciones: [
        { _id: 'n1', tipo: 'recordatorio', leida: false, mensaje: 'Recuerda devolver el proyector', createdAt: '2026-11-11T12:00:00Z' },
        { _id: 'n2', tipo: 'vencido', leida: false, mensaje: 'Tu préstamo venció', createdAt: '2026-11-11T11:00:00Z' },
        { _id: 'n3', tipo: 'cancelado', leida: false, mensaje: 'Ana canceló una solicitud', createdAt: '2026-11-11T10:00:00Z' },
        { _id: 'n4', tipo: 'penalizacion', leida: false, mensaje: 'Se registró una penalización', createdAt: '2026-11-11T09:00:00Z' },
      ],
      noLeidas: 4,
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    fireEvent.click(await screen.findByRole('button', { name: 'Notificaciones' }))

    expect(screen.getByText('Recordatorio de devolución')).toBeInTheDocument()
    expect(screen.getByText('Préstamo vencido')).toBeInTheDocument()
    expect(screen.getByText('Solicitud cancelada')).toBeInTheDocument()
    expect(screen.getByText('Penalización')).toBeInTheDocument()
  })

  test('muestra el saludo, los movimientos y las recomendaciones con su reserva', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    expect(screen.getByRole('heading', { level: 1, name: /¡Hola, Jairo!/ })).toBeInTheDocument()
    expect(screen.getByText('Grandes proyectos comienzan con los recursos adecuados')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Recomendaciones para ti' })).toHaveClass(
      'text-polirent-cyan',
      'dark:text-polirent-cyan',
    )
    expect(screen.getByRole('heading', { level: 2, name: 'Tu perfil' })).toHaveClass('text-polirent-cyan')
    expect(screen.getByRole('heading', { name: 'Mis solicitudes' }).closest('article')).toHaveClass(
      'ring-polirent-cyan/25',
    )
    expect(screen.getByRole('button', { name: 'Abrir asistente PoliRent' })).toBeInTheDocument()
    const movimientos = within(screen.getByRole('region', { name: 'Últimos movimientos' }))
    expect(await movimientos.findByText('Préstamo entregado')).toBeInTheDocument()
    expect(movimientos.getByText('Laptop Dell Inspiron 15')).toBeInTheDocument()
    expect(movimientos.getByText('Solicitud en revisión')).toBeInTheDocument()
    expect(movimientos.getByText('Solicitud rechazada')).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Tu préstamo activo' })).not.toBeInTheDocument()

    const recomendaciones = within(screen.getByRole('region', { name: 'Recomendaciones para ti' }))
    expect(await recomendaciones.findByText('Microscopio óptico')).toBeInTheDocument()
    // la foto del recurso se toma de recurso.imagen (Cloudinary)
    expect(recomendaciones.getByRole('img', { name: 'Microscopio óptico' })).toHaveAttribute('src', 'https://res.cloudinary.com/demo/micro.jpg')
    // en el panel no se reserva: el botón lleva a la ficha pública del recurso
    expect(screen.queryByRole('link', { name: /Reservar/ })).not.toBeInTheDocument()
    await userEvent.click(recomendaciones.getByRole('link', { name: 'Ver Microscopio óptico en recursos' }))
    expect(screen.getByText('Ficha del recurso')).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Principal' })).not.toBeInTheDocument()
    expect(recomendacionService.obtenerRecomendaciones).toHaveBeenCalledWith(
      expect.objectContaining({ contexto: expect.stringContaining('Escuela de Formación de Tecnólogos') }),
      expect.anything(),
    )
  })

  test('el avatar usa las iniciales y el menú permite cerrar sesión', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    expect(iniciales(usuario)).toBe('JM')
    expect(screen.getAllByText('JM').length).toBeGreaterThan(0)
    await userEvent.click(screen.getByRole('button', { name: /Jairo Maigua/ }))
    expect(screen.getByRole('menuitem', { name: /Cerrar sesión/ })).toBeInTheDocument()
    // desde el avatar se vuelve a la landing para seguir explorando
    expect(screen.getByRole('menuitem', { name: /Página principal/ })).toHaveAttribute('href', '/')
    expect(screen.getByRole('menuitem', { name: /Mi panel/ })).toHaveAttribute('href', '/dashboard')
  })

  test('un invitado ve la ficha del recurso con el navbar del sitio, sin panel', () => {
    renderPanel('/recursos/r9')

    expect(screen.getByText('Ficha del recurso')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Sitio' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Principal' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/login')
    expect(screen.getByRole('link', { name: 'Registrarse' })).toHaveAttribute('href', '/registro')
  })

  test('con sesión, la ficha usa el mismo navbar de la landing con acceso al panel', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel('/recursos/r9')

    expect(screen.getByText('Ficha del recurso')).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Principal' })).not.toBeInTheDocument()
    // las secciones del navbar vuelven a la landing
    expect(screen.getByRole('link', { name: 'Recursos' })).toHaveAttribute('href', '/#recursos')
    expect(screen.getByRole('link', { name: /Jairo/ })).toHaveAttribute('href', '/dashboard')
    expect(screen.queryByRole('link', { name: 'Registrarse' })).not.toBeInTheDocument()
  })

  test('la barra lateral no incluye el catálogo de recursos', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    const navegacion = within(screen.getByRole('navigation', { name: 'Principal' }))
    expect(navegacion.getByRole('link', { name: 'Recomendaciones inteligentes' })).toBeInTheDocument()
    expect(navegacion.queryByRole('link', { name: 'Recursos' })).not.toBeInTheDocument()
  })

  test('oculta el asistente flotante en recomendaciones inteligentes', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel('/recomendaciones')

    expect(screen.getByText('Pantalla de recomendaciones')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Abrir asistente PoliRent' })).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Chat de ayuda PoliRent' })).not.toBeInTheDocument()
    expect(asistenteService.conversarConAsistente).not.toHaveBeenCalled()
  })

  test('el chat envía una pregunta al servicio del asistente', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await userEvent.click(screen.getByRole('button', { name: 'Abrir asistente PoliRent' }))
    await userEvent.type(screen.getByRole('textbox', { name: 'Escribe una pregunta o describe tu proyecto' }), '¿Qué recursos sirven para electrónica?')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(asistenteService.conversarConAsistente).toHaveBeenCalledWith(
      { mensaje: '¿Qué recursos sirven para electrónica?', historial: [] },
    )
    expect(await screen.findByText('Encontré recursos relacionados con tu consulta:')).toBeInTheDocument()
    expect(screen.getByText('Recomendación')).toBeInTheDocument()
  })

  test('el chat flotante no muestra el modal de carga de recomendaciones', async () => {
    let resolver
    asistenteService.conversarConAsistente.mockReturnValueOnce(
      new Promise((resolve) => {
        resolver = resolve
      }),
    )
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await userEvent.click(screen.getByRole('button', { name: 'Abrir asistente PoliRent' }))
    await userEvent.type(screen.getByRole('textbox', { name: 'Escribe una pregunta o describe tu proyecto' }), 'Necesito ayuda con mi proyecto')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(await screen.findByText('Consultando al asistente…')).toBeInTheDocument()
    expect(screen.queryByRole('dialog', { name: 'Buscando recursos para ti' })).not.toBeInTheDocument()
    await act(async () => resolver({ tipo: 'ayuda', respuesta: 'Aquí tienes ayuda.' }))
  })

  test('envía consultas cortas con el historial y muestra los enlaces de ayuda del backend', async () => {
    const user = userEvent.setup()
    asistenteService.conversarConAsistente
      .mockResolvedValueOnce({
        tipo: 'ayuda',
        respuesta: 'Puedes iniciar sesión desde aquí.',
        recomendaciones: [],
        enlaces: [{ texto: 'Iniciar sesión', ruta: '/login' }],
      })
      .mockResolvedValueOnce({
        tipo: 'ayuda',
        respuesta: 'Escribe tu correo institucional.',
        recomendaciones: [],
        enlaces: [],
      })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await user.click(screen.getByRole('button', { name: 'Abrir asistente PoliRent' }))
    expect(screen.getByRole('note')).toHaveTextContent(
      'La IA puede cometer errores; verifica la información y usa un criterio crítico antes de tomar una decisión.',
    )
    const entrada = screen.getByRole('textbox', { name: 'Escribe una pregunta o describe tu proyecto' })
    await user.type(entrada, 'hola')
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(await screen.findByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/login')

    await user.type(entrada, '¿Cómo ingreso?')
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(asistenteService.conversarConAsistente).toHaveBeenLastCalledWith({
      mensaje: '¿Cómo ingreso?',
      historial: [
        { rol: 'usuario', texto: 'hola' },
        { rol: 'asistente', texto: 'Puedes iniciar sesión desde aquí.' },
      ],
    })
    expect(await screen.findByText('Escribe tu correo institucional.')).toBeInTheDocument()
  })

  test('confirma el borrado del chat y de las consultas guardadas', async () => {
    const user = userEvent.setup()
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await user.click(screen.getByRole('button', { name: 'Abrir asistente PoliRent' }))
    const entrada = screen.getByRole('textbox', { name: 'Escribe una pregunta o describe tu proyecto' })
    await user.type(entrada, '¿Qué recursos sirven para electrónica?')
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }))
    expect(await screen.findByText('Encontré recursos relacionados con tu consulta:')).toBeInTheDocument()
    expect(useConsultasStore.getState().porUsuario[usuario.correo]).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Borrar historial del asistente' }))
    const dialogo = within(screen.getByRole('alertdialog', { name: 'Borrar historial del asistente' }))
    await user.click(dialogo.getByRole('button', { name: 'Sí, borrar historial' }))

    expect(screen.getByText('¡Hola! ¿En qué te ayudo?')).toBeInTheDocument()
    expect(screen.queryByText('Encontré recursos relacionados con tu consulta:')).not.toBeInTheDocument()
    expect(useConsultasStore.getState().porUsuario[usuario.correo]).toBeUndefined()
  })

  test('/recursos redirige a la sección Recursos de la landing', () => {
    renderPanel('/recursos?categoria=tecnico')
    expect(screen.getByText('Landing')).toBeInTheDocument()
  })

  test('el buscador superior lleva al catálogo de la landing', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar recursos' }), 'arduino{Enter}')
    expect(screen.getByText('Landing')).toBeInTheDocument()
  })
})
