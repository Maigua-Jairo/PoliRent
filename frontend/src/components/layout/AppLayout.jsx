import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Icon from '../Icon.jsx'
import ThemeToggle from '../ThemeToggle.jsx'
import MenuUsuario from './MenuUsuario.jsx'
import { iconos } from './iconos.jsx'
import { esAdministrador, rutaInicio, useAuthStore } from '../../store/authStore.js'
import { listarNotificaciones, marcarNotificacionLeida, marcarTodasNotificacionesLeidas } from '../../services/notificacionService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import AsistenteFlotante from '../recomendaciones/AsistenteFlotante.jsx'

const enlace = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-polirent-cyan ${
    isActive
      ? 'bg-polirent-lime text-polirent-deep shadow-lg shadow-black/15'
      : 'text-slate-300 hover:bg-white/10 hover:text-white'
  }`

const seccionCuenta = (search) => new URLSearchParams(search).get('seccion') ?? 'perfil'

const ETIQUETAS_NOTIFICACION = {
  solicitud_nueva: 'Nueva solicitud',
  aprobado: 'Solicitud aprobada',
  rechazado: 'Solicitud rechazada',
  cancelado: 'Solicitud cancelada',
  entregado: 'Recurso entregado',
  devuelto: 'Recurso devuelto',
  recordatorio: 'Recordatorio de devolución',
  vencido: 'Préstamo vencido',
  penalizacion: 'Penalización',
}

const ICONOS_NOTIFICACION = {
  solicitud_nueva: iconos.solicitudes,
  aprobado: iconos.check,
  rechazado: iconos.equis,
  cancelado: iconos.equis,
  entregado: iconos.camion,
  devuelto: iconos.devolucion,
  recordatorio: iconos.calendario,
  vencido: iconos.reloj,
  penalizacion: iconos.historial,
}

// Navegación del panel por rol. Los accesos administrativos apuntan a las vistas existentes
// y reflejan la información que ya expone el backend.
const navegacionPorRol = (usuario) => {
  if (esAdministrador(usuario)) {
    return [
      { items: [{ to: '/admin', etiqueta: 'Inicio', icono: iconos.inicio, end: true }] },
      {
        items: [{ to: '/admin/recursos', etiqueta: 'Recursos y usuarios', icono: iconos.gestion }],
      },
      {
        items: [
          { to: '/admin/solicitudes', etiqueta: 'Solicitudes de préstamo', icono: iconos.solicitudes },
          { to: '/admin/entrega', etiqueta: 'Entrega y devolución', icono: iconos.camion },
          { to: '/admin/penalizaciones', etiqueta: 'Penalizaciones', icono: iconos.historial },
        ],
      },
      {
        items: [
          { to: '/admin/historial', etiqueta: 'Historial de préstamos', icono: iconos.historial },
          { to: '/admin/metricas', etiqueta: 'Métricas y reportes', icono: iconos.grafico },
        ],
      },
      {
        items: [
          {
            to: '/perfil',
            etiqueta: 'Mi perfil',
            icono: iconos.cuenta,
            activo: ({ pathname, search }) => pathname === '/perfil' && seccionCuenta(search) === 'perfil',
          },
        ],
      },
    ]
  }
  return [
    {
      items: [
        { to: '/dashboard', etiqueta: 'Inicio', icono: iconos.inicio, end: true },
        { to: '/solicitudes', etiqueta: 'Mis Solicitudes', icono: iconos.solicitudes },
        { to: '/penalizaciones', etiqueta: 'Mis penalizaciones', icono: iconos.historial },
        { to: '/recomendaciones', etiqueta: 'Recomendaciones inteligentes', icono: iconos.destello },
        { to: '/perfil', etiqueta: 'Mi Cuenta', icono: iconos.cuenta },
      ],
    },
  ]
}

function ItemNavegacion({ item, onNavegar }) {
  const location = useLocation()
  const { to, etiqueta, icono, end, activo } = item
  if (activo) {
    const esActivo = activo(location)
    return (
      <Link to={to} onClick={onNavegar} aria-current={esActivo ? 'page' : undefined} className={enlace({ isActive: esActivo })}>
        <Icon size={20}>{icono}</Icon>
        {etiqueta}
      </Link>
    )
  }
  return (
    <NavLink to={to} end={end} onClick={onNavegar} className={({ isActive }) => enlace({ isActive })}>
      <Icon size={20}>{icono}</Icon>
      {etiqueta}
    </NavLink>
  )
}

/* ---------- Barra lateral: marca, navegación y lema ---------- */
function BarraLateral({ usuario, onNavegar }) {
  const items = navegacionPorRol(usuario).flatMap((grupo) => grupo.items)

  return (
    <div className="flex h-full flex-col bg-polirent-deep px-4 py-6 text-white dark:bg-[#012434]">
      <Link to={rutaInicio(usuario)} onClick={onNavegar} className="px-2">
        <span className="block text-3xl font-extrabold tracking-tight">PoliRent</span>
        <span className="mt-1 block text-sm leading-snug text-slate-300">
          Sistema de Préstamo
          <br />
          de Recursos
        </span>
      </Link>

      <nav aria-label="Principal" className="scroll-fino mt-8 -mx-1 flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto px-1 pb-4">
        {items.map((item) => (
          <ItemNavegacion key={item.etiqueta} item={item} onNavegar={onNavegar} />
        ))}
      </nav>

      {/* en pantallas bajas se oculta para dejar sitio al menú */}
      <figure className="mt-4 shrink-0 rounded-2xl [@media(max-height:760px)]:hidden border border-white/10 bg-white/5 px-5 py-5 text-center">
        <blockquote className="text-sm leading-relaxed text-slate-200">
          “La tecnología y el conocimiento también se prestan”
        </blockquote>
        <figcaption className="mt-3 flex items-center justify-center gap-2 text-sm font-bold">
          <span className="flex h-3 w-5 flex-col overflow-hidden rounded-sm" aria-hidden="true">
            <span className="flex-1 bg-red-600" />
            <span className="flex-1 bg-white" />
            <span className="flex-1 bg-red-600" />
          </span>
          EPN
        </figcaption>
      </figure>
    </div>
  )
}

/* ---------- Campana de notificaciones con lectura desde el backend ---------- */
function Notificaciones() {
  const [abierto, setAbierto] = useState(false)
  const [notificaciones, setNotificaciones] = useState([])
  const [noLeidas, setNoLeidas] = useState(0)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let vigente = true
    let consultando = false
    const controlador = new AbortController()

    const actualizar = async () => {
      if (consultando || document.visibilityState !== 'visible') return
      consultando = true
      try {
        const respuesta = await listarNotificaciones({}, { signal: controlador.signal })
        if (vigente) {
          setNotificaciones(respuesta.notificaciones ?? [])
          setNoLeidas(respuesta.noLeidas ?? respuesta.notificaciones?.filter((n) => !n.leida).length ?? 0)
          setError('')
        }
      } catch (e) {
        if (vigente && !controlador.signal.aborted) setError(obtenerMensajeError(e))
      } finally {
        consultando = false
        if (vigente) setCargando(false)
      }
    }

    const actualizarSiVisible = () => {
      if (document.visibilityState === 'visible') actualizar()
    }

    actualizar()
    const intervalo = window.setInterval(actualizarSiVisible, 30_000)
    document.addEventListener('visibilitychange', actualizarSiVisible)
    window.addEventListener('focus', actualizarSiVisible)

    return () => {
      vigente = false
      window.clearInterval(intervalo)
      document.removeEventListener('visibilitychange', actualizarSiVisible)
      window.removeEventListener('focus', actualizarSiVisible)
      controlador.abort()
    }
  }, [version])

  const marcarLeida = async (id) => {
    try {
      await marcarNotificacionLeida(id)
      setVersion((actual) => actual + 1)
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
  }

  const marcarTodas = async () => {
    try {
      await marcarTodasNotificacionesLeidas()
      setVersion((actual) => actual + 1)
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
  }

  const alternarAbierto = () => {
    if (!abierto) setVersion((actual) => actual + 1)
    setAbierto((actual) => !actual)
  }

  return (
    <div className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAbierto(false)}>
      <button
        type="button"
        onClick={alternarAbierto}
        aria-expanded={abierto}
        aria-label="Notificaciones"
        className="relative grid h-10 w-10 place-items-center rounded-xl text-polirent-deep transition-colors hover:bg-polirent-cyan/10 dark:text-polirent-cyan dark:hover:bg-slate-800"
      >
        <Icon size={20}>{iconos.campana}</Icon>
        {noLeidas > 0 && (
          <span className="absolute -top-1 -right-1 min-w-5 rounded-full bg-red-500 px-1 text-[10px] font-bold leading-5 text-white">
            {noLeidas > 9 ? '9+' : noLeidas}
          </span>
        )}
      </button>
      {abierto && (
        <div className="absolute right-0 z-50 mt-2 w-80 rounded-xl bg-polirent-surface p-3 text-sm text-slate-600 shadow-xl ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:text-slate-300 dark:ring-polirent-cyan/20">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="font-semibold text-polirent-cyan">Notificaciones</p>
            {noLeidas > 0 && (
              <button type="button" onClick={marcarTodas} className="text-xs font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
                Marcar todas
              </button>
            )}
          </div>
          {cargando && <p className="py-2 text-xs text-slate-500 dark:text-slate-400">Cargando…</p>}
          {!cargando && error && <p className="py-2 text-xs text-red-600 dark:text-red-400">{error}</p>}
          {!cargando && !error && notificaciones.length === 0 && <p className="py-2 text-xs text-slate-500 dark:text-slate-400">No tienes notificaciones nuevas.</p>}
          {!cargando && !error && notificaciones.length > 0 && (
            <ul className="max-h-80 space-y-2 overflow-y-auto">
              {notificaciones.slice(0, 8).map((n) => (
                <li key={n._id} className={`rounded-lg border p-2 ${n.leida ? 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/60' : 'border-polirent-cyan/40 bg-polirent-cyan/5 dark:border-polirent-cyan/40 dark:bg-polirent-cyan/10'}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-start gap-2">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-polirent-deep ring-1 ring-polirent-cyan/30 dark:bg-slate-900 dark:text-polirent-cyan dark:ring-slate-700">
                        <Icon size={15}>{ICONOS_NOTIFICACION[n.tipo] ?? iconos.campana}</Icon>
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-polirent-deep dark:text-polirent-cyan">
                          {ETIQUETAS_NOTIFICACION[n.tipo] ?? 'Notificación'}
                        </p>
                        <p className="text-xs leading-5 text-slate-700 dark:text-slate-200">{n.mensaje}</p>
                      </div>
                    </div>
                    {!n.leida && (
                      <button type="button" onClick={() => marcarLeida(n._id)} className="shrink-0 text-[10px] font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
                        Marcar
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-[10px] text-slate-400 dark:text-slate-500">{new Date(n.createdAt).toLocaleString('es-EC', { dateStyle: 'short', timeStyle: 'short' })}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

/* ---------- Buscador global: lleva al catálogo de la landing con ?buscar= ---------- */
function Buscador() {
  const navigate = useNavigate()
  const [texto, setTexto] = useState('')
  const onSubmit = (e) => {
    e.preventDefault()
    const buscar = texto.trim()
    // el catálogo vive en la sección Recursos de la landing
    navigate(buscar ? `/?buscar=${encodeURIComponent(buscar)}#recursos` : '/#recursos')
    setTexto('')
  }
  return (
    <form role="search" onSubmit={onSubmit} className="relative w-full max-w-xl">
      <Icon size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
        {iconos.buscar}
      </Icon>
      <input
        type="search"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Buscar herramientas, categorías o palabras clave..."
        aria-label="Buscar recursos"
        className="w-full rounded-xl border border-transparent bg-polirent-cyan/5 py-2.5 pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-polirent-cyan focus:bg-white focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-polirent-cyan dark:focus:bg-slate-900 dark:focus:ring-polirent-cyan/20"
      />
    </form>
  )
}

/* ---------- Panel con sesión (dashboard, solicitudes, recomendaciones, cuenta, administración) ---------- */
export default function AppLayout() {
  const token = useAuthStore((state) => state.token)
  const usuario = useAuthStore((state) => state.usuario)
  const [menuMovil, setMenuMovil] = useState(false)
  const sesion = token ? usuario : null
  // Todas sus rutas están protegidas: sin sesión, RutaProtegida redirige al login
  if (!sesion) return <Outlet />

  return (
    <div className="min-h-screen bg-polirent-surface dark:bg-[#071720]">
      {/* Barra lateral fija en escritorio */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        <BarraLateral usuario={sesion} />
      </aside>

      {/* Barra lateral como panel en móvil */}
      {menuMovil && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setMenuMovil(false)}
            className="absolute inset-0 bg-slate-950/60"
          />
          <aside className="relative h-full w-72 max-w-[85%] shadow-2xl">
            <BarraLateral usuario={sesion} onNavegar={() => setMenuMovil(false)} />
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setMenuMovil(false)}
              className="absolute top-4 right-3 grid h-9 w-9 place-items-center rounded-lg text-slate-300 hover:bg-white/10"
            >
              <Icon size={20}>{iconos.cerrar}</Icon>
            </button>
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-polirent-cyan/20 bg-white/95 backdrop-blur dark:border-polirent-cyan/15 dark:bg-slate-900/95">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              aria-label="Abrir menú"
              onClick={() => setMenuMovil(true)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-polirent-deep hover:bg-polirent-cyan/10 lg:hidden dark:text-polirent-cyan dark:hover:bg-slate-800"
            >
              <Icon size={22}>{iconos.menu}</Icon>
            </button>
            <div className="min-w-0 flex-1">
              <Buscador />
            </div>
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <ThemeToggle />
              <Notificaciones />
              <MenuUsuario usuario={sesion} />
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
      {sesion.rol === 'estudiante' && <AsistenteFlotante />}
    </div>
  )
}
