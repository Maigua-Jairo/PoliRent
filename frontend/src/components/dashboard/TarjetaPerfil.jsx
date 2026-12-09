import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import Avatar from '../Avatar.jsx'
import { iconos } from '../layout/iconos.jsx'
import { esAdministrador } from '../../store/authStore.js'
import { tarjetaPanel, tituloSeccionPanel } from './comunes.jsx'

/* ---------- Resumen de la cuenta con acceso a editar el perfil ---------- */
export default function TarjetaPerfil({ usuario }) {
  return (
    <section aria-labelledby="titulo-perfil" className={`${tarjetaPanel} p-5`}>
      <div className="flex items-center justify-between">
        <h2 id="titulo-perfil" className={tituloSeccionPanel}>
          Tu perfil
        </h2>
        <Link
          to="/perfil"
          aria-label="Configuración de cuenta"
          className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-polirent-cyan/10 hover:text-polirent-deep dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-polirent-cyan"
        >
          <Icon size={18}>{iconos.ajustes}</Icon>
        </Link>
      </div>
      <div className="mt-4 flex items-center gap-4">
        <Avatar usuario={usuario} tamano="lg" />
        <div className="min-w-0 text-sm">
          <p className="truncate font-bold text-polirent-deep dark:text-white">
            {usuario?.nombres} {usuario?.apellidos}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {esAdministrador(usuario) ? 'Administrador' : 'Estudiante'}
            {usuario?.facultad ? ` · ${usuario.facultad}` : ''}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">{usuario?.correo}</p>
        </div>
      </div>
      <Link
        to="/perfil"
        className="mt-4 inline-flex items-center gap-2 rounded-lg border border-polirent-cyan/40 px-3 py-1.5 text-xs font-semibold text-polirent-deep transition-colors hover:bg-polirent-cyan/10 dark:border-polirent-cyan/30 dark:text-polirent-cyan dark:hover:bg-slate-800"
      >
        <Icon size={14}>{iconos.lapiz}</Icon> Editar perfil
      </Link>
    </section>
  )
}
