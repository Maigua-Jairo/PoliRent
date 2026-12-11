import { Link } from 'react-router-dom'
import EtiquetaEstado from './EtiquetaEstado.jsx'
import ImagenRecurso from './ImagenRecurso.jsx'
import { buscarCategoria } from '../../utils/recursos.jsx'

const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

/* ---------- Tarjeta del catálogo (HU-006/007) ---------- */
export default function TarjetaRecurso({ recurso, indice = 0 }) {
  const categoria = buscarCategoria(recurso.categoria)

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-polirent-surface shadow-sm ring-1 ring-polirent-cyan/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-polirent-deep/10 hover:ring-polirent-cyan/50 motion-safe:animate-aparecer dark:bg-slate-900 dark:ring-polirent-cyan/20"
      style={{ animationDelay: `${Math.min(indice, 11) * 45}ms` }}
    >
      <div className="aspect-[4/3] w-full bg-white dark:bg-slate-800">
        <ImagenRecurso recurso={recurso} ajusteImagen="contain" className="h-full w-full" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md bg-polirent-cyan/10 px-2 py-0.5 text-[11px] font-bold tracking-wider text-polirent-deep uppercase ring-1 ring-polirent-cyan/25 dark:text-polirent-cyan">
            {categoria.etiqueta}
          </span>
          <EtiquetaEstado estado={recurso.estado} />
        </div>
        <h3 className="mt-3 text-base leading-snug font-bold text-polirent-cyan">
          {/* el enlace cubre toda la tarjeta */}
          <Link to={`/recursos/${recurso._id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {recurso.nombre}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
          {recurso.descripcion || 'Sin descripción.'}
        </p>
        <p className="mt-auto pt-4 text-sm font-bold text-polirent-deep dark:text-polirent-lime">
          {Number(recurso.precio) > 0
            ? <><span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Precio:</span>{formatearMoneda(recurso.precio)}</>
            : 'Sin precio registrado'}
        </p>
      </div>
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-polirent-cyan group-has-[:focus-visible]:ring-2" aria-hidden="true" />
    </article>
  )
}
