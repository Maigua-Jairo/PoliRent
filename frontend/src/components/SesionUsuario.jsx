import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Avatar from './Avatar.jsx'
import { icons } from './auth/authStyles.jsx'
import { esAdministrador, rutaInicio, useAuthStore } from '../store/authStore.js'
import useCerrarSesion from '../hooks/useCerrarSesion.js'

/* ---------- Acciones del usuario autenticado en el encabezado ---------- */
export default function SesionUsuario({ className = '' }) {
  const usuario = useAuthStore((state) => state.usuario)
  const cerrarSesion = useCerrarSesion()

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Link
        to={rutaInicio(usuario)}
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-polirent-deep hover:bg-polirent-cyan/10 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <Avatar usuario={usuario} tamano="sm" />
        <span className="flex flex-col leading-tight">
          {usuario?.nombres?.split(' ')[0] ?? 'Mi perfil'}
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {esAdministrador(usuario) ? 'Administrador' : 'Estudiante'}
          </span>
        </span>
      </Link>
      <button
        type="button"
        onClick={cerrarSesion}
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-polirent-cyan/40 px-4 py-2 text-sm font-semibold text-polirent-deep transition-colors hover:bg-polirent-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:border-polirent-cyan/30 dark:text-polirent-cyan dark:hover:bg-slate-800"
      >
        <Icon size={16}>{icons.logout}</Icon> Cerrar sesión
      </button>
    </div>
  )
}
