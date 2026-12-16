import { useState } from 'react'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import { cancelarPrestamo } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'

/* ---------- Confirma y cancela una solicitud; avisa el resultado con onResultado({ tipo, texto }) ---------- */
export default function DialogoCancelarPrestamo({ prestamo, onCerrar, onResultado }) {
  const [cancelando, setCancelando] = useState(false)
  const [motivo, setMotivo] = useState('')
  const motivoValido = motivo.trim().length >= 10 && motivo.trim().length <= 200


  const confirmar = async () => {
    setCancelando(true)
    try {
      if (!motivoValido) return
      const respuesta = await cancelarPrestamo(prestamo._id, motivo.trim())
      onResultado({ tipo: 'exito', texto: respuesta.msg, prestamo: respuesta.prestamo })
    } catch (e) {
      onResultado({ tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setCancelando(false)
      onCerrar()
    }
  }

  return (
    <DialogoConfirmacion
      abierto={Boolean(prestamo)}
      titulo="Cancelar solicitud"
      textoConfirmar="Sí, cancelar"
      textoCancelar="Volver"
      tonoConfirmar="principal"
      procesando={cancelando}
      confirmarDeshabilitado={!motivoValido || cancelando}
      onConfirmar={confirmar}
      onCancelar={onCerrar}
    >
      <p>
        ¿Seguro que deseas cancelar tu solicitud de{' '}
        <strong className="text-slate-800 dark:text-slate-100">{prestamo?.recurso?.nombre ?? 'este recurso'}</strong>?
        Esta acción no se puede deshacer.
      </p>
      <label htmlFor="motivo-cancelacion" className="mt-4 mb-1.5 block font-semibold text-polirent-cyan">
        Motivo de cancelación
      </label>
      <textarea
        id="motivo-cancelacion"
        rows={3}
        maxLength={200}
        value={motivo}
        onChange={(evento) => setMotivo(evento.target.value)}
        className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />
      <p className="mt-1 text-right text-xs text-slate-400">{motivo.trim().length}/200 (mínimo 10 caracteres)</p>
    </DialogoConfirmacion>
  )
}
