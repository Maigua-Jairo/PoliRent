import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { btnSecondary } from './auth/authStyles.jsx'

/* ---------- Diálogo modal de confirmación (Escape o clic fuera cancela) ---------- */
export default function DialogoConfirmacion({
  abierto,
  titulo,
  children,
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  textoAnterior = 'Anterior',
  rol = 'alertdialog',
  excluirBarraLateral = false,
  desplazable = false,
  procesando,
  confirmarDeshabilitado = false,
  tonoConfirmar = 'destructivo',
  onConfirmar,
  onAnterior,
  onCancelar,
}) {
  const botonCancelar = useRef(null)

  useEffect(() => {
    if (!abierto) return
    botonCancelar.current?.focus()
    const alPresionar = (e) => e.key === 'Escape' && !procesando && onCancelar()
    document.addEventListener('keydown', alPresionar)
    return () => document.removeEventListener('keydown', alPresionar)
  }, [abierto, procesando, onCancelar])

  if (!abierto) return null
  return createPortal(
    <div className={`fixed inset-0 z-[60] grid place-items-center p-4 ${excluirBarraLateral ? 'lg:left-64' : ''}`}>
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => !procesando && onCancelar()} aria-hidden="true" />
      <div
        role={rol}
        aria-modal="true"
        aria-labelledby="dialogo-titulo"
        aria-describedby="dialogo-descripcion"
        className={`relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 motion-safe:animate-aparecer dark:bg-slate-900 dark:ring-slate-800 ${
          desplazable ? 'max-h-[calc(100dvh-2rem)] overflow-y-auto' : ''
        }`}
      >
        <h2 id="dialogo-titulo" className="text-lg font-bold text-polirent-cyan">
          {titulo}
        </h2>
        <div id="dialogo-descripcion" className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {children}
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          {onAnterior && (
            <button type="button" onClick={onAnterior} disabled={procesando} className={btnSecondary}>
              {textoAnterior}
            </button>
          )}
          <button ref={botonCancelar} type="button" onClick={onCancelar} disabled={procesando} className={btnSecondary}>
            {textoCancelar}
          </button>
          <button
            type="button"
            onClick={onConfirmar}
            disabled={procesando || confirmarDeshabilitado}
            className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 ${
              tonoConfirmar === 'principal'
                ? 'bg-polirent-deep hover:bg-[#01384f] focus-visible:outline-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]'
                : 'bg-red-600 hover:bg-red-700 focus-visible:outline-red-600'
            }`}
          >
            {procesando ? 'Procesando…' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
