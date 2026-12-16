/* ---------- Banner de bienvenida (degradado institucional, sin fotografía) ---------- */
export default function Bienvenida({ usuario }) {
  const nombre = usuario?.nombres?.split(' ')[0] ?? 'estudiante'
  return (
    <section
      aria-labelledby="titulo-bienvenida"
      className="relative overflow-hidden rounded-2xl bg-linear-to-br from-polirent-deep via-[#026580] to-[#014E6A] px-6 py-8 text-white shadow-lg shadow-polirent-deep/20 sm:px-8 dark:from-[#012434] dark:via-polirent-deep dark:to-[#026580] dark:ring-1 dark:ring-polirent-cyan/20"
    >
      {/* siluetas de montaña, el mismo motivo de la landing */}
      <svg
        className="pointer-events-none absolute right-0 bottom-0 h-3/4 w-full text-white/5 sm:w-3/4"
        viewBox="0 0 320 100"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0 100 70 55l30 12 60-52 25 15 20-12 55 40 60 15v27z" />
        <path d="M60 100 140 48l40 20 50-30 90 62z" opacity="0.6" />
      </svg>
      <div className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-polirent-pink/20 blur-3xl" aria-hidden="true" />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h1 id="titulo-bienvenida" className="text-3xl font-extrabold tracking-tight text-polirent-cyan sm:text-4xl">
            ¡Hola, {nombre}! <span aria-hidden="true">👋</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
            Aquí puedes gestionar tus préstamos, explorar recursos y descubrir recomendaciones que se adapten a tus
            necesidades.
          </p>
          <p className="mt-5 inline-flex max-w-full items-center rounded-lg bg-polirent-cyan/10 px-3 py-1.5 text-xs font-semibold text-slate-100 ring-1 ring-polirent-cyan/30 backdrop-blur">
            <span className="truncate">
              Escuela Politécnica Nacional{usuario?.facultad ? ` · ${usuario.facultad}` : ''}
            </span>
          </p>
        </div>
        <p className="hidden max-w-xs -rotate-6 text-right font-script text-3xl leading-tight font-bold text-white md:block">
          Grandes proyectos comienzan con las herramientas adecuadas
          <svg className="mt-1 ml-auto h-3 w-40 text-white/90" viewBox="0 0 160 12" fill="none" aria-hidden="true">
            <path d="M2 10C40 3 100 1 158 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </p>
      </div>
    </section>
  )
}
