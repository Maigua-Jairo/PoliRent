import { useLocation, useParams, Link } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import Icon from '../../components/Icon.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import {
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
  tituloSeccionAdmin,
} from '../../components/dashboard/comunes.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'

const ETIQUETAS_CONDICION = {
  bueno: 'Bueno',
  danado: 'Dañado',
  incompleto: 'Incompleto',
  perdido: 'Perdido',
}

const nombreUsuario = (usuario) =>
  [usuario?.nombres, usuario?.apellidos].filter(Boolean).join(' ') || 'Estudiante no disponible'

const formatearFechaHora = (fecha) => {
  if (!fecha) return 'No registrada'
  const valor = new Date(fecha)
  return Number.isNaN(valor.getTime())
    ? 'No registrada'
    : new Intl.DateTimeFormat('es-EC', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'America/Guayaquil',
    }).format(valor)
}

function DatoDetalle({ etiqueta, valor }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{etiqueta}</dt>
      <dd className="mt-1 break-words text-sm font-semibold text-polirent-deep dark:text-slate-100">{valor ?? '—'}</dd>
    </div>
  )
}

export default function AdminEntregaDetalle() {
  const { id } = useParams()
  const location = useLocation()
  const { cargando, error, prestamos } = useDashboardAdmin()
  const prestamoEstado = location.state?.prestamo
  const prestamo = prestamoEstado?._id === id ? prestamoEstado : prestamos.find((item) => item._id === id)
  const tipoMovimiento = location.state?.tipoMovimiento
    ?? (prestamo?.estado === 'devuelto' ? 'devolucion' : 'entrega')

  if (cargando) {
    return <div className="motion-safe:animate-aparecer"><div className={`${tarjetaAdmin} h-40 animate-pulse`} /></div>
  }

  if (!prestamo) {
    return (
      <div className="space-y-4">
        <Alerta>{error || 'No encontramos el movimiento solicitado.'}</Alerta>
        <Link to="/admin/entrega" className="inline-flex items-center gap-2 text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
          Volver a entrega y devolución
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4 motion-safe:animate-aparecer">
      <nav aria-label="Ruta de navegación" className="flex items-center gap-2 text-sm">
        <Link to="/admin/entrega" className="font-semibold text-slate-600 hover:text-polirent-deep hover:underline dark:text-slate-400 dark:hover:text-polirent-cyan">
          Entrega y devolución
        </Link>
        <Icon size={14} className="text-slate-400">{iconos.derecha}</Icon>
        <span className="font-semibold text-polirent-deep dark:text-white" aria-current="page">Detalle</span>
      </nav>
      <div>
      <h1 className={tituloPaginaAdmin}>
        Detalle de {tipoMovimiento === 'entrega' ? 'entrega' : 'devolución'}
      </h1>
      <p className={subtituloPaginaAdmin}>Este módulo te permite consultar el préstamo, sus responsables y las evidencias del movimiento.</p>
      </div>
      <article className={`${tarjetaAdmin} overflow-hidden`}>
        <header className="flex flex-col gap-4 border-b border-polirent-cyan/20 p-5 sm:flex-row sm:items-center sm:p-6 dark:border-polirent-cyan/15">
          <ImagenRecurso recurso={prestamo.recurso} tamanoIcono={34} className="h-28 w-36 shrink-0 rounded-xl" />
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-polirent-cyan dark:text-polirent-cyan">
              {prestamo.recurso?.nombre ?? 'Recurso eliminado'}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {nombreUsuario(prestamo.usuario)}
            </p>
            <span className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
              tipoMovimiento === 'devolucion'
                ? prestamo.estado === 'devuelto'
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                : 'bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300'
            }`}>
              {tipoMovimiento === 'devolucion'
                ? prestamo.estado === 'devuelto' ? 'Devuelto' : 'Pendiente de devolución'
                : prestamo.estado === 'entregado' || prestamo.estado === 'devuelto' ? 'Entregado' : 'Entrega aprobada'}
            </span>
          </div>
        </header>

        <section aria-labelledby="titulo-detalle-movimiento" className="p-5 sm:p-6">
          <h3 id="titulo-detalle-movimiento" className={tituloSeccionAdmin}>
            Información del movimiento
          </h3>
          <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            <DatoDetalle etiqueta="ID del préstamo" valor={prestamo._id} />
            <DatoDetalle etiqueta="Estudiante" valor={nombreUsuario(prestamo.usuario)} />
            <DatoDetalle etiqueta="Correo" valor={prestamo.usuario?.correo ?? 'No disponible'} />
            <DatoDetalle etiqueta="Cédula" valor={prestamo.usuario?.cedula ?? 'No disponible'} />
            <DatoDetalle etiqueta="Recurso" valor={prestamo.recurso?.nombre ?? 'Recurso eliminado'} />
            <DatoDetalle etiqueta="Categoría" valor={prestamo.recurso?.categoria ?? 'No disponible'} />

            {tipoMovimiento === 'entrega' ? (
              <>
                <DatoDetalle etiqueta="Estado de entrega" valor={
                  prestamo.estado === 'entregado' || prestamo.estado === 'devuelto' ? 'Entregado' : 'Entrega aprobada'
                } />
                <DatoDetalle etiqueta="Fecha de entrega" valor={formatearFechaHora(prestamo.fechaEntregaReal ?? prestamo.fechaEntrega)} />
                <DatoDetalle
                  etiqueta="Entregado por"
                  valor={prestamo.entrega?.entregadoPor ?? prestamo.entrega?.responsableNombre ?? 'No registrado'}
                />
                <DatoDetalle
                  etiqueta="Condición al entregar"
                  valor={ETIQUETAS_CONDICION[prestamo.entrega?.condicion] ?? 'No registrada'}
                />
                <DatoDetalle etiqueta="Observaciones" valor={prestamo.entrega?.observaciones || 'Sin observaciones'} />
                <DatoDetalle etiqueta="Devolución prevista" valor={formatearFechaHora(prestamo.fechaDevolucionProgramada)} />
              </>
            ) : (
              <>
                <DatoDetalle etiqueta="Estado de devolución" valor={prestamo.estado === 'devuelto' ? 'Devuelto' : 'Pendiente de devolución'} />
                <DatoDetalle etiqueta="Fecha de devolución" valor={formatearFechaHora(prestamo.fechaDevolucionReal)} />
                <DatoDetalle
                  etiqueta="Recibido por"
                  valor={prestamo.devolucion?.recibidoPor ?? prestamo.devolucion?.responsableNombre ?? 'No registrado'}
                />
                <DatoDetalle
                  etiqueta="Condición al devolver"
                  valor={ETIQUETAS_CONDICION[prestamo.devolucion?.condicion] ?? 'No registrada'}
                />
                <DatoDetalle etiqueta="Observaciones" valor={prestamo.devolucion?.observaciones || 'Sin observaciones'} />
                <DatoDetalle etiqueta="Devolución prevista" valor={formatearFechaHora(prestamo.fechaDevolucionProgramada)} />
              </>
            )}
          </dl>

          {tipoMovimiento === 'entrega' && prestamo.entrega?.evidencia?.url && (
            <div className="mt-6 border-t border-polirent-cyan/15 pt-5 dark:border-polirent-cyan/15">
              <h4 className="text-sm font-semibold text-polirent-cyan dark:text-polirent-cyan">Foto de evidencia de entrega</h4>
              <a href={prestamo.entrega.evidencia.url} target="_blank" rel="noreferrer" className="mt-3 block w-fit">
                <img
                  src={prestamo.entrega.evidencia.url}
                  alt="Foto de evidencia de la entrega"
                  className="max-h-72 max-w-full rounded-xl border border-slate-200 object-contain dark:border-slate-700"
                />
              </a>
            </div>
          )}

          {tipoMovimiento === 'devolucion' && prestamo.devolucion?.evidencia?.url && (
            <div className="mt-6 border-t border-polirent-cyan/15 pt-5 dark:border-polirent-cyan/15">
              <h4 className="text-sm font-semibold text-polirent-cyan dark:text-polirent-cyan">Foto de evidencia de devolución</h4>
              <a href={prestamo.devolucion.evidencia.url} target="_blank" rel="noreferrer" className="mt-3 block w-fit">
                <img
                  src={prestamo.devolucion.evidencia.url}
                  alt="Foto de evidencia de la devolución"
                  className="max-h-72 max-w-full rounded-xl border border-slate-200 object-contain dark:border-slate-700"
                />
              </a>
            </div>
          )}
        </section>
      </article>
    </div>
  )
}
