import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'

export const tarjeta = 'rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800'
export const tarjetaPanel = 'rounded-2xl bg-polirent-surface shadow-sm ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:ring-polirent-cyan/20'
export const tituloPaginaPanel = 'text-3xl font-extrabold tracking-tight text-polirent-cyan dark:text-polirent-cyan'
export const subtituloPaginaPanel = 'mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400'
export const tituloSeccionPanel = 'text-lg font-bold text-polirent-cyan dark:text-polirent-cyan'
export const cabeceraTablaPanel = 'bg-polirent-cyan/10 text-polirent-deep dark:bg-slate-800 dark:text-slate-100'
export const botonPanel =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-polirent-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-50 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]'
export const botonAccionPanel =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-polirent-deep px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-50 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]'

export const tarjetaAdmin = 'rounded-2xl bg-polirent-surface shadow-sm ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:ring-polirent-cyan/20'
export const tituloPaginaAdmin = 'text-3xl font-extrabold tracking-tight text-polirent-cyan dark:text-polirent-cyan'
export const subtituloPaginaAdmin = 'mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400'
export const tituloSeccionAdmin = 'text-lg font-bold text-polirent-cyan dark:text-polirent-cyan'
export const cabeceraTablaAdmin = 'bg-polirent-cyan/10 text-polirent-deep dark:bg-slate-800 dark:text-slate-100'
export const botonAdmin =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-polirent-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-50 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]'

/* ---------- Enlace pequeño "Ver todos →" de las cabeceras ---------- */
export function EnlaceVer({ to, children, className = '' }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-1 text-xs font-semibold text-polirent-deep hover:text-[#01384f] hover:underline dark:text-polirent-cyan dark:hover:text-[#68d2e3] ${className}`}
    >
      {children}
      <Icon size={14}>{iconos.flecha}</Icon>
    </Link>
  )
}

/* ---------- Cabecera de una sección con título y enlace opcional ---------- */
export function CabeceraSeccion({ id, titulo, subtitulo, icono, enlace }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        {icono && (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-polirent-cyan text-[#012434] shadow-md shadow-polirent-cyan/20">
            <Icon size={20}>{icono}</Icon>
          </span>
        )}
        <div>
          <h2 id={id} className={tituloSeccionPanel}>
            {titulo}
          </h2>
          {subtitulo && <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{subtitulo}</p>}
        </div>
      </div>
      {enlace}
    </div>
  )
}

/* ---------- Bloque gris animado mientras llegan los datos ---------- */
export function Esqueleto({ className = '' }) {
  return <div className={`animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800 ${className}`} aria-hidden="true" />
}
