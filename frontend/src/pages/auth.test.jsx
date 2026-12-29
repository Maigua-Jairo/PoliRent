import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Login from './Login.jsx'
import Register from './Register.jsx'
import RecuperarClave from './RecuperarClave.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as authService from '../services/authService.js'

vi.mock('../services/authService.js', async (importOriginal) => ({
  ...(await importOriginal()),
  iniciarSesion: vi.fn(),
  registrarUsuario: vi.fn(),
  obtenerFacultades: vi.fn(),
  solicitarRecuperacion: vi.fn(),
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

const renderEn = (ruta, elemento) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path={ruta} element={elemento} />
        <Route path="/" element={<p>Página de inicio</p>} />
        <Route path="/dashboard" element={<p>Panel del estudiante</p>} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  authService.obtenerFacultades.mockResolvedValue(facultades)
})

describe('Login', () => {
  test('limita el correo y la contraseña a la longitud aceptada por la API', () => {
    renderEn('/login', <Login />)

    expect(screen.getByLabelText('Correo electrónico')).toHaveAttribute('maxLength', '100')
    expect(screen.getByLabelText('Contraseña')).toHaveAttribute('maxLength', '72')
  })

  test('muestra errores de validación sin llamar al backend', async () => {
    renderEn('/login', <Login />)
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByText('El campo correo es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('El campo contraseña es obligatorio')).toBeInTheDocument()
    expect(authService.iniciarSesion).not.toHaveBeenCalled()
  })

  test('guarda la sesión y redirige al panel del estudiante', async () => {
    const usuario = { id: '1', nombres: 'Juan', rol: 'estudiante' }
    authService.iniciarSesion.mockResolvedValue({ token: 'jwt-123', usuario })
    renderEn('/login', <Login />)

    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'juan.perez@epn.edu.ec')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByText('Panel del estudiante')).toBeInTheDocument()
    expect(authService.iniciarSesion).toHaveBeenCalledWith({ correo: 'juan.perez@epn.edu.ec', password: 'Clave1234' })
    expect(useAuthStore.getState()).toMatchObject({ token: 'jwt-123', usuario })
  })

  test('muestra el mensaje de error del backend', async () => {
    authService.iniciarSesion.mockRejectedValue({ response: { data: { msg: 'Contraseña incorrecta' } } })
    renderEn('/login', <Login />)

    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'admin@epn.edu.ec')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Mala1234')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Contraseña incorrecta')
    expect(authService.iniciarSesion).toHaveBeenCalledWith({ correo: 'admin@epn.edu.ec', password: 'Mala1234' })
    expect(useAuthStore.getState().token).toBeNull()
  })

  test('muestra el error de correo no registrado del backend', async () => {
    authService.iniciarSesion.mockRejectedValue({ response: { data: { msg: 'Correo no registrado' } } })
    renderEn('/login', <Login />)

    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'admin@epn.edu.ec')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Correo no registrado')
  })

  test('rechaza correos no institucionales antes de llamar al backend', async () => {
    renderEn('/login', <Login />)

    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'admin@ejemplo.com')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByText('Usa tu correo institucional @epn.edu.ec')).toBeInTheDocument()
    expect(authService.iniciarSesion).not.toHaveBeenCalled()
  })
})

describe('Registro', () => {
  test('carga las facultades oficiales desde el servicio', async () => {
    renderEn('/registro', <Register />)
    expect(await screen.findByRole('option', { name: 'Escuela de Formación de Tecnólogos' })).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(10)
    expect(authService.obtenerFacultades).toHaveBeenCalled()
  })

  test('rechaza un correo no institucional antes de registrar la cuenta', async () => {
    renderEn('/registro', <Register />)
    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })

    await userEvent.type(screen.getByLabelText('Correo institucional'), 'juan@gmail.com')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByText('Usa tu correo institucional @epn.edu.ec')).toBeInTheDocument()
    expect(authService.registrarUsuario).not.toHaveBeenCalled()
  })

  test('envía los datos completos y redirige al login con el mensaje', async () => {
    authService.registrarUsuario.mockResolvedValue({ msg: 'Usuario registrado correctamente, ya puedes iniciar sesión' })
    renderEn('/registro', <Register />)

    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })
    await userEvent.type(screen.getByLabelText('Nombres'), 'Juan Carlos')
    await userEvent.type(screen.getByLabelText('Apellidos'), 'Pérez López')
    await userEvent.type(screen.getByLabelText('Cédula'), '17-1234-5675')
    await userEvent.type(screen.getByLabelText('Teléfono'), '0991234567')
    await userEvent.type(screen.getByLabelText('Correo institucional'), 'juan.perez@epn.edu.ec')
    await userEvent.selectOptions(screen.getByLabelText('Facultad'), 'FIS')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.type(screen.getByLabelText('Confirmar contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByRole('status')).toHaveTextContent('Usuario registrado correctamente')
    expect(authService.registrarUsuario).toHaveBeenCalledWith({
      nombres: 'Juan Carlos',
      apellidos: 'Pérez López',
      cedula: '1712345675',
      correo: 'juan.perez@epn.edu.ec',
      telefono: '0991234567',
      facultad: 'FIS',
      password: 'Clave1234',
    })
  })

  describe('Recuperar contraseña', () => {
    test('muestra el mensaje de confirmación sin exponer el token de desarrollo', async () => {
      authService.solicitarRecuperacion.mockResolvedValue({
        msg: 'Si el correo esta registrado, enviaremos un enlace de recuperacion',
        token: 'token-de-prueba',
      })
      renderEn('/recuperar-clave', <RecuperarClave />)

      await userEvent.type(screen.getByLabelText('Correo electrónico'), 'camachodeivid5678@gmail.com')
      await userEvent.click(screen.getByRole('button', { name: 'Solicitar recuperación' }))

      expect(await screen.findByRole('status')).toHaveTextContent('Si el correo esta registrado')
      expect(screen.queryByText(/Modo desarrollo/i)).not.toBeInTheDocument()
      expect(screen.queryByText('token-de-prueba')).not.toBeInTheDocument()
      expect(authService.solicitarRecuperacion).toHaveBeenCalledWith('camachodeivid5678@gmail.com')
    })
  })

  test('detecta contraseñas que no coinciden', async () => {
    renderEn('/registro', <Register />)
    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.type(screen.getByLabelText('Confirmar contraseña'), 'Clave9999')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByText('Las contraseñas no coinciden.')).toBeInTheDocument()
    expect(authService.registrarUsuario).not.toHaveBeenCalled()
  })

  test('limita todos los campos de registro a la longitud aceptada por la API', () => {
    renderEn('/registro', <Register />)
    expect(screen.getByLabelText('Nombres')).toHaveAttribute('maxLength', '50')
    expect(screen.getByLabelText('Apellidos')).toHaveAttribute('maxLength', '50')
    expect(screen.getByLabelText('Cédula')).toHaveAttribute('maxLength', '10')
    expect(screen.getByLabelText('Teléfono')).toHaveAttribute('maxLength', '10')
    expect(screen.getByLabelText('Correo institucional')).toHaveAttribute('maxLength', '100')
    expect(screen.getByLabelText('Contraseña')).toHaveAttribute('maxLength', '72')
    expect(screen.getByLabelText('Confirmar contraseña')).toHaveAttribute('maxLength', '72')
  })
})
