import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import DialogoComprobante from '../components/DialogoComprobante.jsx'
import ImagenRecurso from '../components/recursos/ImagenRecurso.jsx'
import { tarjeta } from '../components/dashboard/comunes.jsx'
import { iconos } from '../components/layout/iconos.jsx'
import { obtenerMensajeError } from '../services/authService.js'
import { consultarMisPenalizaciones } from '../services/penalizacionService.js'
import { etiquetaTipoPenalizacion, tieneEstadoPenalizacion } from '../utils/penalizaciones.js'

const ETIQUETAS_ESTADO = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  pagada: 'Pagada',
  anulada: 'Anulada',
  parcial: 'Parcial',
}

const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

const formatearFechaHora = (fecha) => {
  if (!fecha) return '—'
  const valor = new Date(fecha)
  return Number.isNaN(valor.getTime())
    ? '—'
    : new Intl.DateTimeFormat('es-EC', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'America/Guayaquil',
    }).format(valor)
}

function DatoDetalle({ etiqueta, valor }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{etiqueta}</dt>
      <dd className="mt-1 break-words text-sm font-medium text-epn-900 dark:text-white">{valor ?? '—'}</dd>
    </div>
  )
}

export default function DetallePenalizacionEstudiante() {
  const { id } = useParams()
  const { state } = useLocation()
  const coincideId = useCallback(
    (item) => item?._id === id || item?.componentes?.some((componente) => componente.idOriginal === id),
    [id],
  )
  const penalizacionInicial = coincideId(state?.penalizacion) ? state.penalizacion : null
  const [datos, setDatos] = useState({
    cargando: !penalizacionInicial,
    error: '',
    penalizacion: penalizacionInicial,
  })
  const [penalizacionComprobante, setPenalizacionComprobante] = useState(null)
  const [mensajeExito, setMensajeExito] = useState('')

  useEffect(() => {
    const controlador = new AbortController()
    if (penalizacionInicial) {
      return () => controlador.abort()
    }

    consultarMisPenalizaciones({}, { signal: controlador.signal })
      .then((respuesta) => {
        if (!controlador.signal.aborted) {
          const encontrada = respuesta.penalizaciones?.find(coincideId) ?? null
          setDatos({
            cargando: false,
            error: encontrada ? '' : 'No se encontró la penalización solicitada.',
            penalizacion: encontrada,
          })
        }
      })
      .catch((error) => {
        if (!controlador.signal.aborted) {
          setDatos({ cargando: false, error: obtenerMensajeError(error), penalizacion: null })
        }
      })

    return () => controlador.abort()
  }, [id, penalizacionInicial, coincideId])

  const penalizacion = datos.penalizacion
  const recurso = penalizacion?.recurso

  return (
    <div className="mx-auto max-w-5xl space-y-6 motion-safe:animate-aparecer">
      <header className="space-y-2">
        <Link
          to="/penalizaciones"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
        >
          <Icon size={18} className="rotate-180">{iconos.derecha}</Icon>
          Volver a mis penalizaciones
        </Link>
        <h1 className="text-3xl font-extrabold tracking-tight text-epn-900 dark:text-white">Detalle de penalización</h1>
      </header>

      {mensajeExito && <Alerta tipo="exito">{mensajeExito}</Alerta>}
      {datos.cargando && <p role="status" className="text-sm text-slate-500 dark:text-slate-400">Cargando detalle…</p>}
      {datos.error && <Alerta>{datos.error}</Alerta>}

      {penalizacion && (
        <>
          <section aria-labelledby="titulo-detalle-penalizacion" className={`${tarjeta} p-5 sm:p-7`}>
            <h2 id="titulo-detalle-penalizacion" className="text-lg font-bold text-epn-900 dark:text-white">Información completa</h2>
            <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              <DatoDetalle etiqueta="ID" valor={penalizacion._id} />
              <DatoDetalle etiqueta="Fecha de registro" valor={formatearFechaHora(penalizacion.fechaRegistro ?? penalizacion.createdAt)} />
              <DatoDetalle etiqueta="Tipo" valor={etiquetaTipoPenalizacion(penalizacion)} />
              <DatoDetalle etiqueta="Días de atraso" valor={penalizacion.diasAtraso ?? 'No aplica'} />
              <DatoDetalle etiqueta="Horas de atraso" valor={penalizacion.horasAtraso ?? 'No aplica'} />
              <DatoDetalle etiqueta="Monto" valor={formatearMoneda(penalizacion.monto)} />
              {penalizacion.componentes?.length > 0 && (
                <DatoDetalle etiqueta="Saldo pendiente o en revisión" valor={formatearMoneda(penalizacion.montoPendiente)} />
              )}
              <DatoDetalle etiqueta="Estado" valor={ETIQUETAS_ESTADO[penalizacion.estado] ?? penalizacion.estado} />
              <DatoDetalle etiqueta="Fecha de pago" valor={penalizacion.fechaPago ? formatearFechaHora(penalizacion.fechaPago) : 'No registrada'} />
              <DatoDetalle etiqueta="Motivo de anulación" valor={penalizacion.motivoAnulacion || 'No aplica'} />
              <DatoDetalle etiqueta="Motivo de rechazo del comprobante" valor={penalizacion.motivoRechazoComprobante || 'No aplica'} />
              <div className="sm:col-span-2 lg:col-span-3">
                <DatoDetalle etiqueta="Descripción" valor={penalizacion.descripcion || 'Sin descripción'} />
              </div>
            </dl>
          </section>

          {penalizacion.componentes?.length > 0 && (
            <section aria-labelledby="titulo-desglose-penalizacion" className={`${tarjeta} overflow-hidden`}>
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 id="titulo-desglose-penalizacion" className="text-lg font-bold text-epn-900 dark:text-white">Desglose por concepto</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Cada concepto conserva su estado y comprobante de forma independiente.
                    </p>
                  </div>
                  {tieneEstadoPenalizacion(penalizacion, ['pendiente', 'en_revision']) && (
                    <button
                      type="button"
                      onClick={() => setPenalizacionComprobante(penalizacion)}
                      className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                    >
                      Subir comprobante
                    </button>
                  )}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <tr>
                      {['Concepto', 'Descripción', 'Monto', 'Estado', 'Comprobante'].map((columna) => (
                        <th key={columna} scope="col" className="px-5 py-3">{columna}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {penalizacion.componentes.map((componente, indice) => (
                      <tr key={componente.idOriginal ?? `${componente.tipo}-${indice}`} className="text-slate-700 dark:text-slate-300">
                        <td className="px-5 py-3 font-semibold">{etiquetaTipoPenalizacion(componente)}</td>
                        <td className="px-5 py-3">{componente.descripcion || '—'}</td>
                        <td className="whitespace-nowrap px-5 py-3">{formatearMoneda(componente.monto)}</td>
                        <td className="px-5 py-3">{ETIQUETAS_ESTADO[componente.estado] ?? componente.estado}</td>
                        <td className="max-w-64 px-5 py-3">
                          {componente.comprobante?.url ? (
                            <div className="space-y-1">
                              <a className="font-semibold text-brand-700 underline dark:text-brand-300" href={componente.comprobante.url} target="_blank" rel="noopener noreferrer">
                                Ver comprobante
                              </a>
                              <p className="text-xs">Método: {componente.comprobante.metodoPago === 'transferencia' ? 'Transferencia' : 'Depósito'}</p>
                              <p className="break-words text-xs">Referencia: {componente.comprobante.referencia || 'No indicada'}</p>
                              <p className="text-xs">Enviado: {formatearFechaHora(componente.comprobante.subidoEn)}</p>
                              <p className="break-words text-xs">Observaciones: {componente.comprobante.observaciones || 'No indicadas'}</p>
                            </div>
                          ) : '—'}
                          {componente.motivoRechazoComprobante && (
                            <p className="mt-1 break-words text-xs text-amber-700 dark:text-amber-300">
                              Rechazado: {componente.motivoRechazoComprobante}
                            </p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section aria-labelledby="titulo-recurso-penalizacion" className={`${tarjeta} p-5 sm:p-7`}>
            <h2 id="titulo-recurso-penalizacion" className="text-lg font-bold text-epn-900 dark:text-white">Recurso asociado</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
              <ImagenRecurso recurso={recurso} className="h-48 w-full rounded-xl" />
              <dl className="grid content-start gap-4 sm:grid-cols-2">
                <DatoDetalle etiqueta="Recurso" valor={recurso?.nombre ?? 'Recurso eliminado'} />
                <DatoDetalle etiqueta="Precio del recurso" valor={Number(recurso?.precio) > 0 ? formatearMoneda(recurso.precio) : 'Sin precio registrado'} />
              </dl>
            </div>
          </section>

          {!penalizacion.componentes?.length && <section aria-labelledby="titulo-comprobante-penalizacion" className={`${tarjeta} p-5 sm:p-7`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="titulo-comprobante-penalizacion" className="text-lg font-bold text-epn-900 dark:text-white">Comprobante de pago</h2>
              {tieneEstadoPenalizacion(penalizacion, ['pendiente', 'en_revision']) && (
                <button
                  type="button"
                  onClick={() => setPenalizacionComprobante(penalizacion)}
                  className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  Subir comprobante
                </button>
              )}
            </div>
            {penalizacion.comprobante?.url ? (
              <div className="mt-5 grid gap-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
                <a
                  href={penalizacion.comprobante.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir comprobante de pago en una pestaña nueva"
                  className="block overflow-hidden rounded-xl ring-1 ring-slate-200 dark:ring-slate-700"
                >
                  <img
                    src={penalizacion.comprobante.url}
                    alt="Comprobante de pago"
                    className="h-48 w-full object-cover"
                  />
                </a>
                <dl className="grid content-start gap-4 sm:grid-cols-2">
                  <DatoDetalle etiqueta="Referencia" valor={penalizacion.comprobante.referencia || 'No indicada'} />
                  <DatoDetalle etiqueta="Método de pago" valor={penalizacion.comprobante.metodoPago === 'transferencia' ? 'Transferencia' : 'Depósito'} />
                  <DatoDetalle etiqueta="Enviado el" valor={formatearFechaHora(penalizacion.comprobante.subidoEn)} />
                  <div className="sm:col-span-2">
                    <DatoDetalle etiqueta="Observaciones" valor={penalizacion.comprobante.observaciones || 'Sin observaciones'} />
                  </div>
                </dl>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">No hay un comprobante registrado.</p>
            )}
          </section>}
        </>
      )}

      <DialogoComprobante
        penalizacion={penalizacionComprobante}
        onCerrar={() => setPenalizacionComprobante(null)}
        onExito={(mensaje) => {
          setMensajeExito(mensaje || 'Comprobante enviado para revisión')
          setPenalizacionComprobante(null)
          setDatos((actuales) => ({ ...actuales, cargando: true }))
          consultarMisPenalizaciones()
            .then((respuesta) => {
              const encontrada = respuesta.penalizaciones?.find(coincideId) ?? null
              setDatos({ cargando: false, error: '', penalizacion: encontrada })
            })
            .catch((error) => setDatos({ cargando: false, error: obtenerMensajeError(error), penalizacion }))
        }}
      />
    </div>
  )
}
