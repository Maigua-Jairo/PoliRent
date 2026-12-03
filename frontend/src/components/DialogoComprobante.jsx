import { useCallback, useRef, useState } from 'react'
import Alerta from './Alerta.jsx'
import DialogoConfirmacion from './DialogoConfirmacion.jsx'
import { obtenerMensajeError } from '../services/authService.js'
import { enviarComprobante } from '../services/penalizacionService.js'

const TIPOS_IMAGEN = ['image/jpeg', 'image/png', 'image/webp']
const TAMANO_MAXIMO = 2 * 1024 * 1024

export default function DialogoComprobante({ penalizacion, onCerrar, onExito }) {
  const [archivo, setArchivo] = useState(null)
  const [referencia, setReferencia] = useState('')
  const [observaciones, setObservaciones] = useState('')
  const [error, setError] = useState('')
  const [procesando, setProcesando] = useState(false)
  const inputArchivo = useRef(null)

  const cerrar = useCallback(() => {
    setArchivo(null)
    setReferencia('')
    setObservaciones('')
    setError('')
    if (inputArchivo.current) inputArchivo.current.value = ''
    onCerrar()
  }, [onCerrar])

  const confirmar = async () => {
    setError('')
    if (!archivo) {
      setError('Adjunta el comprobante de pago')
      return
    }
    if (!TIPOS_IMAGEN.includes(archivo.type)) {
      setError('El comprobante debe ser una imagen JPG, PNG o WEBP')
      return
    }
    if (archivo.size > TAMANO_MAXIMO) {
      setError('El comprobante no puede superar 2 MB')
      return
    }
    const referenciaNormalizada = referencia.trim()
    if (referenciaNormalizada && (referenciaNormalizada.length < 3 || referenciaNormalizada.length > 50)) {
      setError('La referencia debe tener entre 3 y 50 caracteres')
      return
    }

    setProcesando(true)
    try {
      const respuesta = await enviarComprobante(penalizacion._id, {
        comprobante: archivo,
        referencia: referenciaNormalizada,
        observaciones: observaciones.trim(),
      })
      onExito(respuesta.msg)
      cerrar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setProcesando(false)
    }
  }

  return (
    <DialogoConfirmacion
      abierto={Boolean(penalizacion)}
      titulo="Enviar comprobante de pago"
      textoConfirmar="Enviar comprobante"
      textoCancelar="Cancelar"
      procesando={procesando}
      tonoConfirmar="principal"
      onConfirmar={confirmar}
      onCancelar={cerrar}
    >
      <p>
        Adjunta una foto legible del pago de <strong>{penalizacion?.recurso?.nombre ?? 'la penalización'}</strong>.
        El comprobante quedará en revisión hasta que la asociación confirme el pago.
      </p>
      {error && <Alerta className="mt-3">{error}</Alerta>}
      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="comprobante-pago" className="mb-1.5 block font-semibold text-epn-900 dark:text-slate-200">
            Comprobante <span className="text-red-600">*</span>
          </label>
          <input
            ref={inputArchivo}
            id="comprobante-pago"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => {
              setArchivo(event.target.files?.[0] ?? null)
              setError('')
            }}
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-500/10 file:px-3 file:py-2 file:font-semibold file:text-brand-700 hover:file:bg-brand-500/20 dark:text-slate-300 dark:file:text-brand-300"
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            JPG, PNG o WEBP; máximo 2 MB.
          </p>
        </div>
        <div>
          <label htmlFor="referencia-comprobante" className="mb-1.5 block font-semibold text-epn-900 dark:text-slate-200">
            Referencia <span className="font-normal text-slate-400">(opcional, 3–50 caracteres)</span>
          </label>
          <input
            id="referencia-comprobante"
            type="text"
            value={referencia}
            maxLength={50}
            onChange={(event) => setReferencia(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <div>
          <label htmlFor="observaciones-comprobante" className="mb-1.5 block font-semibold text-epn-900 dark:text-slate-200">
            Observaciones <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <textarea
            id="observaciones-comprobante"
            rows={3}
            value={observaciones}
            maxLength={200}
            onChange={(event) => setObservaciones(event.target.value)}
            className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <p className="mt-1 text-right text-xs text-slate-400">{observaciones.length}/200 caracteres</p>
        </div>
      </div>
    </DialogoConfirmacion>
  )
}
