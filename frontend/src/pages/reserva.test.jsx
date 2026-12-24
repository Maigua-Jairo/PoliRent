import { beforeEach, describe, expect, test, vi } from 'vitest'
import { StrictMode } from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import DetalleRecurso from './DetalleRecurso.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as recursoService from '../services/recursoService.js'
import * as prestamoService from '../services/prestamoService.js'
import { aValorInput, sumarDias } from '../utils/prestamos.js'

vi.mock('../services/recursoService.js', () => ({ obtenerRecurso: vi.fn() }))
vi.mock('../services/prestamoService.js', () => ({
  listarMisPrestamos: vi.fn(),
  obtenerTerminosPrestamo: vi.fn(),
  solicitarPrestamo: vi.fn(),
}))

const usuario = { id: '1', nombres: 'Jairo', apellidos: 'Maigua', rol: 'estudiante' }
const microscopio = { _id: 'r9', nombre: 'Microscopio óptico', descripcion: 'Para laboratorio', categoria: 'academico', estado: 'disponible', cantidad: 3, cantidadDisponible: 3, precio: 125.5, imagen: '' }

function Destino() {
  const { state } = useLocation()
  return <p>Mis solicitudes: {state?.mensaje}</p>
}

const renderDetalle = (ruta = '/recursos/r9#solicitar', estricto = false) => {
  const pagina = (
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/recursos/:id" element={<DetalleRecurso />} />
        <Route path="/solicitudes" element={<Destino />} />
        <Route path="/login" element={<p>Login</p>} />
      </Routes>
    </MemoryRouter>
  )
  return render(estricto ? <StrictMode>{pagina}</StrictMode> : pagina)
}

const elegirFecha = (valor) => {
  const campo = screen.getByLabelText('Fecha de devolución')
  fireEvent.change(campo, { target: { value: valor } })
  fireEvent.blur(campo)
}

const abrirReserva = async () => {
  await userEvent.click(await screen.findByRole('button', { name: 'Realizar reserva' }))
}

const completarDocente = async (datos = {}) => {
  await userEvent.type(screen.getByLabelText('Nombre completo'), datos.nombre ?? 'Carlos Ruiz')
  await userEvent.type(screen.getByLabelText('Correo electrónico'), datos.correo ?? 'carlos.ruiz@epn.edu.ec')
  if (datos.telefono !== '') await userEvent.type(screen.getByLabelText('Teléfono'), datos.telefono ?? '0991234567')
}

const avanzar = () => userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))

const llegarATerminos = async () => {
  await abrirReserva()
  await completarDocente()
  await avanzar()
  elegirFecha(aValorInput(sumarDias(new Date(), 7)))
  await avanzar()
}

const llegarAConfirmacion = async () => {
  await llegarATerminos()
  await userEvent.type(screen.getByLabelText(/Motivo/), 'Prácticas de biología')
  await userEvent.click(screen.getByRole('checkbox', { name: 'Acepto los términos y condiciones del préstamo.' }))
  await avanzar()
}

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  recursoService.obtenerRecurso.mockResolvedValue(microscopio)
  prestamoService.listarMisPrestamos.mockResolvedValue({ prestamos: [] })
  prestamoService.obtenerTerminosPrestamo.mockResolvedValue({
    version: '1.0',
    tarifas: { atrasoPorDia: 5, danio: 20, perdida: 100, tope: 100 },
    horario: { inicio: '07:00', fin: '18:00' },
    maxSolicitudesActivas: 5,
    condiciones: [
      'Si el recurso se devuelve dañado o incompleto, pagarás el 20 % de su precio.',
      'La entrega y la devolución solo se realizan entre las 07:00 y las 18:00.',
    ],
  })
})

describe('Reserva desde el detalle del recurso (HU-008)', () => {
  test('un invitado debe iniciar sesión para reservar', async () => {
    renderDetalle()
    expect(await screen.findByText(/Inicia sesión con tu cuenta institucional o regístrate/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Iniciar sesión para reservar' })).toHaveAttribute('href', '/login')
    expect(screen.getByRole('link', { name: 'Registrarse' })).toHaveAttribute('href', '/registro')
    expect(screen.queryByLabelText('Fecha de devolución')).not.toBeInTheDocument()
  })

  test('centra la ficha y agrupa la imagen con la información y la reserva', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({
      ...microscopio,
      imagen: 'https://ejemplo.test/microscopio.jpg',
    })
    renderDetalle()

    const ficha = await screen.findByRole('article')
    const informacion = within(ficha).getByRole('region', { name: 'Información del recurso' })
    const imagen = within(informacion).getByRole('img', { name: microscopio.nombre })
    const reserva = within(ficha).getByRole('region', { name: 'Reserva del recurso' })

    expect(ficha).toHaveClass('mx-auto', 'max-w-5xl')
    expect(informacion).toContainElement(imagen)
    expect(imagen).toHaveClass('object-contain')
    expect(informacion).toHaveTextContent('Precio de reposición')
    expect(informacion).toHaveTextContent('$125,50')
    expect(ficha).toContainElement(reserva)
    expect(informacion).not.toContainElement(reserva)
  })

  test('permite ampliar y cerrar la imagen del recurso', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({
      ...microscopio,
      imagen: 'https://ejemplo.test/microscopio.jpg',
    })
    renderDetalle()

    await userEvent.click(await screen.findByRole('button', { name: 'Ampliar imagen de Microscopio óptico' }))
    const dialogo = await screen.findByRole('dialog', { name: 'Imagen ampliada de Microscopio óptico' })
    expect(within(dialogo).getByRole('img', { name: 'Imagen ampliada: Microscopio óptico' })).toHaveAttribute(
      'src',
      'https://ejemplo.test/microscopio.jpg',
    )

    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cerrar imagen ampliada' }))
    expect(screen.queryByRole('dialog', { name: 'Imagen ampliada de Microscopio óptico' })).not.toBeInTheDocument()
  })

  test('abre el diálogo de reserva con una imagen contenida y devuelve el foco al cerrarlo', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({
      ...microscopio,
      imagen: 'https://ejemplo.test/microscopio.jpg',
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    const activador = await screen.findByRole('button', { name: 'Realizar reserva' })
    await userEvent.click(activador)
    const dialogo = await screen.findByRole('dialog', { name: 'Realizar reserva' })
    const vistaPrevia = within(dialogo).getByRole('img', { name: microscopio.nombre })

    expect(vistaPrevia).toHaveClass('object-contain', 'h-20', 'w-28')
    expect(within(dialogo).queryByRole('button', { name: 'Cerrar' })).not.toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Realizar reserva' })).not.toBeInTheDocument()
    expect(activador).toHaveFocus()
  })

  test('permite solicitar mientras hay menos del máximo de solicitudes activas', async () => {
    prestamoService.listarMisPrestamos.mockResolvedValue({
      prestamos: [{
        _id: 'p-activo',
        estado: 'pendiente',
        recurso: { _id: 'otro-recurso', nombre: 'Laptop' },
      }],
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    expect(await screen.findByText('Tienes 1 de 5 solicitudes activas; puedes pedir 4 recursos más.')).toBeInTheDocument()
    await abrirReserva()
    expect(screen.getByRole('heading', { name: 'Solicitar préstamo' })).toHaveClass('text-polirent-cyan')
    expect(screen.getByLabelText('Nombre completo')).toHaveClass('focus:border-polirent-cyan')
    expect(screen.getByRole('navigation', { name: 'Progreso del formulario' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeInTheDocument()
  })

  test('bloquea una nueva solicitud al alcanzar el máximo de solicitudes activas', async () => {
    prestamoService.listarMisPrestamos.mockResolvedValue({
      prestamos: [1, 2, 3, 4, 5].map((numero) => ({
        _id: `p-activo-${numero}`,
        estado: numero === 5 ? 'entregado' : 'pendiente',
        recurso: { _id: `otro-${numero}`, nombre: `Recurso ${numero}` },
      })),
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(await screen.findByText(/Alcanzaste el máximo de 5 solicitudes activas/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver mis solicitudes activas' })).toHaveAttribute('href', '/solicitudes/p-activo-1')
    expect(screen.queryByRole('button', { name: 'Enviar solicitud' })).not.toBeInTheDocument()
  })

  test('permite volver a solicitar cuando las solicitudes anteriores ya finalizaron', async () => {
    prestamoService.listarMisPrestamos.mockResolvedValue({
      prestamos: [
        { _id: 'p-rechazado', estado: 'rechazado', recurso: { _id: 'r9', nombre: microscopio.nombre } },
        { _id: 'p-cancelado', estado: 'cancelado', recurso: { _id: 'r8', nombre: 'Laptop' } },
        { _id: 'p-devuelto', estado: 'devuelto', recurso: { _id: 'r7', nombre: 'Libro' } },
      ],
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(screen.getByLabelText('Nombre completo')).toBeInTheDocument()
  })

  test('no muestra la solicitud si falla la comprobación de préstamos y ofrece reintentar', async () => {
    prestamoService.listarMisPrestamos.mockRejectedValueOnce({
      response: { data: { msg: 'No se pudo consultar la lista' } },
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(await screen.findByText(/No pudimos verificar si tienes solicitudes activas\. No se pudo consultar la lista/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Enviar solicitud' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Reintentar verificación' })).toBeInTheDocument()
  })

  test('valida la fecha y envía la solicitud', async () => {
    prestamoService.solicitarPrestamo.mockResolvedValue({ msg: 'Solicitud de prestamo enviada correctamente' })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    await avanzar()
    expect(await screen.findByText('El nombre del docente es obligatorio.')).toBeInTheDocument()

    await completarDocente()
    await avanzar()
    await avanzar()
    expect(await screen.findByText('Elige la fecha de devolución.')).toBeInTheDocument()

    elegirFecha(aValorInput(sumarDias(new Date(), 31)))
    expect(screen.queryByText('El préstamo no puede superar los 30 días.')).not.toBeInTheDocument()

    elegirFecha(aValorInput(sumarDias(new Date(), 7)))
    await avanzar()
    await userEvent.type(screen.getByLabelText(/Motivo/), 'Prácticas de biología')
    expect(await screen.findByText(/Si el recurso se devuelve dañado/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('checkbox', { name: 'Acepto los términos y condiciones del préstamo.' }))
    await avanzar()
    expect(screen.getByRole('heading', { name: 'Confirma tu solicitud' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))

    expect(await screen.findByText('Mis solicitudes: Solicitud de prestamo enviada correctamente')).toBeInTheDocument()
    expect(prestamoService.solicitarPrestamo).toHaveBeenCalledWith({
      recursoId: 'r9',
      fechaDevolucion: expect.any(String),
      fechaRetiro: undefined,
      horaRetiro: undefined,
      horaDevolucion: undefined,
      cantidad: 1,
      motivoPrestamo: 'Prácticas de biología',
      aceptaTerminos: true,
      docenteReferencia: {
        nombre: 'Carlos Ruiz',
        correo: 'carlos.ruiz@epn.edu.ec',
        telefono: '0991234567',
      },
    })
  }, 10000)

  test('permite seleccionar horas fuera del horario mientras la restricción está desactivada', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    await completarDocente()
    await avanzar()
    const horaRetiro = screen.getByLabelText('Hora de retiro')
    const horaDevolucion = screen.getByLabelText('Hora de devolución')

    expect(horaRetiro).not.toHaveAttribute('min')
    expect(horaRetiro).not.toHaveAttribute('max')
    expect(horaDevolucion).not.toHaveAttribute('min')
    expect(horaDevolucion).not.toHaveAttribute('max')

    fireEvent.change(horaRetiro, { target: { value: '18:42' } })
    fireEvent.change(horaDevolucion, { target: { value: '19:42' } })
    expect(horaRetiro).toHaveValue('18:42')
    expect(horaDevolucion).toHaveValue('19:42')
    expect(screen.queryByText(/La hora de (retiro|devolución) debe estar entre/)).not.toBeInTheDocument()
  })

  test('muestra los términos después de la fecha y el motivo', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await llegarATerminos()
    expect(await screen.findByText(/Si el recurso se devuelve dañado/)).toBeInTheDocument()
    expect(screen.getByText('El recurso no puede salir del campus de la EPN y debe utilizarse únicamente dentro de sus instalaciones.'))
      .toBeInTheDocument()
    const fecha = screen.queryByLabelText('Fecha de devolución')
    const motivo = screen.getByLabelText(/Motivo/)
    const terminos = screen.getByRole('region', { name: 'Términos y condiciones' })

    expect(fecha.closest('[hidden]')).not.toBeNull()
    expect(motivo.compareDocumentPosition(terminos) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByText('Términos', { exact: true })).toBeInTheDocument()
    expect(screen.queryByText(/Horario de entrega y devolución:/)).not.toBeInTheDocument()
  })

  test('requiere datos válidos del docente y aceptar los términos', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    await userEvent.type(screen.getByLabelText('Nombre completo'), 'Jo')
    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'correo-invalido')
    await userEvent.type(screen.getByLabelText('Teléfono'), '123')
    await avanzar()

    expect(await screen.findByText('El nombre debe tener entre 3 y 100 caracteres.')).toBeInTheDocument()
    expect(screen.getByText('Ingresa un correo válido.')).toBeInTheDocument()
    expect(screen.getByText('El teléfono del docente no es válido.')).toBeInTheDocument()

    await userEvent.clear(screen.getByLabelText('Nombre completo'))
    await userEvent.clear(screen.getByLabelText('Correo electrónico'))
    await userEvent.clear(screen.getByLabelText('Teléfono'))
    await completarDocente()
    await avanzar()
    elegirFecha(aValorInput(sumarDias(new Date(), 7)))
    await avanzar()
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(await screen.findByText('Debes aceptar los términos y condiciones.')).toBeInTheDocument()
    expect(prestamoService.solicitarPrestamo).not.toHaveBeenCalled()
  })

  test('no permite solicitar si no se pudieron cargar los términos y permite reintentarlo', async () => {
    prestamoService.obtenerTerminosPrestamo
      .mockRejectedValueOnce({ response: { data: { msg: 'No se pudieron cargar los términos' } } })
      .mockResolvedValueOnce({
        version: '1.0',
        horario: { inicio: '07:00', fin: '18:00' },
        condiciones: ['Debes devolver el recurso en buen estado.'],
      })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

      await abrirReserva()
      expect(await screen.findByText('No se pudieron cargar los términos')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Enviar solicitud' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar carga' }))

      expect(await screen.findByLabelText('Nombre completo')).toBeInTheDocument()
      await completarDocente()
      await avanzar()
      elegirFecha(aValorInput(sumarDias(new Date(), 7)))
      await avanzar()
      expect(screen.getByText('Debes devolver el recurso en buen estado.')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Siguiente' })).toBeEnabled()
  })

  test('ignora la cancelación de términos al montar en modo estricto', async () => {
    let resolverTerminos
    prestamoService.obtenerTerminosPrestamo
      .mockImplementationOnce(({ signal }) => new Promise((_, reject) => {
        signal.addEventListener('abort', () => reject(Object.assign(new Error('Cancelado'), { code: 'ERR_CANCELED' })), { once: true })
      }))
      .mockImplementationOnce(() => new Promise((resolve) => {
        resolverTerminos = resolve
      }))
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle('/recursos/r9#solicitar', true)

    await abrirReserva()
    expect(await screen.findByText('Verificando tus solicitudes…')).toBeInTheDocument()
    expect(prestamoService.obtenerTerminosPrestamo).toHaveBeenCalledTimes(2)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    await act(async () => resolverTerminos({
      maxSolicitudesActivas: 5,
      condiciones: [],
      horario: { inicio: '07:00', fin: '18:00' },
    }))
    expect(await screen.findByRole('button', { name: 'Siguiente' })).toBeInTheDocument()
  })

  test('muestra el error del backend', async () => {
    prestamoService.solicitarPrestamo.mockRejectedValue({
      response: { data: { msg: 'Ya tienes una solicitud en revisión (Laptop). Cancélala o espera la respuesta antes de solicitar otro recurso' } },
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await llegarAConfirmacion()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(await screen.findByText('Ya tienes una solicitud en revisión (Laptop). Cancélala o espera la respuesta antes de solicitar otro recurso')).toBeInTheDocument()
  })

  test('un recurso prestado sí permite solicitar una fecha futura', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({ ...microscopio, estado: 'prestado' })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(screen.getByLabelText('Nombre completo')).toBeInTheDocument()
  })

  test('permite solicitar una fecha futura aunque no haya unidades libres ahora', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({ ...microscopio, cantidad: 3, cantidadDisponible: 0 })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(screen.getByLabelText('Nombre completo')).toBeInTheDocument()
    await completarDocente()
    await avanzar()
    expect(screen.getByLabelText('Cantidad de unidades')).toHaveAttribute('max', '3')
    expect(screen.getByText(/máximo 3 por solicitud/)).toBeInTheDocument()
  })

  test('un recurso en mantenimiento se identifica y no puede reservarse', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({ ...microscopio, estado: 'mantenimiento' })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    expect(await screen.findByText('Mantenimiento')).toBeInTheDocument()
    expect(screen.getByText(/no está disponible en este momento porque está en mantenimiento/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Enviar solicitud' })).not.toBeInTheDocument()
  })
})
