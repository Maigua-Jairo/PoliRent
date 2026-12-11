import { useCallback, useState } from 'react'
import Alerta from '../Alerta.jsx'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import IndicadorPasos from '../IndicadorPasos.jsx'
import { registrarDevolucion } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import { buscarEstado, TAMANO_MAXIMO_IMAGEN, TIPOS_IMAGEN } from '../../utils/recursos.jsx'

const LIMITE_OBSERVACIONES = 300
const CONDICIONES = [
  { valor: 'bueno', etiqueta: 'Bueno' },
  { valor: 'danado', etiqueta: 'Dañado' },
  { valor: 'incompleto', etiqueta: 'Incompleto' },
  { valor: 'perdido', etiqueta: 'Perdido' },
]
const PASOS_MOVIMIENTO = ['Condición', 'Responsable', 'Observaciones', 'Evidencia']

export default function DialogoDevolucion({ prestamo, onCerrar, onResultado, onRecargar }) {
  const [responsable, setResponsable] = useState('')
  const [observaciones, setObservaciones] = useState('')
  const [condicion, setCondicion] = useState('bueno')
  const [evidencia, setEvidencia] = useState(null)
  const [error, setError] = useState('')
  const [procesando, setProcesando] = useState(false)
  const [paso, setPaso] = useState(1)

  const cerrar = useCallback(() => {
    setResponsable('')
    setObservaciones('')
    setCondicion('bueno')
    setEvidencia(null)
    setError('')
    setPaso(1)
    onCerrar()
  }, [onCerrar])

  const elegirEvidencia = (event) => {
    const archivo = event.target.files?.[0]
    if (!archivo) {
      setEvidencia(null)
      return
    }
    if (!TIPOS_IMAGEN.includes(archivo.type)) {
      setEvidencia(null)
      setError('La evidencia debe ser una imagen JPG, PNG o WEBP.')
      event.target.value = ''
      return
    }
    if (archivo.size > TAMANO_MAXIMO_IMAGEN) {
      setEvidencia(null)
      setError('La evidencia no debe superar los 2 MB.')
      event.target.value = ''
      return
    }
    setEvidencia(archivo)
    setError('')
  }

  const avanzarPaso = () => {
    if (paso === 2) {
      const nombreResponsable = responsable.trim()
      if (!nombreResponsable) {
        setError('El responsable es obligatorio.')
        return
      }
      if (nombreResponsable.length < 3 || nombreResponsable.length > 100) {
        setError('El responsable debe tener entre 3 y 100 caracteres.')
        return
      }
    }
    if (paso === 3) {
      const detalle = observaciones.trim()
      if (!detalle) {
        setError('Las observaciones son obligatorias.')
        return
      }
      if (detalle.length > LIMITE_OBSERVACIONES) {
        setError(`Las observaciones no deben superar los ${LIMITE_OBSERVACIONES} caracteres.`)
        return
      }
    }
    setError('')
    setPaso((actual) => actual + 1)
  }

  const confirmar = async () => {
    if (paso < PASOS_MOVIMIENTO.length) {
      avanzarPaso()
      return
    }

    const nombreResponsable = responsable.trim()
    const detalle = observaciones.trim()
    if (!evidencia) {
      setError('Adjunta una foto de evidencia de la devolución.')
      return
    }

    setError('')
    setProcesando(true)
    try {
      const respuesta = await registrarDevolucion(prestamo._id, {
        responsable: nombreResponsable,
        observaciones: detalle,
        condicion,
        evidencia,
      })
      const detalles = []
      if (respuesta.recurso?.estado) {
        detalles.push(`Estado del recurso: ${buscarEstado(respuesta.recurso.estado).etiqueta}.`)
      }
      if (respuesta.totalPenalizado > 0) {
        detalles.push(`Total penalizado: ${new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(respuesta.totalPenalizado)}.`)
      }
      if (respuesta.penalizaciones?.length) {
        for (const penalizacion of respuesta.penalizaciones) {
          const monto = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(penalizacion.monto)
          detalles.push(`${penalizacion.descripcion ?? penalizacion.tipo}: ${monto}.`)
        }
      }
      if (respuesta.advertencias?.length) detalles.push(...respuesta.advertencias)
      onResultado({ tipo: 'exito', texto: [respuesta.msg, ...detalles].join(' ') })
      onRecargar()
      cerrar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setProcesando(false)
    }
  }

  return (
    <DialogoConfirmacion
      abierto={Boolean(prestamo)}
      titulo="Registrar devolución"
      rol="dialog"
      excluirBarraLateral
      textoConfirmar={paso === PASOS_MOVIMIENTO.length ? 'Registrar devolución' : 'Siguiente'}
      textoCancelar="Cancelar"
      textoAnterior="Anterior"
      procesando={procesando}
      tonoConfirmar="principal"
      onConfirmar={confirmar}
      onAnterior={paso > 1 ? () => {
        setError('')
        setPaso((actual) => actual - 1)
      } : undefined}
      onCancelar={cerrar}
    >
      <div className="space-y-4">
        <p>
          Registrar la devolución de <strong className="text-slate-800 dark:text-slate-100">{prestamo?.recurso?.nombre ?? 'este recurso'}</strong>
          {' '}por {prestamo?.usuario?.nombres ?? 'el estudiante'}.
        </p>
        <IndicadorPasos pasos={PASOS_MOVIMIENTO} actual={paso} />
        <Alerta>{error}</Alerta>
        <div hidden={paso !== 1} className="space-y-4">
          <label htmlFor="condicion-devolucion" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Condición del recurso <span className="text-red-600">*</span>
          </label>
          <select
            id="condicion-devolucion"
            value={condicion}
            onChange={(event) => {
              setCondicion(event.target.value)
              setError('')
            }}
            className="w-full rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
          >
            {CONDICIONES.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>{opcion.etiqueta}</option>
            ))}
          </select>
        </div>
        <div hidden={paso !== 2} className="space-y-4">
          <label htmlFor="responsable-devolucion" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Responsable <span className="text-red-600">*</span>
          </label>
          <input
            id="responsable-devolucion"
            type="text"
            value={responsable}
            maxLength={100}
            required
            onChange={(event) => {
              setResponsable(event.target.value)
              setError('')
            }}
            placeholder="Por defecto, tu nombre de administrador"
            className="w-full rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <div hidden={paso !== 3} className="space-y-4">
          <label htmlFor="observaciones-devolucion" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Observaciones <span className="text-red-600">*</span>
          </label>
          <textarea
            id="observaciones-devolucion"
            rows={3}
            value={observaciones}
            maxLength={LIMITE_OBSERVACIONES}
            required
            onChange={(event) => {
              setObservaciones(event.target.value)
              setError('')
            }}
            className="w-full resize-y rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
          />
          <p className="mt-1 text-right text-xs text-slate-400">{observaciones.length}/{LIMITE_OBSERVACIONES}</p>
        </div>
        <div hidden={paso !== 4} className="space-y-4">
          <label htmlFor="evidencia-devolucion" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Foto de evidencia <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="evidencia-devolucion"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={elegirEvidencia}
            required
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-polirent-cyan/10 file:px-3 file:py-2 file:font-semibold file:text-polirent-deep hover:file:bg-polirent-cyan/20 dark:text-slate-300 dark:file:text-polirent-cyan"
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Formatos JPG, PNG o WEBP; máximo 2 MB. {evidencia?.name}
          </p>
        </div>
      </div>
    </DialogoConfirmacion>
  )
}
