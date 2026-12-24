import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import FormularioRecurso from './FormularioRecurso.jsx'
import { actualizarRecurso, crearRecurso, obtenerRecurso } from '../../services/recursoService.js'

vi.mock('../../services/recursoService.js', () => ({
  actualizarRecurso: vi.fn(),
  crearRecurso: vi.fn(),
  obtenerRecurso: vi.fn(),
}))

const renderFormulario = (ruta = '/admin/recursos/nuevo') => render(
  <MemoryRouter initialEntries={[ruta]}>
    <Routes>
      <Route path="/admin/recursos/nuevo" element={<FormularioRecurso />} />
      <Route path="/admin/recursos/:id/editar" element={<FormularioRecurso />} />
      <Route path="/admin/recursos" element={<p>Gestión de recursos</p>} />
    </Routes>
  </MemoryRouter>,
)

const completarCamposMinimos = async (usuario) => {
  await usuario.type(screen.getByLabelText('Nombre'), 'Kit Arduino Uno')
  await usuario.selectOptions(screen.getByLabelText('Categoría'), 'tecnico')
}

beforeEach(() => {
  vi.clearAllMocks()
  crearRecurso.mockResolvedValue({ msg: 'Recurso registrado correctamente' })
  actualizarRecurso.mockResolvedValue({ msg: 'Recurso actualizado correctamente' })
})

describe('Formulario de recursos', () => {
  test('presenta el formulario de registro en una tarjeta modal', () => {
    renderFormulario()

    const dialogo = screen.getByRole('dialog', { name: 'Nuevo recurso' })
    expect(dialogo).toHaveAttribute('aria-modal', 'true')
    expect(dialogo).toHaveClass('max-w-3xl', 'shadow-2xl', 'overflow-y-auto')
    expect(dialogo.parentElement).toHaveClass('fixed', 'inset-0', 'lg:left-64')
  })

  test('cierra el formulario modal con Escape y vuelve a la gestión', async () => {
    const usuario = userEvent.setup()
    renderFormulario()

    await usuario.keyboard('{Escape}')

    expect(await screen.findByText('Gestión de recursos')).toBeInTheDocument()
  })

  test('limita el nombre a 30 caracteres mientras se escribe', async () => {
    const usuario = userEvent.setup()
    renderFormulario()
    const nombre = screen.getByLabelText('Nombre')

    await usuario.type(nombre, 'R'.repeat(85))

    expect(nombre).toHaveValue('R'.repeat(30))
    expect(screen.getByText('30/30 caracteres')).toBeInTheDocument()
  })

  test('envía precio y etiquetas normalizadas al crear un recurso', async () => {
    const usuario = userEvent.setup()
    renderFormulario()
    await completarCamposMinimos(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    const estado = screen.getByLabelText('Estado')
    expect(estado).toBeDisabled()
    expect(within(estado).getAllByRole('option')).toHaveLength(1)
    expect(estado).toHaveValue('disponible')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.type(screen.getByLabelText(/Descripción/), 'Recurso para prácticas')
    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '99.99')
    await usuario.type(screen.getByLabelText(/Etiquetas/), 'Robótica, Arduino')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    const imagen = new File(['imagen'], 'arduino.png', { type: 'image/png' })
    await usuario.upload(screen.getByLabelText('Seleccionar imagen'), imagen)
    await usuario.click(screen.getByRole('button', { name: 'Anterior' }))
    expect(screen.getByLabelText(/Descripción/)).toHaveValue('Recurso para prácticas')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Registrar recurso' }))

    expect(crearRecurso).toHaveBeenCalledWith(expect.objectContaining({
      nombre: 'Kit Arduino Uno',
      categoria: 'tecnico',
      estado: 'disponible',
      descripcion: 'Recurso para prácticas',
      cantidad: 1,
      precio: 99.99,
      etiquetas: ['Robótica', 'Arduino'],
      imagen,
    }))
    expect(await screen.findByText('Gestión de recursos')).toBeInTheDocument()
  })

  test('exige precio, etiquetas e imagen al registrar un recurso', async () => {
    const usuario = userEvent.setup()
    renderFormulario()
    await completarCamposMinimos(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))

    expect(await screen.findByText('El precio es obligatorio.')).toBeInTheDocument()
    expect(screen.getByText('Ingresa al menos una etiqueta.')).toBeInTheDocument()
    expect(crearRecurso).not.toHaveBeenCalled()

    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '12.5')
    await usuario.type(screen.getByLabelText(/Etiquetas/), 'arduino')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Registrar recurso' }))

    expect(await screen.findByText('Selecciona una imagen.')).toBeInTheDocument()
    expect(crearRecurso).not.toHaveBeenCalled()
  })

  test('valida descripción, precio y etiquetas antes de enviar', async () => {
    const usuario = userEvent.setup()
    renderFormulario()
    await completarCamposMinimos(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.type(screen.getByLabelText(/Descripción/), 'Corto')
    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '1.234')
    await usuario.type(screen.getByLabelText(/Etiquetas/), 'Robótica, robotica')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))

    expect(await screen.findByText('La descripción debe tener entre 10 y 500 caracteres, o dejarse vacía.')).toBeInTheDocument()
    expect(screen.getByText('El precio debe tener máximo 2 decimales.')).toBeInTheDocument()
    expect(screen.getByText('Las etiquetas no pueden repetirse.')).toBeInTheDocument()
    expect(screen.getByText('Detalles').closest('li')).toHaveAttribute('aria-current', 'step')
    expect(crearRecurso).not.toHaveBeenCalled()
  })

  test('muestra el error de nombre duplicado devuelto por el backend', async () => {
    const usuario = userEvent.setup()
    crearRecurso.mockRejectedValue({ response: { data: { msg: 'Ya existe un recurso con ese nombre' } } })
    renderFormulario()
    await completarCamposMinimos(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '25')
    await usuario.type(screen.getByLabelText(/Etiquetas/), 'proyector')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.upload(
      screen.getByLabelText('Seleccionar imagen'),
      new File(['imagen'], 'proyector.png', { type: 'image/png' }),
    )
    await usuario.click(screen.getByRole('button', { name: 'Registrar recurso' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Ya existe un recurso con ese nombre')
  })

  test('carga precio y etiquetas existentes y los actualiza al editar', async () => {
    const usuario = userEvent.setup()
    obtenerRecurso.mockResolvedValue({
      _id: 'recurso-1',
      nombre: 'Kit Arduino Uno',
      categoria: 'tecnico',
      estado: 'disponible',
      descripcion: 'Recurso para prácticas',
      cantidad: 3,
      precio: 45.25,
      etiquetas: ['robotica', 'arduino'],
    })
    renderFormulario('/admin/recursos/recurso-1/editar')

    expect(await screen.findByDisplayValue('45.25')).toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(screen.getByLabelText(/Etiquetas/)).toHaveValue('robotica, arduino')
    await usuario.clear(screen.getByLabelText(/Precio de reposición por unidad/))
    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '50.5')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(actualizarRecurso).toHaveBeenCalledWith('recurso-1', expect.objectContaining({
      precio: 50.5,
      etiquetas: ['robotica', 'arduino'],
      cantidad: 3,
    }))
    expect(await screen.findByText('Gestión de recursos')).toBeInTheDocument()
  })
})
