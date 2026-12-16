import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { CabeceraSeccion, Esqueleto, tarjetaAdmin } from '../dashboard/comunes.jsx'
import { haceCuanto } from '../../utils/estadisticas.js'

const ESTILO = {
  nueva: { icono: iconos.solicitudes, tono: 'bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan' },
  aprobada: { icono: iconos.check, tono: 'bg-polirent-lime text-polirent-deep dark:bg-polirent-lime/15 dark:text-polirent-lime' },
  entrega: { icono: iconos.bolsa, tono: 'bg-polirent-deep text-white dark:bg-polirent-cyan/15 dark:text-polirent-cyan' },
  devolucion: { icono: iconos.devolucion, tono: 'bg-polirent-pink/15 text-polirent-deep dark:bg-polirent-pink/15 dark:text-polirent-pink' },
  rechazada: { icono: iconos.equis, tono: 'bg-polirent-pink/15 text-polirent-deep dark:bg-polirent-pink/15 dark:text-polirent-pink' },
  cancelada: { icono: iconos.equis, tono: 'bg-slate-100 text-slate-500 dark:bg-slate-500/15 dark:text-slate-400' },
  recurso: { icono: iconos.mas, tono: 'bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan' },
}

/* ---------- Actividad reciente de solicitudes y recursos ---------- */
export default function UltimasActividades({ actividades, ahora, cargando }) {
  return (
    <section aria-labelledby="titulo-actividades" className={`${tarjetaAdmin} h-full p-5`}>
      <CabeceraSeccion id="titulo-actividades" titulo="Últimas actividades" tema="admin" />
      {cargando ? (
        <div className="mt-4 space-y-3">
          {[0, 1, 2].map((i) => (
            <Esqueleto key={i} className="h-12" />
          ))}
        </div>
      ) : actividades.length ? (
        <ul className="mt-3 divide-y divide-slate-200 dark:divide-slate-800">
          {actividades.map((a) => {
            const { icono, tono } = ESTILO[a.tipo] ?? ESTILO.nueva
            return (
              <li key={a.id} className="flex items-start gap-3 py-3">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${tono}`}>
                  <Icon size={16} stroke={2.4}>{icono}</Icon>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-polirent-deep dark:text-white">{a.titulo}</span>
                  <span className="block truncate text-xs text-slate-600 dark:text-slate-300">{a.detalle}</span>
                </span>
                <span className="shrink-0 text-xs text-slate-600 dark:text-slate-400">{haceCuanto(a.fecha, ahora)}</span>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Todavía no hay actividad registrada.</p>
      )}
    </section>
  )
}
