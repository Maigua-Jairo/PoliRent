import { useRef } from 'react'

const clasesBoton =
  'min-h-10 shrink-0 whitespace-nowrap rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan'

export default function SelectorSeccionesPenalizacion({
  secciones,
  activa,
  onCambiar,
  idBase,
  ariaLabel = 'Secciones de la penalización',
}) {
  const botones = useRef([])

  const navegarConTeclado = (evento, indice) => {
    let siguiente
    if (evento.key === 'ArrowRight') siguiente = (indice + 1) % secciones.length
    else if (evento.key === 'ArrowLeft') siguiente = (indice - 1 + secciones.length) % secciones.length
    else if (evento.key === 'Home') siguiente = 0
    else if (evento.key === 'End') siguiente = secciones.length - 1
    else return

    evento.preventDefault()
    onCambiar(secciones[siguiente].id)
    botones.current[siguiente]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      aria-orientation="horizontal"
      className="flex min-w-0 max-w-full flex-nowrap gap-1 overflow-x-auto pb-1"
    >
      {secciones.map((seccion, indice) => {
        const seleccionada = seccion.id === activa
        return (
          <button
            key={seccion.id}
            ref={(elemento) => { botones.current[indice] = elemento }}
            id={`${idBase}-tab-${seccion.id}`}
            type="button"
            role="tab"
            aria-selected={seleccionada}
            aria-controls={`${idBase}-panel`}
            tabIndex={seleccionada ? 0 : -1}
            onClick={() => onCambiar(seccion.id)}
            onKeyDown={(evento) => navegarConTeclado(evento, indice)}
            className={`${clasesBoton} ${
              seleccionada
                ? 'border-polirent-deep bg-polirent-deep text-white dark:border-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434]'
                : 'border-polirent-cyan/30 bg-transparent text-polirent-deep hover:bg-polirent-cyan/10 dark:border-polirent-cyan/25 dark:text-slate-200 dark:hover:text-white'
            }`}
          >
            {seccion.etiqueta}
          </button>
        )
      })}
    </div>
  )
}
