import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import GestionRecursos from './GestionRecursos.jsx'
import useRecursos from '../../hooks/useRecursos.js'
import * as usuarioService from '../../services/usuarioService.js'

vi.mock('../../hooks/useRecursos.js', () => ({ default: vi.fn() }))
vi.mock('../../services/usuarioService.js', () => ({
  listarUsuarios: vi.fn(),
  eliminarUsuario: vi.fn(),
}))

beforeEach(() => {
  vi.clearAllMocks()
  useRecursos.mockReturnValue({ recursos: [], cargando: false, error: '', recargar: vi.fn() })
  usuarioService.listarUsuarios.mockResolvedValue({ total: 0, usuarios: [] })
  usuarioService.eliminarUsuario.mockResolvedValue({ msg: 'Alumno eliminado correctamente' })
})

const renderGestionRecursos = (initialEntries = ['/admin/recursos']) => render(
  <MemoryRouter initialEntries={initialEntries}>
    <GestionRecursos />
  </MemoryRouter>,
)

describe('Gestión de herramientas', () => {
  test('muestra la columna ID en la lista de recursos', () => {
    useRecursos.mockReturnValue({
      recursos: [{ _id: 'r1', nombre: 'Multímetro', categoria: 'tecnico', estado: 'disponible' }],
      cargando: false,
      error: '',
      recargar: vi.fn(),
    })
    renderGestionRecursos()

    expect(screen.getByText('ID')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('Categoría')).toHaveClass('text-center')
    expect(screen.getByText('Estado')).toHaveClass('text-center')
    expect(screen.getByText('Acciones')).toHaveClass('text-center')
    expect(screen.getByText('Técnico')).toHaveClass('text-center')
    const estado = screen.getByText('Disponible', { selector: 'span' })
    expect(estado.parentElement).toHaveClass('flex', 'justify-center')
    const encabezado = screen.getByText('Categoría').parentElement
    const fila = screen.getByRole('link', { name: 'Ver Multímetro' }).closest('li')
    expect(encabezado).toHaveClass('md:grid-cols-[6rem_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_8rem]')
    expect(fila).toHaveClass('md:grid-cols-[6rem_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_8rem]')
    const acciones = screen.getByRole('link', { name: 'Ver Multímetro' }).parentElement
    expect(acciones).toHaveClass('md:justify-center')
  })

  test('permite recorrer la lista con scroll y muestra el indicador de progreso', () => {
    const { container } = render(
      <MemoryRouter>
        <GestionRecursos />
      </MemoryRouter>,
    )

    const region = screen.getByRole('region', { name: 'Lista de herramientas' })
    expect(region).toHaveAttribute('tabindex', '0')
    expect(region).toHaveClass('max-h-[70vh]', 'overflow-y-auto', 'overflow-x-hidden', 'scroll-tabla')
    expect(container.querySelector('.scroll-progreso')).toBeInTheDocument()
  })

  test('elimina el filtro de categoría y lo excluye de la consulta', () => {
    renderGestionRecursos(['/admin/recursos?categoria=tecnico'])

    expect(screen.queryByRole('group', { name: 'Filtrar por categoría' })).not.toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Filtrar por estado' })).toBeInTheDocument()
    expect(useRecursos).toHaveBeenCalledWith({ categoria: '', estado: '', buscar: '' })
  })

  test('solo habilita eliminar para recursos disponibles', () => {
    useRecursos.mockReturnValue({
      recursos: [
        { _id: 'r1', nombre: 'Multímetro', categoria: 'tecnico', estado: 'disponible' },
        { _id: 'r2', nombre: 'Cámara', categoria: 'tecnico', estado: 'prestado' },
        { _id: 'r3', nombre: 'Proyector', categoria: 'tecnico', estado: 'mantenimiento' },
      ],
      cargando: false,
      error: '',
      recargar: vi.fn(),
    })
    renderGestionRecursos()

    expect(screen.getByRole('button', { name: 'Eliminar Multímetro' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Eliminar Cámara' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Eliminar Proyector' })).toBeDisabled()
  })

  test('consulta, filtra y elimina estudiantes desde la sección de usuarios', async () => {
    const usuario = userEvent.setup()
    const usuarios = [
      {
        id: 'u1',
        nombres: 'Ana',
        apellidos: 'Paz',
        correo: 'ana.paz@epn.edu.ec',
        cedula: '1712345678',
        telefono: '0991234567',
        facultad: 'Ciencias',
        rol: 'estudiante',
      },
      {
        id: 'u2',
        nombres: 'Jairo',
        apellidos: 'Maigua',
        correo: 'jairo@epn.edu.ec',
        cedula: '1712345679',
        telefono: '0991234568',
        facultad: null,
        rol: 'administrador',
      },
    ]
    usuarioService.listarUsuarios.mockImplementation(async ({ rol } = {}) => {
      const lista = rol ? usuarios.filter((persona) => persona.rol === rol) : usuarios
      return { total: lista.length, usuarios: lista }
    })
    renderGestionRecursos()

    await usuario.click(screen.getByRole('button', { name: 'Usuarios' }))
    const tabla = await screen.findByRole('table', { name: 'Usuarios registrados' })
    expect(within(tabla).getByText('Ana Paz')).toBeInTheDocument()
    expect(within(tabla).getByText('ana.paz@epn.edu.ec')).toBeInTheDocument()
    expect(within(tabla).getByText('1712345678')).toBeInTheDocument()
    expect(usuarioService.listarUsuarios).toHaveBeenCalledWith({}, expect.objectContaining({ signal: expect.anything() }))
    expect(screen.queryByRole('link', { name: 'Agregar recurso' })).not.toBeInTheDocument()

    const filaAdministrador = within(tabla).getByRole('row', { name: /Jairo Maigua/ })
    expect(within(filaAdministrador).queryByRole('button', { name: /Eliminar usuario/ })).not.toBeInTheDocument()

    const busqueda = screen.getByRole('searchbox', { name: 'Buscar usuarios' })
    await usuario.type(busqueda, 'ana')
    expect(within(tabla).queryByText('Jairo Maigua')).not.toBeInTheDocument()
    await usuario.clear(busqueda)

    await usuario.selectOptions(screen.getByRole('combobox', { name: 'Filtrar usuarios por rol' }), 'estudiante')
    await waitFor(() => {
      expect(usuarioService.listarUsuarios).toHaveBeenLastCalledWith(
        { rol: 'estudiante' },
        expect.objectContaining({ signal: expect.anything() }),
      )
      const tablaActualizada = screen.getByRole('table', { name: 'Usuarios registrados' })
      expect(within(tablaActualizada).queryByText('Jairo Maigua')).not.toBeInTheDocument()
    })
    const tablaEstudiantes = screen.getByRole('table', { name: 'Usuarios registrados' })
    await usuario.click(within(tablaEstudiantes).getByRole('button', { name: 'Eliminar usuario Ana Paz' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    expect(dialogo.getByText(/su historial de préstamos y notificaciones/)).toBeInTheDocument()
    await usuario.click(dialogo.getByRole('button', { name: 'Sí, eliminar usuario' }))

    expect(usuarioService.eliminarUsuario).toHaveBeenCalledWith('u1')
    expect(await screen.findByRole('status')).toHaveTextContent('Alumno eliminado correctamente')
    expect(within(tablaEstudiantes).queryByText('Ana Paz')).not.toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Recursos' }))
    expect(screen.getByRole('region', { name: 'Lista de herramientas' })).toBeInTheDocument()
  })

  test('muestra el error del backend y conserva el estudiante si no se puede eliminar', async () => {
    const usuario = userEvent.setup()
    usuarioService.listarUsuarios.mockResolvedValue({
      total: 1,
      usuarios: [{
        id: 'u1',
        nombres: 'Ana',
        apellidos: 'Paz',
        correo: 'ana.paz@epn.edu.ec',
        cedula: '1712345678',
        telefono: '0991234567',
        facultad: 'Ciencias',
        rol: 'estudiante',
      }],
    })
    usuarioService.eliminarUsuario.mockRejectedValue({
      response: { data: { msg: 'El alumno tiene recursos entregados sin devolver' } },
    })
    renderGestionRecursos()

    await usuario.click(screen.getByRole('button', { name: 'Usuarios' }))
    const tabla = await screen.findByRole('table', { name: 'Usuarios registrados' })
    await usuario.click(within(tabla).getByRole('button', { name: 'Eliminar usuario Ana Paz' }))
    await usuario.click(screen.getByRole('button', { name: 'Sí, eliminar usuario' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('El alumno tiene recursos entregados sin devolver')
    expect(within(tabla).getByText('Ana Paz')).toBeInTheDocument()
  })
})
