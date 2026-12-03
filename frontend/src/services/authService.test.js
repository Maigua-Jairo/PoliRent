import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import { obtenerFacultades } from './authService.js'

afterEach(() => vi.restoreAllMocks())

describe('authService', () => {
  test('consulta la lista oficial de facultades', async () => {
    const facultades = [{ codigo: 'ESFOT', nombre: 'Escuela de Formación de Tecnólogos' }]
    const get = vi.spyOn(axiosClient, 'get').mockResolvedValue({ data: { facultades } })

    await expect(obtenerFacultades()).resolves.toEqual(facultades)
    expect(get).toHaveBeenCalledWith('/api/facultades')
  })
})
