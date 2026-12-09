import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { EnlaceVer, Esqueleto, tarjetaPanel } from './comunes.jsx'

/* ---------- Tarjeta con una cifra (dashboard del estudiante y del administrador) ---------- */
export function TarjetaResumen({ titulo, valor, detalle, icono, tono, enlace, cargando }) {
  return (
    <article className={`${tarjetaPanel} flex flex-col p-5`}>
      <div className="flex items-start gap-4">
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl shadow-md ${tono}`}>
          <Icon size={24}>{icono}</Icon>
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-polirent-cyan dark:text-polirent-cyan">{titulo}</h3>
          {cargando ? (
            <Esqueleto className="mt-2 h-7 w-10" />
          ) : (
            <p className="mt-1 text-2xl font-extrabold tabular-nums text-polirent-deep dark:text-polirent-lime">{valor}</p>
          )}
          <p className="text-xs text-slate-500 dark:text-slate-400">{detalle}</p>
        </div>
      </div>
      {enlace && (
        <EnlaceVer to={enlace.to} className="mt-4 self-end">
          {enlace.texto}
        </EnlaceVer>
      )}
    </article>
  )
}

/* ---------- Fila de cifras: solicitudes, préstamos, recomendaciones y devoluciones ---------- */
export default function Resumen({ activas, enPrestamo, recomendaciones, devoluciones, cargando, cargandoRecomendaciones }) {
  const tarjetas = [
    {
      titulo: 'Mis solicitudes',
      valor: activas,
      detalle: 'solicitudes activas',
      icono: iconos.cuenta,
      tono: 'bg-polirent-deep text-white shadow-polirent-deep/30',
      enlace: { to: '/solicitudes', texto: 'Ver todas' },
    },
    {
      titulo: 'En préstamo',
      valor: enPrestamo,
      detalle: 'recursos activos',
      icono: iconos.bolsa,
      tono: 'bg-polirent-cyan text-[#012434] shadow-polirent-cyan/30',
      enlace: { to: '/solicitudes?estado=prestamo', texto: 'Ver detalles' },
    },
    {
      titulo: 'Recomendaciones',
      valor: recomendaciones,
      detalle: 'recursos sugeridos para ti',
      icono: iconos.recomendaciones,
      tono: 'bg-polirent-pink text-polirent-deep shadow-polirent-pink/30',
      enlace: { to: '/recomendaciones', texto: 'Ver recomendaciones' },
      cargando: cargandoRecomendaciones,
    },
    {
      titulo: 'Próximas devoluciones',
      valor: devoluciones,
      detalle: 'en los próximos 3 días',
      icono: iconos.calendario,
      tono: 'bg-polirent-lime text-polirent-deep shadow-polirent-lime/30',
      enlace: { to: '/solicitudes?estado=prestamo', texto: 'Ver préstamos' },
    },
  ]
  return (
    <section aria-label="Resumen" className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
      {tarjetas.map((t) => (
        <TarjetaResumen key={t.titulo} cargando={cargando} {...t} />
      ))}
    </section>
  )
}
