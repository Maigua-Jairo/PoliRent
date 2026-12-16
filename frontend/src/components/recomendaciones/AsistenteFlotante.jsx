import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ThinkingOrb } from 'thinking-orbs'
import { BorderBeam } from 'border-beam'
import Icon from '../Icon.jsx'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import { iconos } from '../layout/iconos.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import { conversarConAsistente } from '../../services/asistenteService.js'
import { useAuthStore } from '../../store/authStore.js'
import { useConsultasStore } from '../../store/consultasStore.js'
import { CONTEXTO_MAX } from '../../utils/recomendaciones.js'

const SIN_CONSULTAS = []

export default function AsistenteFlotante() {
  const { pathname } = useLocation()
  const usuario = useAuthStore((state) => state.usuario)
  const agregarConsulta = useConsultasStore((state) => state.agregarConsulta)
  const borrarConsultas = useConsultasStore((state) => state.borrarConsultas)
  const [abierto, setAbierto] = useState(false)
  const [texto, setTexto] = useState('')
  const [mensajes, setMensajes] = useState([])
  const [enviando, setEnviando] = useState(false)
  const [confirmarBorrado, setConfirmarBorrado] = useState(false)
  const entrada = useRef(null)
  const claveUsuario = usuario?.correo ?? usuario?.id ?? 'anonimo'
  const consultas = useConsultasStore((state) => state.porUsuario[claveUsuario] ?? SIN_CONSULTAS)
  const hayHistorial = mensajes.length > 0 || consultas.length > 0

  const borrarHistorial = () => {
    setMensajes([])
    setTexto('')
    borrarConsultas(claveUsuario)
    setConfirmarBorrado(false)
  }

  const enviar = async (valor = texto) => {
    const pregunta = valor.trim()
    if (!pregunta || enviando) return

    setMensajes((actuales) => [...actuales, { autor: 'usuario', texto: pregunta }])
    setTexto('')
    if (pregunta.length < 2) {
      setMensajes((actuales) => [...actuales, { autor: 'asistente', texto: 'Escribe al menos 2 caracteres.' }])
      return
    }

    setEnviando(true)
    try {
      const { tipo, respuesta, recomendaciones = [], enlaces = [] } = await conversarConAsistente({
        mensaje: pregunta,
        historial: mensajes.slice(-10).map(({ autor, texto }) => ({ rol: autor, texto })),
      })
      setMensajes((actuales) => [
        ...actuales,
        {
          autor: 'asistente',
          texto: respuesta,
          tipo,
          recomendaciones,
          enlaces,
        },
      ])
      agregarConsulta(claveUsuario, pregunta)
    } catch (e) {
      setMensajes((actuales) => [...actuales, { autor: 'asistente', texto: obtenerMensajeError(e) }])
    } finally {
      setEnviando(false)
      entrada.current?.focus()
    }
  }

  if (pathname === '/recomendaciones') return null

  return (
    <div className="fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {abierto && (
        <BorderBeam size="md" colorVariant="colorful" strength={0.7}>
          <section
            id="chat-ayuda-polirent"
            aria-label="Chat de ayuda PoliRent"
            className="flex h-[min(34rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-polirent-cyan/30 bg-white shadow-2xl shadow-slate-950/20 dark:border-polirent-cyan/20 dark:bg-slate-900"
          >
            <header className="flex items-center justify-between bg-polirent-deep px-4 py-3 text-white dark:bg-[#012434]">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-polirent-cyan overflow-hidden">
                  <ThinkingOrb state={enviando ? 'searching' : 'breathing'} size={20} />
                </span>
                <div>
                  <h2 className="text-sm font-bold">Asistente PoliRent</h2>
                  <p className="text-xs text-slate-300">Ayuda y recomendaciones</p>
                </div>
              </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setConfirmarBorrado(true)}
                disabled={!hayHistorial || enviando}
                aria-label="Borrar historial del asistente"
                title="Borrar historial"
                className="grid h-9 w-9 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon size={18}>{iconos.papelera}</Icon>
              </button>
              <button
                type="button"
                onClick={() => setAbierto(false)}
                aria-label="Cerrar chat"
                className="grid h-9 w-9 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                <Icon size={18}>{iconos.cerrar}</Icon>
              </button>
            </div>
          </header>

          <p
            role="note"
            className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-[11px] leading-relaxed text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200"
          >
            Usa criterio crítico con las respuestas de la inteligencia artificial y valida la información antes de tomar una decisión.
          </p>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3 dark:bg-slate-950/60" aria-live="polite">
            {!mensajes.length && (
              <div className="rounded-xl border border-polirent-cyan/25 bg-white p-3 text-sm text-slate-700 dark:border-polirent-cyan/20 dark:bg-slate-900 dark:text-slate-200">
                <p className="font-semibold text-polirent-cyan">¡Hola! ¿En qué te ayudo?</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Haz una consulta o describe lo que necesitas. Buscaré recursos disponibles relacionados.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'Necesito herramientas para electrónica',
                    'Busco material para un proyecto de software',
                    'Quiero recursos académicos para estudiar',
                  ].map((ejemplo) => (
                    <button
                      key={ejemplo}
                      type="button"
                      onClick={() => enviar(ejemplo)}
                      className="rounded-full border border-slate-200 px-2.5 py-1.5 text-left text-xs font-medium text-slate-600 transition hover:border-polirent-cyan hover:bg-polirent-cyan/5 dark:border-slate-700 dark:text-slate-300 dark:hover:border-polirent-cyan dark:hover:bg-polirent-cyan/10"
                    >
                      {ejemplo}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {mensajes.map((mensaje, indice) => (
              <div
                key={`${indice}-${mensaje.autor}`}
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  mensaje.autor === 'usuario'
                    ? 'ml-auto rounded-br-sm bg-polirent-deep text-white'
                    : 'mr-auto rounded-bl-sm bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700'
                }`}
              >
                {mensaje.autor === 'asistente' && (
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-polirent-deep dark:text-polirent-cyan">
                    <ThinkingOrb state="breathing" size={20} />
                    <span>Asistente</span>
                    {mensaje.tipo && (
                      <span className="rounded-full bg-polirent-cyan/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-cyan">
                        {mensaje.tipo === 'fuera_de_tema'
                          ? 'Fuera de tema'
                          : mensaje.tipo === 'recomendacion'
                            ? 'Recomendación'
                            : 'Ayuda'}
                      </span>
                    )}
                  </div>
                )}
                <p className="whitespace-pre-line">{mensaje.texto}</p>
                {mensaje.recomendaciones?.length > 0 && (
                  <ul className="mt-2 space-y-1.5">
                    {mensaje.recomendaciones.map(({ recurso }) => (
                      <li key={recurso._id}>
                        <Link
                          to={`/recursos/${recurso._id}`}
                          onClick={() => setAbierto(false)}
                          className="block rounded-lg bg-polirent-cyan/10 px-2.5 py-2 text-xs font-semibold text-polirent-deep underline-offset-2 hover:underline dark:bg-polirent-cyan/10 dark:text-polirent-cyan"
                        >
                          {recurso.nombre} · Ver recurso
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        to="/recomendaciones"
                        onClick={() => setAbierto(false)}
                        className="mt-1 inline-block text-xs font-semibold text-polirent-deep underline-offset-2 hover:underline dark:text-polirent-cyan"
                      >
                        Ver más recomendaciones
                      </Link>
                    </li>
                  </ul>
                )}
                {mensaje.enlaces?.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {mensaje.enlaces.map((enlace) => (
                      <li key={`${enlace.ruta}-${enlace.texto}`}>
                        <Link
                          to={enlace.ruta}
                          onClick={() => setAbierto(false)}
                          className="inline-block rounded-full border border-polirent-cyan/30 px-2.5 py-1 text-xs font-semibold text-polirent-deep underline-offset-2 hover:bg-polirent-cyan/10 hover:underline dark:border-polirent-cyan/30 dark:text-polirent-cyan dark:hover:bg-polirent-cyan/10"
                        >
                          {enlace.texto}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {enviando && (
              <div role="status" className="flex items-center gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
                <ThinkingOrb state="searching" size={20} />
                <span>Consultando al asistente…</span>
              </div>
            )}
          </div>

          <form
            onSubmit={(evento) => {
              evento.preventDefault()
              enviar()
            }}
            className="border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
          >
            <label htmlFor="consulta-asistente-flotante" className="sr-only">Escribe una pregunta o describe tu proyecto</label>
            <div className="flex items-end gap-2">
              <textarea
                id="consulta-asistente-flotante"
                ref={entrada}
                value={texto}
                onChange={(evento) => setTexto(evento.target.value)}
                maxLength={CONTEXTO_MAX}
                rows={1}
                placeholder="Escribe tu pregunta o contexto…"
                className="max-h-24 min-h-10 flex-1 resize-y rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={!texto.trim() || enviando}
                aria-label="Enviar mensaje"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-polirent-deep text-white transition hover:bg-[#01384f] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
              >
                <Icon size={18}>{iconos.enviar}</Icon>
              </button>
            </div>
          </form>
        </section>
      </BorderBeam>
    )}

      <button
        type="button"
        onClick={() => {
          setAbierto((actual) => !actual)
        }}
        aria-label={abierto ? 'Cerrar asistente PoliRent' : 'Abrir asistente PoliRent'}
        aria-expanded={abierto}
        aria-controls="chat-ayuda-polirent"
        className="group grid h-14 w-14 place-items-center rounded-full bg-polirent-deep text-white shadow-xl shadow-polirent-deep/25 ring-4 ring-white/80 transition hover:-translate-y-1 hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434] dark:ring-slate-950 dark:hover:bg-[#68d2e3] overflow-hidden"
      >
        {abierto ? (
          <Icon size={24}>{iconos.cerrar}</Icon>
        ) : (
          <ThinkingOrb state="breathing" size={20} />
        )}
        {!abierto && (
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            Ayuda y recomendaciones
          </span>
        )}
      </button>
      <DialogoConfirmacion
        abierto={confirmarBorrado}
        titulo="Borrar historial del asistente"
        textoConfirmar="Sí, borrar historial"
        onConfirmar={borrarHistorial}
        onCancelar={() => setConfirmarBorrado(false)}
      >
        Se borrarán los mensajes de esta conversación y las consultas recientes guardadas para tu cuenta.
      </DialogoConfirmacion>
    </div>
  )
}
