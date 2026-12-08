import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import {
  anularPenalizacion,
  consultarMisPenalizaciones,
  enviarComprobante,
  pagarPenalizacion,
  rechazarComprobante,
} from './penalizacionService.js'

afterEach(() => vi.restoreAllMocks())

describe('penalizacionService', () => {
  test('consulta las penalizaciones del estudiante y transmite estado y signal', async () => {
    const respuesta = { total: 1, totalAdeudado: 8, penalizaciones: [] }
    const signal = new AbortController().signal
    const get = vi.spyOn(axiosClient, 'get').mockResolvedValue({ data: respuesta })

    await expect(consultarMisPenalizaciones({ estado: 'pendiente' }, { signal })).resolves.toEqual(respuesta)
    expect(get).toHaveBeenCalledWith('/api/penalizaciones/mis', {
      params: { estado: 'pendiente' },
      signal,
    })
  })

  test('registra el pago de una penalización por id', async () => {
    const respuesta = { msg: 'Pago registrado correctamente' }
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: respuesta })

    await expect(pagarPenalizacion('penalizacion-1')).resolves.toEqual(respuesta)
    expect(put).toHaveBeenCalledWith('/api/penalizaciones/penalizacion-1/pagar')
  })

  test('envía el comprobante, la referencia y las observaciones como multipart/form-data', async () => {
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Comprobante enviado' } })
    const comprobante = new File(['imagen'], 'pago.png', { type: 'image/png' })

    await enviarComprobante('penalizacion-3', {
      comprobante,
      metodoPago: 'transferencia',
      referencia: 'TRX-123',
      observaciones: 'Transferencia del día',
    })

    const [url, datos, config] = put.mock.calls[0]
    expect(url).toBe('/api/penalizaciones/penalizacion-3/comprobante')
    expect(datos).toBeInstanceOf(FormData)
    expect(datos.get('comprobante')).toBe(comprobante)
    expect(datos.get('metodoPago')).toBe('transferencia')
    expect(datos.get('referencia')).toBe('TRX-123')
    expect(datos.get('observaciones')).toBe('Transferencia del día')
    expect(config.headers['Content-Type']).toBe('multipart/form-data')
  })

  test('envía motivoAnulacion al anular una penalización', async () => {
    const respuesta = { msg: 'Penalización anulada correctamente' }
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: respuesta })

    await expect(anularPenalizacion('penalizacion-2', 'Artículo repuesto')).resolves.toEqual(respuesta)
    expect(put).toHaveBeenCalledWith('/api/penalizaciones/penalizacion-2/anular', {
      motivoAnulacion: 'Artículo repuesto',
    })
  })

  test('envía motivoRechazoComprobante al rechazar un comprobante', async () => {
    const respuesta = { msg: 'Comprobante rechazado correctamente' }
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: respuesta })

    await expect(rechazarComprobante('penalizacion-4', 'La foto no se lee')).resolves.toEqual(respuesta)
    expect(put).toHaveBeenCalledWith('/api/penalizaciones/penalizacion-4/rechazar-comprobante', {
      motivoRechazoComprobante: 'La foto no se lee',
    })
  })
})
