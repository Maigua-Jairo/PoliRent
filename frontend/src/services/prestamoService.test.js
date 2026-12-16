import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import { cancelarPrestamo, rechazarPrestamo, registrarDevolucion, registrarEntrega, solicitarPrestamo } from './prestamoService.js'

afterEach(() => vi.restoreAllMocks())

describe('prestamoService', () => {
  test('envía el motivo obligatorio al cancelar una solicitud', async () => {
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Solicitud cancelada' } })
    await cancelarPrestamo('prestamo-1', 'Ya no necesito retirar el recurso')
    expect(put).toHaveBeenCalledWith('/api/prestamos/prestamo-1/cancelar', {
      motivoCancelacion: 'Ya no necesito retirar el recurso',
    })
  })
  test('envía motivoPrestamo al solicitar y motivoRechazo al rechazar', async () => {
    const post = vi.spyOn(axiosClient, 'post').mockResolvedValue({ data: { prestamo: { _id: 'prestamo-1' } } })
    await solicitarPrestamo({
      recursoId: 'recurso-1',
      fechaDevolucion: '2026-12-10',
      fechaRetiro: '2026-12-02',
      horaRetiro: '10:30',
      horaDevolucion: '16:00',
      motivoPrestamo: 'Proyecto de laboratorio',
      aceptaTerminos: true,
      docenteReferencia: { nombre: 'Carlos Ruiz', correo: 'carlos@epn.edu.ec' },
    })
    expect(post).toHaveBeenCalledWith('/api/prestamos', expect.objectContaining({
      motivoPrestamo: 'Proyecto de laboratorio',
      fechaRetiro: '2026-12-02',
      horaRetiro: '10:30',
      horaDevolucion: '16:00',
    }))

    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Solicitud rechazada' } })
    await rechazarPrestamo('prestamo-1', 'El recurso no está disponible para esta solicitud')
    expect(put).toHaveBeenCalledWith('/api/prestamos/prestamo-1/rechazar', {
      motivoRechazo: 'El recurso no está disponible para esta solicitud',
    })
  })

  test('envía evidencia de entrega como multipart/form-data', async () => {
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Entrega registrada' } })
    const evidencia = new File(['foto'], 'evidencia.png', { type: 'image/png' })

    await registrarEntrega('prestamo-1', {
      responsable: 'María López',
      observaciones: 'Se entrega con estuche',
      condicion: 'bueno',
      evidencia,
    })

    const [url, datos, config] = put.mock.calls[0]
    expect(url).toBe('/api/prestamos/prestamo-1/entregar')
    expect(datos).toBeInstanceOf(FormData)
    expect(datos.get('responsable')).toBe('María López')
    expect(datos.get('observaciones')).toBe('Se entrega con estuche')
    expect(datos.get('condicion')).toBe('bueno')
    expect(datos.get('evidencia')).toBeInstanceOf(File)
    expect(config.headers['Content-Type']).toBe('multipart/form-data')
  })

  test('envía condición y evidencia de devolución como multipart/form-data', async () => {
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Devolución registrada' } })
    const evidencia = new File(['foto'], 'danio.jpg', { type: 'image/jpeg' })

    await registrarDevolucion('prestamo-2', {
      responsable: 'María López',
      observaciones: 'Carcasa agrietada',
      condicion: 'danado',
      evidencia,
    })

    const [url, datos, config] = put.mock.calls[0]
    expect(url).toBe('/api/prestamos/prestamo-2/devolver')
    expect(datos).toBeInstanceOf(FormData)
    expect(datos.get('responsable')).toBe('María López')
    expect(datos.get('observaciones')).toBe('Carcasa agrietada')
    expect(datos.get('condicion')).toBe('danado')
    expect(datos.get('evidencia')).toBeInstanceOf(File)
    expect(config.headers['Content-Type']).toBe('multipart/form-data')
  })
})
