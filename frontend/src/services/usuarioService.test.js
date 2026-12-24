import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import { eliminarUsuario, listarUsuarios } from './usuarioService.js'

afterEach(() => vi.restoreAllMocks())

describe('usuarioService', () => {
  test('consulta usuarios y omite filtros vacíos', async () => {
    const usuarios = [{ id: 'u1', nombres: 'Ana', rol: 'estudiante' }]
    const get = vi.spyOn(axiosClient, 'get').mockResolvedValue({ data: { total: 1, usuarios } })

    await expect(listarUsuarios({ rol: 'estudiante', buscar: '' })).resolves.toEqual({ total: 1, usuarios })
    expect(get).toHaveBeenCalledWith('/api/usuarios', { params: { rol: 'estudiante' }, signal: undefined })
  })

  test('elimina un usuario por su id', async () => {
    const eliminar = vi.spyOn(axiosClient, 'delete').mockResolvedValue({ data: { msg: 'Alumno eliminado correctamente' } })

    await expect(eliminarUsuario('u1')).resolves.toEqual({ msg: 'Alumno eliminado correctamente' })
    expect(eliminar).toHaveBeenCalledWith('/api/usuarios/u1')
  })
})
