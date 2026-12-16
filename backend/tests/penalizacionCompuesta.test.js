import {
    construirPenalizacionCompuesta,
    montoEnEstados,
    actualizarResumenCompuesto
} from '../src/helpers/penalizacionCompuestaHelper.js'
import {resumenPenalizaciones, recaudado} from '../src/helpers/metricasHelper.js'

const dosPenalizaciones = () => [
    {
        _id: 'pen-atraso',
        usuario: 'estudiante',
        prestamo: 'prestamo-1',
        recurso: 'recurso-1',
        tipo: 'atraso',
        monto: 0.13,
        horas: 1,
        descripcion: 'Atraso de 1 hora',
        estado: 'pendiente',
        createdAt: new Date('2026-12-07T16:00:00.000Z')
    },
    {
        _id: 'pen-perdida',
        usuario: 'estudiante',
        prestamo: 'prestamo-1',
        recurso: 'recurso-1',
        tipo: 'perdida',
        monto: 6.5,
        descripcion: 'Recurso perdido',
        estado: 'pagada',
        fechaPago: new Date('2026-12-08T16:00:00.000Z'),
        createdAt: new Date('2026-12-07T16:01:00.000Z')
    }
]

describe('penalizaciones compuestas', () => {
    test('unifica el historial sin perder ids, estado ni comprobantes de componentes', () => {
        const antiguas = dosPenalizaciones()
        antiguas[0].estado = 'en_revision'
        antiguas[0].comprobante = {url: 'https://ejemplo.test/comprobante.jpg', publicId: 'comprobante-antiguo'}

        const compuesta = construirPenalizacionCompuesta(antiguas)

        expect(compuesta).toMatchObject({
            _id: 'pen-atraso',
            tipo: 'compuesta',
            monto: 6.63,
            estado: 'parcial'
        })
        expect(compuesta.componentes).toHaveLength(2)
        expect(compuesta.componentes.map(componente => componente.idOriginal)).toEqual(['pen-atraso', 'pen-perdida'])
        expect(compuesta.componentes[0].comprobante.publicId).toBe('comprobante-antiguo')
        expect(montoEnEstados(compuesta, ['pendiente', 'en_revision'])).toBe(0.13)
        expect(montoEnEstados(compuesta, ['pagada'])).toBe(6.5)
    })

    test('recalcula estado y montos al cambiar el estado de un componente', () => {
        const compuesta = construirPenalizacionCompuesta(dosPenalizaciones())
        compuesta.componentes[0].estado = 'pagada'
        compuesta.componentes[0].fechaPago = new Date('2026-12-09T16:00:00.000Z')

        actualizarResumenCompuesto(compuesta)

        expect(compuesta.estado).toBe('pagada')
        expect(compuesta.fechaPago).toEqual(compuesta.componentes[0].fechaPago)
        expect(resumenPenalizaciones([compuesta]).pagadas).toEqual({cantidad: 1, monto: 6.63})
        expect(recaudado([compuesta]).total).toBe(6.63)
    })

    test('las metricas cuentan por componente, no mezclan tipo ni estado', () => {
        const compuesta = construirPenalizacionCompuesta(dosPenalizaciones())

        expect(resumenPenalizaciones([compuesta])).toMatchObject({
            pendientes: {cantidad: 1, monto: 0.13},
            pagadas: {cantidad: 1, monto: 6.5},
            parciales: {cantidad: 1},
            montoPorTipo: {atraso: 0.13, perdida: 6.5}
        })
        expect(recaudado([compuesta]).porTipo).toEqual([
            {tipo: 'perdida', cantidad: 1, monto: 6.5, porcentaje: 100}
        ])
    })
})
