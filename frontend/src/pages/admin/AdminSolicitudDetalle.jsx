import { Link, useParams } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import EtiquetaPrestamo from '../../components/prestamos/EtiquetaPrestamo.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import {
  Esqueleto,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
  tituloSeccionAdmin,
} from '../../components/dashboard/comunes.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'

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

function DatoSolicitud({ etiqueta, children }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{etiqueta}</dt>
      <dd className="mt-1 break-words text-sm font-semibold text-polirent-deep dark:text-slate-100">{children ?? '—'}</dd>
    </div>
  )
}

export default function AdminSolicitudDetalle() {
  const { id } = useParams()
  const { cargando, error, prestamos } = useDashboardAdmin()
  const prestamo = prestamos.find((item) => item._id === id)

  if (cargando) {
    return (
      <div className="space-y-4 motion-safe:animate-aparecer">
        <Esqueleto className="h-10" />
        <Esqueleto className="h-72" />
      </div>
    )
  }

  if (!prestamo) {
    return (
      <div className="space-y-4">
        <Alerta>{error || 'No encontramos esta solicitud de préstamo.'}</Alerta>
        <Link to="/admin/solicitudes" className="text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
          Volver a solicitudes
        </Link>
      </div>
    )
  }

  const recurso = prestamo.recurso ?? {}
  const docente = prestamo.docenteReferencia

  return (
    <div className="space-y-4 motion-safe:animate-aparecer">
      <nav aria-label="Ruta de navegación" className="text-sm">
        <Link to="/admin/solicitudes" className="font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
          Solicitudes de préstamo
        </Link>
        <span className="px-2 text-slate-400" aria-hidden="true">/</span>
        <span className="font-semibold text-slate-600 dark:text-slate-300" aria-current="page">Detalle</span>
      </nav>

      <header>
        <h1 className={tituloPaginaAdmin}>Detalle de la solicitud</h1>
        <p className={subtituloPaginaAdmin}>Este módulo te permite consultar la información del préstamo y de la persona solicitante.</p>
      </header>

      <article className={`${tarjetaAdmin} overflow-hidden`}>
        <header className="flex flex-col gap-4 border-b border-polirent-cyan/20 p-5 sm:flex-row sm:items-center dark:border-polirent-cyan/15">
          <ImagenRecurso recurso={recurso} tamanoIcono={34} className="h-24 w-32 shrink-0 rounded-xl" />
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-polirent-cyan dark:text-polirent-cyan">
              {recurso.nombre ?? 'Recurso eliminado'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{nombreUsuario(prestamo.usuario)}</p>
            <EtiquetaPrestamo estado={prestamo.estado} className="mt-3" />
          </div>
        </header>

        <section aria-labelledby="titulo-informacion-estudiante" className="p-5 sm:p-6">
          <h3 id="titulo-informacion-estudiante" className={tituloSeccionAdmin}>Información del estudiante</h3>
          <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            <DatoSolicitud etiqueta="Estudiante">{nombreUsuario(prestamo.usuario)}</DatoSolicitud>
            <DatoSolicitud etiqueta="Correo">{prestamo.usuario?.correo ?? 'No disponible'}</DatoSolicitud>
            <DatoSolicitud etiqueta="Cédula">{prestamo.usuario?.cedula ?? 'No disponible'}</DatoSolicitud>
          </dl>
        </section>

        <hr className="mx-5 border-polirent-cyan/20 sm:mx-6 dark:border-polirent-cyan/15" />

        <section aria-labelledby="titulo-informacion-solicitud" className="p-5 sm:p-6">
          <h3 id="titulo-informacion-solicitud" className={tituloSeccionAdmin}>Información del préstamo</h3>
          <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            <DatoSolicitud etiqueta="Código de solicitud">{prestamo._id}</DatoSolicitud>
            <DatoSolicitud etiqueta="Recurso">{recurso.nombre ?? 'Recurso eliminado'}</DatoSolicitud>
            <DatoSolicitud etiqueta="Categoría">{recurso.categoria ?? 'No disponible'}</DatoSolicitud>
            <DatoSolicitud etiqueta="Fecha de solicitud">{formatearFechaHora(prestamo.createdAt)}</DatoSolicitud>
            <DatoSolicitud etiqueta="Cantidad">{prestamo.cantidad ?? 1}</DatoSolicitud>
            <DatoSolicitud etiqueta="Retiro programado">
              {formatearFechaHora(prestamo.fechaRetiroProgramada ?? prestamo.fechaEntregaProgramada)}
            </DatoSolicitud>
            <DatoSolicitud etiqueta="Devolución programada">
              {formatearFechaHora(prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion)}
            </DatoSolicitud>
            <DatoSolicitud etiqueta="Motivo del préstamo">{prestamo.motivoPrestamo ?? prestamo.motivo}</DatoSolicitud>
            {docente && (
              <>
                <DatoSolicitud etiqueta="Docente de referencia">{docente.nombre}</DatoSolicitud>
                <DatoSolicitud etiqueta="Correo del docente">{docente.correo}</DatoSolicitud>
                {docente.telefono && <DatoSolicitud etiqueta="Teléfono del docente">{docente.telefono}</DatoSolicitud>}
              </>
            )}
            {prestamo.estado === 'rechazado' && (
              <DatoSolicitud etiqueta="Motivo del rechazo">{prestamo.motivoRechazo ?? 'Sin detalle'}</DatoSolicitud>
            )}
            {prestamo.estado === 'cancelado' && (
              <>
                <DatoSolicitud etiqueta="Motivo de cancelación">{prestamo.motivoCancelacion ?? 'Sin detalle'}</DatoSolicitud>
                <DatoSolicitud etiqueta="Cancelado el">{formatearFechaHora(prestamo.canceladoEn)}</DatoSolicitud>
              </>
            )}
          </dl>
        </section>
      </article>
    </div>
  )
}
