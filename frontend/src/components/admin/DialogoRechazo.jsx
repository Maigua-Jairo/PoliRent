import { useCallback, useState } from 'react'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import { rechazarPrestamo } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'

// Igual que validarRechazo en backend/src/middlewares/validationMiddleware.js
const MOTIVO_RECHAZO_MIN = 30
const MOTIVO_RECHAZO_MAX = 200
const normalizarMotivo = (valor) => valor.trim().replace(/\s+/g, ' ')
const validarMotivoRechazo = (valor) => {
  const texto = normalizarMotivo(valor)
  if (!texto) return 'El motivo de rechazo es obligatorio'
  if (texto.length < MOTIVO_RECHAZO_MIN || texto.length > MOTIVO_RECHAZO_MAX) {
    return `El motivo de rechazo debe tener entre ${MOTIVO_RECHAZO_MIN} y ${MOTIVO_RECHAZO_MAX} caracteres`
  }
  return ''
}

/* ---------- Rechaza una solicitud con motivo obligatorio; avisa con onResultado({ tipo, texto }) ---------- */
export default function DialogoRechazo({ prestamo, onCerrar, onResultado }) {
  const [motivo, setMotivo] = useState('')
  const [procesando, setProcesando] = useState(false)
  const [intentoConfirmar, setIntentoConfirmar] = useState(false)
  const errorMotivo = intentoConfirmar ? validarMotivoRechazo(motivo) : ''

  // estable: DialogoConfirmacion vuelve a enfocar su botón si cambia onCancelar
  const cerrar = useCallback(() => {
    setMotivo('')
    setIntentoConfirmar(false)
    onCerrar()
  }, [onCerrar])

  const confirmar = async () => {
    setIntentoConfirmar(true)
    if (validarMotivoRechazo(motivo)) return

    setProcesando(true)
    try {
      const respuesta = await rechazarPrestamo(prestamo._id, normalizarMotivo(motivo))
      onResultado({ tipo: 'exito', texto: respuesta.msg })
    } catch (e) {
      onResultado({ tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setProcesando(false)
      cerrar()
    }
  }

  return (
    <DialogoConfirmacion
      abierto={Boolean(prestamo)}
      titulo="Rechazar solicitud"
      textoConfirmar="Sí, rechazar"
      textoCancelar="Volver"
      procesando={procesando}
      onConfirmar={confirmar}
      onCancelar={cerrar}
    >
      <p>
        Vas a rechazar la solicitud de <strong className="text-slate-800 dark:text-slate-100">{prestamo?.recurso?.nombre ?? 'este recurso'}</strong>.
      </p>
      <label htmlFor="motivo-rechazo" className="mt-4 mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
        Motivo de rechazo <span className="font-normal text-slate-400">(obligatorio, lo verá el estudiante)</span>
      </label>
      <textarea
        id="motivo-rechazo"
        rows={3}
        value={motivo}
        maxLength={MOTIVO_RECHAZO_MAX}
        onChange={(e) => setMotivo(e.target.value)}
        aria-invalid={Boolean(errorMotivo)}
        aria-describedby={errorMotivo ? 'motivo-rechazo-error' : 'motivo-rechazo-ayuda'}
        className="w-full resize-y rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
      />
      {errorMotivo ? (
        <p id="motivo-rechazo-error" role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
          {errorMotivo}
        </p>
      ) : (
        <p id="motivo-rechazo-ayuda" className="mt-1 text-right text-xs text-slate-400">
          {normalizarMotivo(motivo).length}/{MOTIVO_RECHAZO_MAX} caracteres (mínimo {MOTIVO_RECHAZO_MIN})
        </p>
      )}
      {!errorMotivo && (
        <p className="sr-only" aria-live="polite">
          {normalizarMotivo(motivo).length} de {MOTIVO_RECHAZO_MAX} caracteres
        </p>
      )}
    </DialogoConfirmacion>
  )
}
