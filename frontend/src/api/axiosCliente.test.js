import { beforeEach, describe, expect, test } from 'vitest'
import axiosClient from './axiosCliente.js'
import { useAuthStore } from '../store/authStore.js'

const rechazarRespuesta = axiosClient.interceptors.response.handlers[0].rejected

beforeEach(() => {
  useAuthStore.getState().cerrarSesion()
})

describe('interceptor de sesión', () => {
  test('no cierra la sesión por un 401 del login', async () => {
    useAuthStore.getState().iniciarSesion({
      token: 'token-anterior',
      usuario: { id: '1', rol: 'estudiante' },
    })
    const error = {
      config: { url: '/api/login', headers: { Authorization: 'Bearer token-anterior' } },
      response: { status: 401 },
    }

    await expect(rechazarRespuesta(error)).rejects.toBe(error)

    expect(useAuthStore.getState().token).toBe('token-anterior')
  })

  test('cierra la sesión por un 401 de una ruta autenticada', async () => {
    useAuthStore.getState().iniciarSesion({
      token: 'token-anterior',
      usuario: { id: '1', rol: 'estudiante' },
    })
    const error = {
      config: { url: '/api/perfil', headers: { Authorization: 'Bearer token-anterior' } },
      response: { status: 401 },
    }

    await expect(rechazarRespuesta(error)).rejects.toBe(error)

    expect(useAuthStore.getState().token).toBeNull()
  })
})
