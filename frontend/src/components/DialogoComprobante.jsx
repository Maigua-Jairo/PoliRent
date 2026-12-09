import { useCallback, useRef, useState } from 'react'
import Alerta from './Alerta.jsx'
import DialogoConfirmacion from './DialogoConfirmacion.jsx'
import { obtenerMensajeError } from '../services/authService.js'
import { enviarComprobante } from '../services/penalizacionService.js'

const TIPOS_IMAGEN = ['image/jpeg', 'image/png', 'image/webp']
const TAMANO_MAXIMO = 2 * 1024 * 1024
const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

export default function DialogoComprobante({ penalizacion, onCerrar, onExito }) {
  const [archivo, setArchivo] = useState(null)
  const [metodoPago, setMetodoPago] = useState('deposito')
  const [observaciones, setObservaciones] = useState('')
  const [error, setError] = useState('')
  const [procesando, setProcesando] = useState(false)
  const inputArchivo = useRef(null)

  const cerrar = useCallback(() => {
    setArchivo(null)
    setMetodoPago('deposito')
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
    setProcesando(true)
    try {
      const respuesta = await enviarComprobante(penalizacion._id, {
        comprobante: archivo,
        metodoPago,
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
      <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-polirent-cyan/30 bg-polirent-cyan/5 px-4 py-3 dark:border-polirent-cyan/30 dark:bg-polirent-cyan/10">
        <span className="text-sm font-semibold text-polirent-deep dark:text-slate-200">
          Monto a depositar o transferir
        </span>
        <strong className="whitespace-nowrap text-lg text-polirent-deep dark:text-polirent-cyan">
          {formatearMoneda(penalizacion?.montoPendiente ?? penalizacion?.monto)}
        </strong>
      </div>
      {error && <Alerta className="mt-3">{error}</Alerta>}
      <div className="mt-4 space-y-4">
        <fieldset className="space-y-3">
          <legend className="mb-2 font-semibold text-polirent-cyan">
            Método de pago <span className="text-red-600">*</span>
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { valor: 'deposito', etiqueta: 'Depósito' },
              { valor: 'transferencia', etiqueta: 'Transferencia' },
            ].map((opcion) => (
              <label
                key={opcion.valor}
                className={`cursor-pointer rounded-xl border p-3 text-sm font-semibold transition ${
                  metodoPago === opcion.valor
                    ? 'border-polirent-cyan bg-polirent-cyan/10 text-polirent-deep ring-2 ring-polirent-cyan/15 dark:border-polirent-cyan dark:bg-polirent-cyan/10 dark:text-polirent-cyan'
                    : 'border-slate-200 text-slate-700 hover:border-polirent-cyan/50 dark:border-slate-700 dark:text-slate-200'
                }`}
              >
                <input
                  type="radio"
                  name="metodo-pago"
                  value={opcion.valor}
                  checked={metodoPago === opcion.valor}
                  onChange={() => setMetodoPago(opcion.valor)}
                  className="mr-2 accent-polirent-cyan"
                />
                {opcion.etiqueta}
              </label>
            ))}
          </div>
        </fieldset>

        {metodoPago === 'deposito' ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-800/60">
            <p className="font-bold text-polirent-cyan">Datos para depósito</p>
            <dl className="mt-2 grid gap-1 text-slate-600 dark:text-slate-300 sm:grid-cols-2">
              <dt className="font-semibold">Banco</dt>
              <dd>Banco Pichincha</dd>
              <dt className="font-semibold">Tipo de cuenta</dt>
              <dd>Ahorros</dd>
              <dt className="font-semibold">Número de cuenta</dt>
              <dd>2201234567</dd>
              <dt className="font-semibold">Titular</dt>
              <dd>PoliRent EPN</dd>
            </dl>
          </div>
        ) : (
          <div className="grid min-h-36 place-items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center dark:border-slate-700 dark:bg-slate-800/60">
            <div>
              <p className="font-bold text-epn-900 dark:text-white">QR para transferencia</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                El código QR estará disponible próximamente.
              </p>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="comprobante-pago" className="mb-1.5 block font-semibold text-polirent-cyan">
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
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-polirent-cyan/10 file:px-3 file:py-2 file:font-semibold file:text-polirent-deep hover:file:bg-polirent-cyan/20 dark:text-slate-300 dark:file:text-polirent-cyan"
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            JPG, PNG o WEBP; máximo 2 MB.
          </p>
        </div>
        <div>
          <label htmlFor="observaciones-comprobante" className="mb-1.5 block font-semibold text-polirent-cyan">
            Observaciones <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <textarea
            id="observaciones-comprobante"
            rows={3}
            value={observaciones}
            maxLength={200}
            onChange={(event) => setObservaciones(event.target.value)}
            className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <p className="mt-1 text-right text-xs text-slate-400">{observaciones.length}/200 caracteres</p>
        </div>
      </div>
    </DialogoConfirmacion>
  )
}
