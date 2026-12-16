import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { CabeceraSeccion, EnlaceVer, Esqueleto, tarjetaAdmin } from '../dashboard/comunes.jsx'

const pastilla = 'inline-block min-w-10 rounded-full px-2.5 py-0.5 text-center text-xs font-semibold tabular-nums'

/* ---------- Inventario por categoría (también sirve como vista en tabla del anillo) ---------- */
export default function ResumenInventario({ inventario, cargando }) {
  return (
    <section id="inventario" aria-labelledby="titulo-inventario" className={`${tarjetaAdmin} h-full scroll-mt-24 overflow-hidden`}>
      <div className="p-5 pb-4">
        <CabeceraSeccion
          id="titulo-inventario"
          titulo="Resumen de inventario"
          tema="admin"
          enlace={<EnlaceVer to="/admin/recursos" tema="admin">Ver inventario completo</EnlaceVer>}
        />
      </div>
      {cargando ? (
        <Esqueleto className="mx-5 mb-5 h-40" />
      ) : (
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="bg-white text-xs font-bold text-polirent-deep dark:bg-slate-800/80 dark:text-slate-100">
              <tr>
                <th scope="col" className="px-5 py-3">
                  Categoría
                </th>
                <th scope="col" className="px-3 py-3 text-center">
                  Total
                </th>
                <th scope="col" className="px-3 py-3 text-center">
                  Disponibles
                </th>
                <th scope="col" className="px-3 py-3 text-center">
                  En uso
                </th>
                <th scope="col" className="w-10 px-3 py-3">
                  <span className="sr-only">Ver</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {inventario.map(({ categoria, total, disponibles, enUso }) => (
                <tr key={categoria.valor} className="text-slate-700 dark:text-slate-200">
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-3 font-semibold text-polirent-deep dark:text-white">
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${categoria.tono}`}>
                        <Icon size={18}>{categoria.icono}</Icon>
                      </span>
                      {categoria.plural}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-center font-bold tabular-nums text-polirent-deep dark:text-polirent-lime">{total}</td>
                  <td className="px-3 py-3 text-center">
                    <span className={`${pastilla} bg-polirent-lime text-polirent-deep dark:bg-polirent-lime/15 dark:text-polirent-lime`}>{disponibles}</span>
                  </td>
                  <td className="px-3 py-3 text-center">
                    <span className={`${pastilla} bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan`}>{enUso}</span>
                  </td>
                  <td className="px-3 py-3">
                    <Link
                      to={`/admin/recursos?categoria=${categoria.valor}`}
                      aria-label={`Ver recursos ${categoria.plural.toLowerCase()}`}
                      className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-polirent-cyan"
                    >
                      <Icon size={16}>{iconos.derecha}</Icon>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
