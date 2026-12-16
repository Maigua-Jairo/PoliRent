import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import ImagenRecurso from '../recursos/ImagenRecurso.jsx'

const moneda = (precio) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(precio) || 0)
const SELECTOR_ELEMENTOS_FOCO =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const obtenerElementosFoco = (dialogo) =>
  [...(dialogo?.querySelectorAll(SELECTOR_ELEMENTOS_FOCO) ?? [])]
    .filter((elemento) => !elemento.closest('[hidden]'))

export default function DialogoReserva({ recurso, onCerrar, botonActivadorRef, children }) {
  const dialogoRef = useRef(null)

  useEffect(() => {
    const focoAnterior = document.activeElement
    const overflowAnterior = document.body.style.overflow
    const botonActivador = botonActivadorRef?.current
    document.body.style.overflow = 'hidden'
    const primerElemento = obtenerElementosFoco(dialogoRef.current)[0]
    if (primerElemento) primerElemento.focus()
    else dialogoRef.current?.focus()

    const manejarTeclas = (evento) => {
      if (evento.key === 'Escape') {
        evento.preventDefault()
        onCerrar()
        return
      }
      if (evento.key !== 'Tab') return

      const elementos = obtenerElementosFoco(dialogoRef.current)
      if (!elementos.length) {
        evento.preventDefault()
        return
      }

      const primero = elementos[0]
      const ultimo = elementos[elementos.length - 1]
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault()
        primero.focus()
      }
    }

    document.addEventListener('keydown', manejarTeclas)
    return () => {
      document.body.style.overflow = overflowAnterior
      document.removeEventListener('keydown', manejarTeclas)
      if (botonActivador) botonActivador.focus()
      else focoAnterior?.focus?.()
    }
  }, [botonActivadorRef, onCerrar])

  return createPortal(
    <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        onClick={(evento) => evento.target === evento.currentTarget && onCerrar()}
      />
      <section
        ref={dialogoRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-dialogo-reserva"
        tabIndex={-1}
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-slate-200 focus:outline-none sm:max-h-[calc(100dvh-2.5rem)] sm:p-8 dark:bg-slate-900 dark:ring-slate-800"
      >
        <header className="border-b border-polirent-cyan/20 pb-4 dark:border-polirent-cyan/15">
          <div>
            <h2 id="titulo-dialogo-reserva" className="text-xl font-bold text-polirent-cyan">
              Realizar reserva
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Completa los pasos para enviar tu solicitud.
            </p>
          </div>
        </header>

        <div className="my-5 flex min-w-0 items-center gap-4 rounded-2xl border border-polirent-cyan/20 bg-polirent-cyan/5 p-3 dark:border-polirent-cyan/15 dark:bg-slate-800/60">
          <ImagenRecurso
            recurso={recurso}
            tamanoIcono={28}
            ajusteImagen="contain"
            className="h-20 w-28 shrink-0 rounded-xl bg-white ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
          />
          <div className="min-w-0">
            <p className="truncate font-bold text-polirent-deep dark:text-white">{recurso.nombre}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {recurso.cantidadDisponible ?? recurso.cantidad ?? 1} unidad(es) disponible(s) ahora
            </p>
            <p className="mt-1 text-sm font-semibold text-polirent-deep dark:text-polirent-lime">
              {Number(recurso.precio) > 0 ? moneda(recurso.precio) : 'Sin precio registrado'}
            </p>
          </div>
        </div>

        {children}
      </section>
    </div>,
    document.body,
  )
}
