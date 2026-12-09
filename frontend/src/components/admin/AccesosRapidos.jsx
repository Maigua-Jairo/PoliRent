import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { tarjetaAdmin } from '../dashboard/comunes.jsx'

const acceso =
  'flex min-w-0 flex-col items-start gap-2 rounded-xl p-3 text-left text-sm leading-snug font-semibold break-words text-polirent-deep ring-1 ring-polirent-cyan/25 transition-colors hover:bg-polirent-cyan/10 hover:ring-polirent-cyan/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:text-white dark:hover:bg-slate-800/60'

function Contenido({ icono, tono, texto }) {
  return (
    <>
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tono}`}>
        <Icon size={20}>{icono}</Icon>
      </span>
      {texto}
    </>
  )
}

/* ---------- Atajos a las tareas frecuentes del administrador ---------- */
export default function AccesosRapidos({ onReporte }) {
  return (
    <section aria-labelledby="titulo-accesos" className={`${tarjetaAdmin} h-full p-5`}>
      <h2 id="titulo-accesos" className="text-lg font-bold text-polirent-cyan dark:text-polirent-cyan">
        Accesos rápidos
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Link to="/admin/recursos" className={acceso}>
          <Contenido icono={iconos.lapiz} tono="bg-polirent-deep text-white" texto="Gestionar herramientas" />
        </Link>
        <a href="#solicitudes-recientes" className={acceso}>
          <Contenido icono={iconos.solicitudes} tono="bg-polirent-cyan/20 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan" texto="Aprobar solicitudes" />
        </a>
        <a href="#inventario" className={acceso}>
          <Contenido icono={iconos.recursos} tono="bg-polirent-pink/20 text-polirent-deep dark:bg-polirent-pink/15 dark:text-polirent-pink" texto="Ver inventario" />
        </a>
        <button type="button" onClick={onReporte} className={acceso}>
          <Contenido icono={iconos.descargar} tono="bg-polirent-lime text-polirent-deep" texto="Generar reporte" />
        </button>
      </div>
    </section>
  )
}
