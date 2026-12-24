import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import DialogoComprobante from '../components/DialogoComprobante.jsx'
import ImagenRecurso from '../components/recursos/ImagenRecurso.jsx'
import SelectorSeccionesPenalizacion from '../components/SelectorSeccionesPenalizacion.jsx'
import {
  cabeceraTablaPanel,
  botonAccionPanel,
  subtituloPaginaPanel,
  tarjetaPanel,
  tituloPaginaPanel,
  tituloSeccionPanel,
} from '../components/dashboard/comunes.jsx'
import { iconos } from '../components/layout/iconos.jsx'
import { obtenerMensajeError } from '../services/authService.js'
import { consultarMisPenalizaciones } from '../services/penalizacionService.js'
import { useAuthStore } from '../store/authStore.js'
import { etiquetaTipoPenalizacion, tieneEstadoPenalizacion } from '../utils/penalizaciones.js'

const ETIQUETAS_ESTADO = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  pagada: 'Pagada',
  anulada: 'Anulada',
  parcial: 'Parcial',
}

const SECCIONES = [
  { id: 'detalle', etiqueta: 'Detalle' },
  { id: 'recurso', etiqueta: 'Recurso' },
  { id: 'comprobante', etiqueta: 'Comprobante' },
]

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
      <dd className="mt-1 break-words text-sm font-medium text-polirent-deep dark:text-white">{valor ?? '—'}</dd>
    </div>
  )
}

export default function DetallePenalizacionEstudiante() {
  const { id } = useParams()
  const { state } = useLocation()
  const usuario = useAuthStore((store) => store.usuario)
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
  const [seccionActiva, setSeccionActiva] = useState('detalle')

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
      <header className="space-y-4">
        <Link
          to="/penalizaciones"
          className="inline-flex items-center gap-2 text-sm font-semibold text-polirent-deep hover:text-polirent-cyan dark:text-slate-400 dark:hover:text-polirent-cyan"
        >
          <Icon size={18} className="rotate-180">{iconos.derecha}</Icon>
          Volver a mis penalizaciones
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className={tituloPaginaPanel}>Detalle de penalización</h1>
            <p className={subtituloPaginaPanel}>Este módulo te permite consultar el cálculo, estado y comprobantes relacionados con esta penalización.</p>
          </div>
          {penalizacion && (
            <SelectorSeccionesPenalizacion
              secciones={SECCIONES}
              activa={seccionActiva}
              onCambiar={setSeccionActiva}
              idBase="penalizacion-estudiante"
            />
          )}
        </div>
      </header>

      {mensajeExito && <Alerta tipo="exito">{mensajeExito}</Alerta>}
      {datos.cargando && <p role="status" className="text-sm text-slate-500 dark:text-slate-400">Cargando detalle…</p>}
      {datos.error && <Alerta>{datos.error}</Alerta>}

      {penalizacion && (
        <div
          id="penalizacion-estudiante-panel"
          role="tabpanel"
          aria-labelledby={`penalizacion-estudiante-tab-${seccionActiva}`}
          tabIndex={0}
          className="space-y-6 focus-visible:outline-2 focus-visible:outline-polirent-cyan"
        >
          {seccionActiva === 'detalle' && (
            <>
          <section aria-labelledby="titulo-detalle-penalizacion" className={`${tarjetaPanel} p-5 sm:p-7`}>
            <h2 id="titulo-detalle-penalizacion" className={tituloSeccionPanel}>Detalle de penalización</h2>
            <div className="mt-5">
              <h3 className="text-sm font-bold text-polirent-deep dark:text-slate-100">Datos del estudiante</h3>
              <dl className="mt-3 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                <DatoDetalle etiqueta="Estudiante" valor={[usuario?.nombres, usuario?.apellidos].filter(Boolean).join(' ') || 'No disponible'} />
                <DatoDetalle etiqueta="Correo" valor={usuario?.correo ?? 'No disponible'} />
                <DatoDetalle etiqueta="Cédula" valor={usuario?.cedula ?? 'No disponible'} />
              </dl>
            </div>
            <hr role="separator" className="my-5 border-polirent-cyan/20 dark:border-polirent-cyan/15" />
            <div>
              <h3 className="text-sm font-bold text-polirent-deep dark:text-slate-100">Datos de la penalización</h3>
              <dl className="mt-3 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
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
            </div>
          </section>

            </>
          )}

          {seccionActiva === 'recurso' && (
          <section aria-labelledby="titulo-recurso-penalizacion" className={`${tarjetaPanel} p-5 sm:p-7`}>
            <h2 id="titulo-recurso-penalizacion" className={tituloSeccionPanel}>Recurso asociado</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
              <ImagenRecurso recurso={recurso} className="h-48 w-full rounded-xl" />
              <dl className="grid content-start gap-4 sm:grid-cols-2">
                <DatoDetalle etiqueta="Recurso" valor={recurso?.nombre ?? 'Recurso eliminado'} />
                <DatoDetalle etiqueta="Precio del recurso" valor={Number(recurso?.precio) > 0 ? formatearMoneda(recurso.precio) : 'Sin precio registrado'} />
              </dl>
            </div>
          </section>
          )}

          {seccionActiva === 'comprobante' && <section aria-labelledby="titulo-comprobante-penalizacion" className={`${tarjetaPanel} p-5 sm:p-7`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="titulo-comprobante-penalizacion" className={tituloSeccionPanel}>Comprobante de pago</h2>
              {tieneEstadoPenalizacion(penalizacion, ['pendiente', 'en_revision']) && (
                <button
                  type="button"
                  onClick={() => setPenalizacionComprobante(penalizacion)}
                  className={botonAccionPanel}
                >
                  Subir comprobante
                </button>
              )}
            </div>
            {penalizacion.componentes?.length > 0 ? (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className={`text-xs font-bold ${cabeceraTablaPanel}`}>
                    <tr>
                      {['Concepto', 'Estado', 'Monto', 'Comprobante'].map((columna) => (
                        <th key={columna} scope="col" className="px-5 py-3">{columna}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {penalizacion.componentes.map((componente, indice) => (
                      <tr key={componente.idOriginal ?? `${componente.tipo}-${indice}`} className="text-slate-700 dark:text-slate-300">
                        <td className="px-5 py-3 font-semibold">{etiquetaTipoPenalizacion(componente)}</td>
                        <td className="px-5 py-3">{ETIQUETAS_ESTADO[componente.estado] ?? componente.estado}</td>
                        <td className="whitespace-nowrap px-5 py-3">{formatearMoneda(componente.monto)}</td>
                        <td className="max-w-64 px-5 py-3">
                          {componente.comprobante?.url ? (
                            <div className="space-y-1">
                              <a className="font-semibold text-polirent-deep underline dark:text-polirent-cyan" href={componente.comprobante.url} target="_blank" rel="noopener noreferrer">
                                Ver comprobante
                              </a>
                              <p className="text-xs">Método: {componente.comprobante.metodoPago === 'transferencia' ? 'Transferencia' : 'Depósito'}</p>
                              <p className="break-words text-xs">Referencia: {componente.comprobante.referencia || 'No indicada'}</p>
                              <p className="text-xs">Enviado: {formatearFechaHora(componente.comprobante.subidoEn)}</p>
                              <p className="break-words text-xs">Observaciones: {componente.comprobante.observaciones || 'No indicadas'}</p>
                            </div>
                          ) : 'No hay comprobante registrado.'}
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
            ) : penalizacion.comprobante?.url ? (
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
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                {penalizacion.motivoRechazoComprobante
                  ? `Comprobante rechazado: ${penalizacion.motivoRechazoComprobante}`
                  : 'No hay un comprobante registrado.'}
              </p>
            )}
          </section>}
        </div>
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
