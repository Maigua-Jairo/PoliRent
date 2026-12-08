import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import Icon from '../../components/Icon.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import { tarjeta } from '../../components/dashboard/comunes.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import { listarPenalizaciones } from '../../services/penalizacionService.js'
import { obtenerRecurso } from '../../services/recursoService.js'
import { buscarCategoria, buscarEstado } from '../../utils/recursos.jsx'

const ETIQUETAS_TIPO = {
  atraso: 'Atraso',
  danio: 'Daño',
  perdida: 'Pérdida',
}

const ETIQUETAS_ESTADO = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  pagada: 'Pagada',
  anulada: 'Anulada',
}

const TONOS_ESTADO = {
  pendiente: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  en_revision: 'bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300',
  pagada: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  anulada: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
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

const nombreUsuario = (usuario) =>
  [usuario?.nombres, usuario?.apellidos].filter(Boolean).join(' ') || 'Estudiante no disponible'

function DatoDetalle({ etiqueta, valor }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{etiqueta}</dt>
      <dd className="mt-1 break-words text-sm font-medium text-epn-900 dark:text-white">{valor ?? '—'}</dd>
    </div>
  )
}

export default function AdminPenalizacionDetalle() {
  const { id } = useParams()
  const { state } = useLocation()
  const penalizacionInicial = state?.penalizacion?._id === id ? state.penalizacion : null
  const [datos, setDatos] = useState({ cargando: true, error: '', penalizacion: null, recurso: null, errorRecurso: '' })

  useEffect(() => {
    const controlador = new AbortController()
    const { signal } = controlador

    const cargar = async () => {
      setDatos({ cargando: true, error: '', penalizacion: null, recurso: null, errorRecurso: '' })
      try {
        let penalizacion = penalizacionInicial
        if (!penalizacion) {
          const respuesta = await listarPenalizaciones({}, { signal })
          penalizacion = respuesta.penalizaciones?.find((item) => item._id === id) ?? null
        }

        if (!penalizacion) {
          if (!signal.aborted) {
            setDatos({
              cargando: false,
              error: 'No se encontró la penalización solicitada.',
              penalizacion: null,
              recurso: null,
              errorRecurso: '',
            })
          }
          return
        }

        let recurso = null
        let errorRecurso = ''
        if (penalizacion.recurso?._id) {
          try {
            recurso = await obtenerRecurso(penalizacion.recurso._id, { signal })
          } catch (error) {
            if (signal.aborted) return
            errorRecurso = obtenerMensajeError(error)
          }
        }

        if (!signal.aborted) {
          setDatos({ cargando: false, error: '', penalizacion, recurso, errorRecurso })
        }
      } catch (error) {
        if (!signal.aborted) {
          setDatos({
            cargando: false,
            error: obtenerMensajeError(error),
            penalizacion: null,
            recurso: null,
            errorRecurso: '',
          })
        }
      }
    }

    cargar()
    return () => controlador.abort()
  }, [id, penalizacionInicial])

  const penalizacion = datos.penalizacion
  const recursoBasico = penalizacion?.recurso && typeof penalizacion.recurso === 'object' ? penalizacion.recurso : null
  const recurso = datos.recurso ?? recursoBasico
  const usuario = penalizacion?.usuario

  return (
    <div className="mx-auto max-w-5xl space-y-6 motion-safe:animate-aparecer">
      <header className="space-y-2">
        <Link
          to="/admin/penalizaciones"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
        >
          <Icon size={18} className="rotate-180">{iconos.derecha}</Icon>
          Volver a penalizaciones
        </Link>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-epn-900 dark:text-white">Detalle de penalización</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Consulta la información completa de la penalización y del recurso.</p>
        </div>
      </header>

      {datos.cargando && (
        <p role="status" className="text-sm text-slate-500 dark:text-slate-400">Cargando detalle de la penalización…</p>
      )}
      {datos.error && <Alerta>{datos.error}</Alerta>}
      {datos.errorRecurso && (
        <Alerta>La información ampliada del recurso no está disponible: {datos.errorRecurso}</Alerta>
      )}

      {penalizacion && (
        <>
          <section aria-labelledby="titulo-detalle-penalizacion" className={`${tarjeta} p-5 sm:p-7`}>
            <h2 id="titulo-detalle-penalizacion" className="text-lg font-bold text-epn-900 dark:text-white">Información de la penalización</h2>
            <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              <DatoDetalle etiqueta="ID" valor={penalizacion._id} />
              <DatoDetalle etiqueta="Fecha de registro" valor={formatearFechaHora(penalizacion.fechaRegistro ?? penalizacion.createdAt)} />
              <DatoDetalle etiqueta="Última actualización" valor={formatearFechaHora(penalizacion.updatedAt)} />
              <DatoDetalle etiqueta="Estudiante" valor={nombreUsuario(usuario)} />
              <DatoDetalle etiqueta="Correo" valor={usuario?.correo ?? 'No disponible'} />
              <DatoDetalle etiqueta="Cédula" valor={usuario?.cedula ?? 'No disponible'} />
              <DatoDetalle etiqueta="Tipo" valor={ETIQUETAS_TIPO[penalizacion.tipo] ?? penalizacion.tipo} />
              <DatoDetalle etiqueta="Días de atraso" valor={penalizacion.diasAtraso ?? 'No aplica'} />
              <DatoDetalle etiqueta="Horas de atraso" valor={penalizacion.horasAtraso ?? 'No aplica'} />
              <DatoDetalle etiqueta="Monto" valor={formatearMoneda(penalizacion.monto)} />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Estado</dt>
                <dd className="mt-1">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${TONOS_ESTADO[penalizacion.estado] ?? TONOS_ESTADO.anulada}`}>
                    {ETIQUETAS_ESTADO[penalizacion.estado] ?? penalizacion.estado}
                  </span>
                </dd>
              </div>
              <DatoDetalle
                etiqueta="Pagada el"
                valor={penalizacion.fechaPago ? formatearFechaHora(penalizacion.fechaPago) : 'No registrada'}
              />
              <DatoDetalle etiqueta="Última revisión" valor={formatearFechaHora(penalizacion.fechaRevision)} />
              <DatoDetalle etiqueta="Motivo de anulación" valor={penalizacion.motivoAnulacion || 'No aplica'} />
              <DatoDetalle etiqueta="Motivo de rechazo del comprobante" valor={penalizacion.motivoRechazoComprobante || 'No aplica'} />
              <div className="sm:col-span-2 lg:col-span-3">
                <DatoDetalle etiqueta="Descripción de la penalización" valor={penalizacion.descripcion || 'Sin descripción'} />
              </div>
            </dl>
          </section>

          {penalizacion.comprobante && (
            <section aria-labelledby="titulo-detalle-comprobante" className={`${tarjeta} p-5 sm:p-7`}>
              <h2 id="titulo-detalle-comprobante" className="text-lg font-bold text-epn-900 dark:text-white">Comprobante de pago</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
                <a
                  href={penalizacion.comprobante.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir comprobante de pago en una pestaña nueva"
                  className="block overflow-hidden rounded-xl ring-1 ring-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:ring-slate-700"
                >
                  <img
                    src={penalizacion.comprobante.url}
                    alt={`Comprobante de pago de ${nombreUsuario(usuario)}`}
                    className="h-48 w-full object-cover"
                  />
                </a>
                <dl className="grid content-start gap-4 sm:grid-cols-2">
                  <DatoDetalle etiqueta="Referencia" valor={penalizacion.comprobante.referencia || 'No indicada'} />
                  <DatoDetalle
                    etiqueta="Método de pago"
                    valor={penalizacion.comprobante.metodoPago === 'transferencia'
                      ? 'Transferencia'
                      : 'Depósito'}
                  />
                  <DatoDetalle etiqueta="Enviado el" valor={formatearFechaHora(penalizacion.comprobante.subidoEn)} />
                  <div className="sm:col-span-2">
                    <DatoDetalle etiqueta="Observaciones" valor={penalizacion.comprobante.observaciones || 'Sin observaciones'} />
                  </div>
                </dl>
              </div>
            </section>
          )}

          {penalizacion.prestamo && (
            <section aria-labelledby="titulo-detalle-prestamo" className={`${tarjeta} p-5 sm:p-7`}>
              <h2 id="titulo-detalle-prestamo" className="text-lg font-bold text-epn-900 dark:text-white">Préstamo asociado</h2>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <DatoDetalle etiqueta="ID del préstamo" valor={penalizacion.prestamo._id ?? penalizacion.prestamo} />
                {typeof penalizacion.prestamo === 'object' && (
                  <>
                    <DatoDetalle etiqueta="Estado del préstamo" valor={penalizacion.prestamo.estado} />
                    <DatoDetalle etiqueta="Devolución programada" valor={formatearFechaHora(penalizacion.prestamo.fechaDevolucionProgramada)} />
                    <DatoDetalle etiqueta="Devolución registrada" valor={formatearFechaHora(penalizacion.prestamo.fechaDevolucionReal)} />
                    {penalizacion.prestamo.docenteReferencia && (
                      <>
                        <DatoDetalle etiqueta="Docente de referencia" valor={penalizacion.prestamo.docenteReferencia.nombre} />
                        <DatoDetalle etiqueta="Correo del docente" valor={penalizacion.prestamo.docenteReferencia.correo} />
                        <DatoDetalle etiqueta="Teléfono del docente" valor={penalizacion.prestamo.docenteReferencia.telefono || 'No indicado'} />
                      </>
                    )}
                  </>
                )}
              </dl>
            </section>
          )}

          <section aria-labelledby="titulo-detalle-recurso" className={`${tarjeta} p-5 sm:p-7`}>
            <h2 id="titulo-detalle-recurso" className="text-lg font-bold text-epn-900 dark:text-white">Recurso asociado</h2>
            {recurso ? (
              <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_1.2fr]">
                <ImagenRecurso recurso={recurso} className="h-64 w-full rounded-xl" />
                <div>
                  <h3 className="text-xl font-bold text-epn-900 dark:text-white">{recurso.nombre ?? 'Recurso sin nombre'}</h3>
                  <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                    <DatoDetalle etiqueta="Categoría" valor={buscarCategoria(recurso.categoria).etiqueta} />
                    <DatoDetalle etiqueta="Estado del recurso" valor={buscarEstado(recurso.estado).etiqueta} />
                    <DatoDetalle
                      etiqueta="Precio de reposición"
                      valor={Number(recurso.precio) > 0 ? formatearMoneda(recurso.precio) : 'Sin precio registrado'}
                    />
                    <DatoDetalle etiqueta="Etiquetas" valor={recurso.etiquetas?.length ? recurso.etiquetas.join(', ') : 'Sin etiquetas'} />
                    <div className="sm:col-span-2">
                      <DatoDetalle etiqueta="Descripción del recurso" valor={recurso.descripcion || 'Sin descripción'} />
                    </div>
                  </dl>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">El recurso asociado ya no está disponible.</p>
            )}
          </section>
        </>
      )}
    </div>
  )
}
