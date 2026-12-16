import Penalizacion, {ESTADOS_DEUDA} from '../models/Penalizacion.js'
import Prestamo from '../models/Prestamo.js'
import {calcularPenalizacionAtraso} from './politicasHelper.js'
import {cantidadDe, retiroProgramado} from './disponibilidadHelper.js'
import {montoEnEstados, componentesDe} from './penalizacionCompuestaHelper.js'

const redondear = (x) => Math.round(x * 100) / 100
const sumar = (lista, campo) => redondear(lista.reduce((s, item) => s + (Number(item[campo]) || 0), 0))
const formatoDolares = (monto) => `$${(Number(monto) || 0).toFixed(2)}`

// condicion legible de cada concepto (para el asistente): danado, incompleto, perdida o atraso
const condicionConcepto = (c) => c.tipo === 'danio' ? (/incomplet/i.test(c.descripcion ?? '') ? 'incompleto' : 'dañado')
    : c.tipo === 'perdida' ? 'pérdida' : 'atraso'

// deuda del estudiante: penalizaciones pendientes y en revision (el comprobante aun no se confirma).
// total = las dos juntas (bloquean nuevas solicitudes); enRevision = la parte que el administrador esta verificando;
// detalle = cada concepto adeudado {recurso, tipo, monto, estado} (los compuestos se separan en sus componentes)
const deudaPenalizaciones = async (usuarioId) => {
    const deudas = await Penalizacion.find({usuario: usuarioId, estado: {$in: ESTADOS_DEUDA}})
        .populate('recurso', 'nombre')
        .select('monto estado componentes tipo descripcion recurso').lean()
    const detalle = deudas.flatMap(p => componentesDe(p)
        .filter(c => ['pendiente', 'en_revision'].includes(c.estado))
        .map(c => ({recurso: p.recurso?.nombre ?? 'Recurso eliminado', tipo: condicionConcepto(c), monto: redondear(Number(c.monto) || 0), estado: c.estado})))
    return {
        total: redondear(deudas.reduce((total, penalizacion) => total + montoEnEstados(penalizacion, ESTADOS_DEUDA), 0)),
        enRevision: redondear(deudas.reduce((total, penalizacion) => total + montoEnEstados(penalizacion, ['en_revision']), 0)),
        detalle
    }
}

// suma de lo que el estudiante adeuda (pendientes + en revision)
const totalPendiente = async (usuarioId) => (await deudaPenalizaciones(usuarioId)).total

// prestamos entregados con la fecha de devolucion vencida: el atraso se calcula al vuelo (no se guarda)
const atrasosEnCurso = async (usuarioId, ahora = new Date()) => {
    const vencidos = await Prestamo.find({usuario: usuarioId, estado: 'entregado', fechaDevolucion: {$lt: ahora}})
        .populate('recurso', 'nombre precio')
        .lean()
    return vencidos.map(p => {
        // misma funcion que la devolucion: por hora en prestamos del mismo dia y por la cantidad prestada
        const {dias, monto, tipoCalculo, horas} = calcularPenalizacionAtraso({
            fechaRetiro: retiroProgramado(p), fechaDevolucion: p.fechaDevolucion, fechaReal: ahora, precio: p.recurso?.precio, cantidad: cantidadDe(p)
        })
        return {
            prestamo: p._id,
            recurso: {
                _id: p.recurso?._id ?? null,
                nombre: p.recurso?.nombre ?? 'Recurso eliminado',
                precio: p.recurso?.precio ?? 0
            },
            cantidad: cantidadDe(p),
            diasAtraso: dias,
            horasAtraso: tipoCalculo === 'hora' ? horas : null,
            montoAcumulado: monto
        }
    })
}

// resumen de lo que debe el estudiante (lo usan GET /api/penalizaciones/mis y el asistente)
const resumenPenalizaciones = async (usuarioId, ahora = new Date()) => {
    const [deuda, atrasoEnCurso] = await Promise.all([deudaPenalizaciones(usuarioId), atrasosEnCurso(usuarioId, ahora)])
    return {totalAdeudado: deuda.total, totalEnRevision: deuda.enRevision, totalAtrasoEnCurso: sumar(atrasoEnCurso, 'montoAcumulado'), atrasoEnCurso,
        detalle: deuda.detalle}
}

export {redondear, sumar, formatoDolares, deudaPenalizaciones, totalPendiente, atrasosEnCurso, resumenPenalizaciones}
