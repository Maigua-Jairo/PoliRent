import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import EtiquetaPrestamo from '../prestamos/EtiquetaPrestamo.jsx'
import { iconos } from '../layout/iconos.jsx'
import { CabeceraSeccion, Esqueleto, tarjetaAdmin } from '../dashboard/comunes.jsx'
import { buscarCategoria } from '../../utils/recursos.jsx'
import { formatearFechaHora } from '../../utils/prestamos.js'
import { codigoSolicitud } from '../../utils/reporte.js'

const accion =
  'grid h-9 w-9 place-items-center rounded-lg text-polirent-deep/80 transition-colors hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-40 dark:text-polirent-cyan/80 dark:hover:text-polirent-cyan'

/* ---------- Últimas solicitudes con acciones de aprobar / rechazar (HU-003) ---------- */
export default function SolicitudesRecientes({ prestamos, cargando, procesando, onAprobar, onRechazar, limite = 6 }) {
  const recientes = [...prestamos].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, limite)

  let contenido
  if (cargando) {
    contenido = (
      <div className="space-y-2 p-4">
        {[0, 1, 2, 3].map((i) => (
          <Esqueleto key={i} className="h-10" />
        ))}
      </div>
    )
  } else if (!recientes.length) {
    contenido = <p className="p-6 text-sm text-slate-600 dark:text-slate-300">Aún no hay solicitudes de préstamo.</p>
  } else {
    contenido = (
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="bg-white text-xs font-bold text-polirent-deep dark:bg-slate-800/80 dark:text-slate-100">
            <tr>
              {['ID', 'Usuario', 'Recurso', 'Tipo', 'Fecha solicitud', 'Estado'].map((columna) => (
                <th key={columna} scope="col" className={`px-3 py-3 whitespace-nowrap ${['Tipo', 'Estado'].includes(columna) ? 'text-center' : ''} ${['ID', 'Tipo'].includes(columna) ? 'hidden 2xl:table-cell' : ''}`}>
                  {columna}
                </th>
              ))}
              <th scope="col" className="px-3 py-3 text-center">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {recientes.map((p) => {
              const usuario = [p.usuario?.nombres?.split(' ')[0], p.usuario?.apellidos?.split(' ')[0]].filter(Boolean).join(' ') || '—'
              const recurso = p.recurso?.nombre ?? 'Recurso eliminado'
              const pendiente = p.estado === 'pendiente'
              return (
                <tr key={p._id} className="text-slate-700 dark:text-slate-200">
                  <td className="hidden px-3 py-3 font-mono text-xs whitespace-nowrap text-slate-600 2xl:table-cell dark:text-slate-300">{codigoSolicitud(p)}</td>
                  <td className="px-3 py-3 font-semibold whitespace-nowrap text-polirent-deep dark:text-white">{usuario}</td>
                  <td className="max-w-44 truncate px-3 py-3" title={recurso}>
                    {recurso}
                  </td>
                  <td className="hidden px-3 py-3 text-center 2xl:table-cell">{p.recurso ? buscarCategoria(p.recurso.categoria).etiqueta : '—'}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{formatearFechaHora(p.createdAt)}</td>
                  <td className="px-3 py-3 text-center">
                    <EtiquetaPrestamo estado={p.estado} />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex justify-center gap-1">
                      {pendiente && (
                        <>
                          <button
                            type="button"
                            onClick={() => onAprobar(p)}
                            disabled={procesando}
                            aria-label={`Aprobar solicitud de ${usuario} para ${recurso}`}
                            title="Aprobar"
                            className={accion}
                          >
                            <Icon size={18}>{iconos.check}</Icon>
                          </button>
                          <button
                            type="button"
                            onClick={() => onRechazar(p)}
                            disabled={procesando}
                            aria-label={`Rechazar solicitud de ${usuario} para ${recurso}`}
                            title="Rechazar"
                            className={accion}
                          >
                            <Icon size={18}>{iconos.cerrar}</Icon>
                          </button>
                        </>
                      )}
                      {p.recurso?._id && (
                        <Link
                          to={`/recursos/${p.recurso._id}`}
                          aria-label={`Ver ${recurso}`}
                          title="Ver recurso"
                          className={accion}
                        >
                          <Icon size={18}>{iconos.ojo}</Icon>
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <section id="solicitudes-recientes" aria-labelledby="titulo-solicitudes-recientes" className={`${tarjetaAdmin} scroll-mt-24 overflow-hidden`}>
      <div className="p-5 pb-4">
        <CabeceraSeccion id="titulo-solicitudes-recientes" titulo="Solicitudes recientes" tema="admin" />
      </div>
      {contenido}
    </section>
  )
}
