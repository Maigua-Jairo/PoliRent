import { useEffect, useRef, useState } from 'react'
import { ThinkingOrb } from 'thinking-orbs'

const MENSAJES = [
  'Analizando las necesidades de tu proyecto…',
  'Buscando recursos relacionados en el catálogo…',
  'Comparando categorías y palabras clave…',
  'Ordenando las opciones más pertinentes…',
  'Preparando tus recomendaciones…',
  'Un momento más, estamos afinando la búsqueda…',
]

export default function ModalCargaRecomendaciones() {
  const [indiceMensaje, setIndiceMensaje] = useState(0)
  const panel = useRef(null)

  useEffect(() => {
    panel.current?.focus()
    const intervalo = window.setInterval(() => {
      setIndiceMensaje((actual) => (actual + 1) % MENSAJES.length)
    }, 2500)
    return () => window.clearInterval(intervalo)
  }, [])

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-md">
      <section
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-busy="true"
        aria-labelledby="titulo-carga-recomendaciones"
        aria-describedby="mensaje-carga-recomendaciones"
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-polirent-cyan/20 bg-[#012434] px-7 py-9 text-center text-white shadow-2xl shadow-black/40 outline-none sm:px-10 sm:py-11 dark:bg-slate-900"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(40,175,203,0.22),transparent_58%)]"
        />
        <div className="relative">
          <p className="text-xs font-bold tracking-[0.24em] text-polirent-cyan uppercase">PoliRent · recomendaciones</p>
          <div className="relative mx-auto mt-7 grid h-28 w-28 place-items-center">
            <span aria-hidden="true" className="absolute inset-0 rounded-full border border-polirent-cyan/30 motion-safe:animate-ping" />
            <span aria-hidden="true" className="absolute inset-2 rounded-full border border-dashed border-polirent-cyan/50 motion-safe:animate-spin" />
            <span className="grid h-20 w-20 place-items-center rounded-full bg-white/5 ring-1 ring-white/10">
              <ThinkingOrb state="searching" size={64} />
            </span>
          </div>
          <h2 id="titulo-carga-recomendaciones" className="mt-5 text-2xl font-extrabold tracking-tight text-polirent-cyan sm:text-3xl">
            Buscando recursos para ti
          </h2>
          <p
            id="mensaje-carga-recomendaciones"
            aria-live="polite"
            aria-atomic="true"
            className="mt-3 min-h-12 text-sm leading-6 text-slate-300"
          >
            {MENSAJES[indiceMensaje]}
          </p>
          <div aria-hidden="true" className="mt-5 flex justify-center gap-2">
            {[0, 1, 2].map((punto) => (
              <span
                key={punto}
                className="h-1.5 w-1.5 rounded-full bg-polirent-cyan motion-safe:animate-bounce"
                style={{ animationDelay: `${punto * 140}ms` }}
              />
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-400">Esto puede tomar unos segundos.</p>
        </div>
      </section>
    </div>
  )
}
