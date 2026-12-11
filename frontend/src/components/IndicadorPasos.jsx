export default function IndicadorPasos({ pasos, actual }) {
  const progreso = pasos.length > 1 ? ((actual - 1) / (pasos.length - 1)) * 100 : 100
  const margen = `${50 / pasos.length}%`

  return (
    <nav aria-label="Progreso del formulario">
      <ol className="relative grid grid-flow-col auto-cols-fr gap-2">
        <li
          aria-hidden="true"
          className="absolute top-4 h-1 -translate-y-1/2 rounded-full bg-slate-200 dark:bg-slate-700"
          style={{ left: margen, right: margen }}
        >
          <span
            className="block h-full rounded-full bg-polirent-cyan transition-[width] duration-300"
            style={{ width: `${progreso}%` }}
          />
        </li>
        {pasos.map((etiqueta, indice) => {
          const numero = indice + 1
          const completado = numero < actual
          const seleccionado = numero === actual
          return (
            <li
              key={etiqueta}
              aria-current={seleccionado ? 'step' : undefined}
              className="relative flex min-w-0 flex-col items-center gap-2 text-center"
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-full text-sm font-bold transition-colors ${
                  seleccionado
                    ? 'bg-polirent-deep text-white ring-4 ring-polirent-cyan/20 dark:bg-polirent-cyan dark:text-[#012434]'
                    : completado
                      ? 'bg-polirent-cyan text-[#012434]'
                      : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                {numero}
              </span>
              <span className={`text-xs font-semibold ${seleccionado ? 'text-polirent-deep dark:text-polirent-cyan' : 'text-slate-500 dark:text-slate-400'}`}>
                {etiqueta}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
