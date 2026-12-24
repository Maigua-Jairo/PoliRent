import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Home from './Home.jsx'
import Perfil from './Perfil.jsx'
import RutaProtegida from '../components/routes/RutaProtegida.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as authService from '../services/authService.js'
import * as recursoService from '../services/recursoService.js'

vi.mock('../services/recursoService.js', () => ({ listarRecursos: vi.fn() }))

vi.mock('../services/authService.js', async (importOriginal) => ({
  ...(await importOriginal()),
  obtenerPerfil: vi.fn(),
  obtenerFacultades: vi.fn(),
  actualizarPerfil: vi.fn(),
  cerrarSesion: vi.fn(),
}))

const facultades = [
  { codigo: 'ESFOT', nombre: 'Escuela de Formación de Tecnólogos' },
  { codigo: 'FIS', nombre: 'Ingeniería de Sistemas' },
  { codigo: 'FIEE', nombre: 'Ingeniería Eléctrica y Electrónica' },
  { codigo: 'FIM', nombre: 'Ingeniería Mecánica' },
  { codigo: 'FICA', nombre: 'Ingeniería Civil y Ambiental' },
  { codigo: 'FIQA', nombre: 'Ingeniería Química y Agroindustria' },
  { codigo: 'FIGP', nombre: 'Ingeniería en Geología y Petróleos' },
  { codigo: 'FC', nombre: 'Ciencias' },
  { codigo: 'FCA', nombre: 'Ciencias Administrativas' },
]

const usuario = {
  id: '1',
  nombres: 'Juan Carlos',
  apellidos: 'Pérez López',
  cedula: '1712345675',
  correo: 'juan.perez@epn.edu.ec',
  telefono: '0991234567',
  facultad: 'Ingeniería en Sistemas',
  rol: 'estudiante',
}

const renderApp = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<p>Pantalla de login</p>} />
        <Route element={<RutaProtegida />}>
          <Route path="/perfil" element={<Perfil />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  recursoService.listarRecursos.mockResolvedValue({ total: 0, recursos: [] })
  authService.obtenerFacultades.mockResolvedValue(facultades)
})

describe('Landing (HU-001)', () => {
  test('muestra la portada y dirige al registro al comenzar como invitado', () => {
    renderApp('/')

    expect(screen.getByRole('heading', { level: 1, name: /Tu proyecto, nuestras herramientas/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Comenzar ahora/ })).toHaveAttribute('href', '/registro')
    expect(screen.getByRole('link', { name: /Explorar recursos/ })).toHaveAttribute('href', '#recursos')
  })

  test('la sección Recursos muestra el catálogo completo del backend', async () => {
    recursoService.listarRecursos.mockResolvedValue({
      total: 1,
      recursos: [{ _id: 'a1', nombre: 'Kit Arduino Uno', descripcion: '', categoria: 'tecnico', estado: 'disponible', imagen: '' }],
    })
    renderApp('/')

    const recursos = within(screen.getByRole('region', { name: 'Recursos' }))
    expect(await recursos.findByRole('link', { name: 'Kit Arduino Uno' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Recursos' })).toHaveClass('text-polirent-cyan')
    expect(screen.getByRole('heading', { level: 2, name: 'Recomendaciones inteligentes' })).toHaveClass('text-polirent-cyan')
    for (const categoria of ['Técnicos', 'Académicos', 'Recreativos']) {
      expect(recursos.getByRole('button', { name: new RegExp(categoria) })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { level: 2, name: 'Recomendaciones inteligentes' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Iniciar sesión/ }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /Explorar recursos/ })).toHaveAttribute('href', '#recursos')
  })

  test('con sesión muestra al usuario y permite cerrar sesión', async () => {
    authService.cerrarSesion.mockResolvedValue({})
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/')

    expect(screen.getByText('Juan')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Cerrar sesión/ }))

    expect(authService.cerrarSesion).toHaveBeenCalled()
    expect(useAuthStore.getState().token).toBeNull()
  })
})

describe('Perfil (HU-002)', () => {
  test('sin sesión redirige al login', () => {
    renderApp('/perfil')
    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
  })

  test('muestra los datos y guarda los cambios', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    authService.actualizarPerfil.mockResolvedValue({
      msg: 'Perfil actualizado correctamente',
      usuario: { ...usuario, telefono: '0987654321' },
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil')

    expect(screen.getByText('1712345675')).toBeInTheDocument()
    const facultad = await screen.findByLabelText('Facultad')
    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })
    expect(facultad).toBeDisabled()
    expect(screen.queryByRole('button', { name: 'Cambiar foto' })).not.toBeInTheDocument()
    const telefono = screen.getByLabelText('Teléfono')
    await userEvent.clear(telefono)
    await userEvent.type(telefono, '0987654321')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(await screen.findByText('Perfil actualizado correctamente')).toBeInTheDocument()
    expect(authService.actualizarPerfil).toHaveBeenCalledWith({ telefono: '0987654321' })
    expect(useAuthStore.getState().usuario.telefono).toBe('0987654321')
  })

  test('limita nombres y apellidos a 30 caracteres mientras se escriben', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil')

    const nombres = await screen.findByLabelText('Nombres')
    const apellidos = screen.getByLabelText('Apellidos')
    await userEvent.clear(nombres)
    await userEvent.type(nombres, 'N'.repeat(35))
    await userEvent.clear(apellidos)
    await userEvent.type(apellidos, 'A'.repeat(35))

    expect(nombres).toHaveValue('N'.repeat(30))
    expect(apellidos).toHaveValue('A'.repeat(30))
    expect(screen.getAllByText('30/30 caracteres', { selector: 'p' })).toHaveLength(2)
    expect(nombres).toHaveAttribute('maxLength', '30')
    expect(apellidos).toHaveAttribute('maxLength', '30')
  })

  test('la facultad del estudiante se muestra como solo lectura', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil')

    const facultad = await screen.findByLabelText('Facultad')
    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })
    expect(facultad).toBeDisabled()
    expect(facultad).toHaveValue('FIS')
    expect(screen.getByText('La facultad asociada a tu cuenta es de solo lectura.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Guardar cambios' })).toBeDisabled()
    expect(authService.actualizarPerfil).not.toHaveBeenCalled()
  })

  test('la facultad del administrador también es de solo lectura aunque no esté asignada', async () => {
    const administrador = { ...usuario, facultad: null, rol: 'administrador' }
    authService.obtenerPerfil.mockResolvedValue({ usuario: administrador })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario: administrador })
    renderApp('/perfil')

    expect(screen.getByRole('heading', { name: 'Configuración de cuenta' })).toHaveClass('text-polirent-cyan', 'dark:text-polirent-cyan')
    expect(screen.getByRole('heading', { name: 'Información personal' })).toHaveClass('text-polirent-cyan', 'dark:text-polirent-cyan')
    const facultad = await screen.findByLabelText('Facultad')
    await screen.findByRole('option', { name: 'Facultad no asignada' })
    expect(facultad).toBeDisabled()
    expect(facultad).toHaveValue('')
    expect(screen.getByText('No hay una facultad registrada para esta cuenta.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Guardar cambios' })).toBeDisabled()
    expect(authService.actualizarPerfil).not.toHaveBeenCalled()
  })

  test('la pestaña Seguridad muestra el cambio de contraseña', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil')

    expect(screen.queryByLabelText('Contraseña actual')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('tab', { name: 'Seguridad' }))
    expect(screen.getByLabelText('Contraseña actual')).toBeInTheDocument()
    expect(screen.queryByLabelText('Teléfono')).not.toBeInTheDocument()
  })

  test('la pestaña Notificaciones se enfoca en penalizaciones y comprobantes de pago', async () => {
    const administrador = { ...usuario, rol: 'administrador' }
    authService.obtenerPerfil.mockResolvedValue({ usuario: administrador })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario: administrador })
    renderApp('/perfil?seccion=notificaciones')

    expect(await screen.findByText(/Estas preferencias de pagos estarán disponibles próximamente/)).toBeInTheDocument()
    const penalizacion = screen.getByRole('checkbox', {
      name: 'Avisarme cuando se registre una penalización por un recurso prestado.',
    })
    const comprobante = screen.getByRole('checkbox', {
      name: 'Avisarme cuando se confirme o rechace el comprobante de pago de una penalización.',
    })

    expect(penalizacion).toBeDisabled()
    expect(comprobante).toBeDisabled()
    expect(screen.getByText(/recibirás los avisos en la campana y por correo/)).toBeInTheDocument()
  })

  test('la pestaña Notificaciones conserva las opciones anteriores para estudiantes', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil?seccion=notificaciones')

    expect(await screen.findByText('Estas preferencias estarán disponibles próximamente.')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', {
      name: 'Avisarme por correo cuando cambie el estado de una solicitud.',
    })).toBeDisabled()
    expect(screen.getByRole('checkbox', {
      name: 'Recordarme un día antes de la fecha de devolución.',
    })).toBeDisabled()
    expect(screen.queryByText(/preferencias de pagos/)).not.toBeInTheDocument()
  })
})
