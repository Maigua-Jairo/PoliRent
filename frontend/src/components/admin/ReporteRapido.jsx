import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { tarjetaAdmin } from '../dashboard/comunes.jsx'

const btnReporte = 'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-polirent-lime px-5 py-2.5 text-sm font-bold text-polirent-deep shadow-md shadow-polirent-lime/20 transition-colors hover:bg-[#c7eb00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'

/* ---------- Descarga del reporte CSV (solicitudes + inventario) ---------- */
export default function ReporteRapido({ onReporte, deshabilitado }) {
  return (
    <section aria-labelledby="titulo-reporte" className={`${tarjetaAdmin} p-5`}>
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-polirent-cyan/20 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan">
          <Icon size={24}>{iconos.solicitudes}</Icon>
        </span>
        <div>
          <h2 id="titulo-reporte" className="font-bold text-polirent-cyan dark:text-polirent-cyan">
            Reporte rápido
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Descarga las solicitudes y el inventario en un archivo CSV que puedes abrir en Excel.
          </p>
        </div>
      </div>
      <button type="button" onClick={onReporte} disabled={deshabilitado} className={`${btnReporte} mt-4`}>
        <Icon size={16}>{iconos.descargar}</Icon> Generar reporte
      </button>
    </section>
  )
}
