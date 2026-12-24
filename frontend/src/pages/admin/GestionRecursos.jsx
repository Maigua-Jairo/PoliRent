import { useCallback, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import DialogoConfirmacion from '../../components/DialogoConfirmacion.jsx'
import Icon from '../../components/Icon.jsx'
import EtiquetaEstado from '../../components/recursos/EtiquetaEstado.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import { ErrorRecursos, SinRecursos } from '../../components/recursos/EstadosLista.jsx'
import {
  botonAdmin,
  cabeceraTablaAdmin,
  Esqueleto,
  tarjetaAdmin,
  subtituloPaginaAdmin,
  tituloPaginaAdmin,
} from '../../components/dashboard/comunes.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import FiltrosTablaAdmin from '../../components/admin/FiltrosTablaAdmin.jsx'
import GestionUsuarios from '../../components/admin/GestionUsuarios.jsx'
import useFiltrosRecursos from '../../hooks/useFiltrosRecursos.js'
import useRecursos from '../../hooks/useRecursos.js'
import { eliminarRecurso } from '../../services/recursoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import { buscarCategoria, ESTADOS } from '../../utils/recursos.jsx'

const btnNuevo = `${botonAdmin} w-full sm:w-auto`
const btnIcono =
  'grid h-9 w-9 place-items-center rounded-lg text-polirent-deep/75 transition-colors hover:bg-polirent-cyan/15 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-polirent-cyan dark:text-polirent-cyan dark:hover:bg-polirent-cyan/10 dark:hover:text-white'
const columnas = 'md:grid md:grid-cols-[6rem_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_8rem] md:items-center md:gap-4'

/* ---------- Gestión de recursos y usuarios del administrador ---------- */
export default function GestionRecursos() {
  const location = useLocation()
  const filtros = useFiltrosRecursos({ incluirCategoria: false })
  const { recursos, cargando, error, recargar } = useRecursos(filtros.filtros)
  const [seccion, setSeccion] = useState('recursos')
  const [buscarUsuario, setBuscarUsuario] = useState('')
  const [rolUsuario, setRolUsuario] = useState('')
  const [aEliminar, setAEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: location.state?.mensaje ?? '' })

  const cancelar = useCallback(() => setAEliminar(null), [])

  const confirmarEliminacion = async () => {
    setEliminando(true)
    try {
      const respuesta = await eliminarRecurso(aEliminar._id)
      setAviso({ tipo: 'exito', texto: respuesta.msg })
      recargar()
    } catch (e) {
      setAviso({ tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setEliminando(false)
      setAEliminar(null)
    }
  }

  const nuevo = (
    <Link to="/admin/recursos/nuevo" className={btnNuevo}>
      <Icon size={18}>{iconos.mas}</Icon> Agregar recurso
    </Link>
  )

  let contenido
  if (cargando) {
    contenido = (
      <div className="space-y-3 p-4" role="status" aria-label="Cargando recursos">
        {[0, 1, 2].map((i) => (
          <Esqueleto key={i} className="h-16" />
        ))}
      </div>
    )
  } else if (error) {
    contenido = (
      <div className="p-6">
        <ErrorRecursos mensaje={error} onReintentar={recargar} />
      </div>
    )
  } else if (!recursos.length) {
    contenido = (
      <div className="p-6">
        <SinRecursos hayFiltros={filtros.hayFiltros} onLimpiar={filtros.limpiar}>
          {!filtros.hayFiltros && nuevo}
        </SinRecursos>
      </div>
    )
  } else {
    contenido = (
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {recursos.map((r, i) => {
          const noSePuedeEliminar = r.estado !== 'disponible'
          return (
            <li
              key={r._id}
              className={`flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 motion-safe:animate-aparecer sm:px-6 ${columnas}`}
              style={{ animationDelay: `${Math.min(i, 11) * 35}ms` }}
            >
              <span className="w-20 shrink-0 font-mono text-xs text-slate-500 sm:w-24 md:w-auto dark:text-slate-400">
                {i + 1}
              </span>
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <ImagenRecurso recurso={r} tamanoIcono={18} className="h-12 w-12 shrink-0 rounded-lg" />
                <span className="min-w-0">
                  <Link
                    to={`/recursos/${r._id}`}
                    className="block truncate text-sm font-semibold text-polirent-deep hover:text-[#01384f] hover:underline dark:text-white dark:hover:text-polirent-cyan"
                  >
                    {r.nombre}
                  </Link>
                  <span className="block truncate text-xs text-slate-600 dark:text-slate-300">{r.descripcion || 'Sin descripción'}</span>
                </span>
              </div>
              <span className="min-w-0 truncate text-center text-sm text-slate-600 dark:text-slate-300">{buscarCategoria(r.categoria).etiqueta}</span>
              <span className="flex justify-center">
                <EtiquetaEstado estado={r.estado} />
              </span>
              <div className="ml-auto flex gap-1 md:ml-0 md:justify-center">
                <Link to={`/recursos/${r._id}`} className={btnIcono} aria-label={`Ver ${r.nombre}`} title="Ver en el catálogo">
                  <Icon size={18}>{iconos.ojo}</Icon>
                </Link>
                <Link to={`/admin/recursos/${r._id}/editar`} className={btnIcono} aria-label={`Editar ${r.nombre}`} title="Editar">
                  <Icon size={18}>{iconos.lapiz}</Icon>
                </Link>
                <button
                  type="button"
                  onClick={() => setAEliminar(r)}
                  disabled={noSePuedeEliminar}
                  title={noSePuedeEliminar ? 'Solo se puede eliminar un recurso disponible' : 'Eliminar'}
                  aria-label={`Eliminar ${r.nombre}`}
                  className={`${btnIcono} hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-red-500/10 dark:hover:text-red-400`}
                >
                  <Icon size={18}>{iconos.papelera}</Icon>
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <div>
        <h1 className={tituloPaginaAdmin}>Gestión de Recursos y Usuarios</h1>
        <p className={subtituloPaginaAdmin}>Administra el inventario de recursos y consulta las cuentas de estudiantes.</p>
      </div>

      <Alerta tipo={aviso.tipo}>{aviso.texto}</Alerta>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {seccion === 'recursos' ? (
          <FiltrosTablaAdmin
            busqueda={filtros.buscar}
            onBusqueda={filtros.onBuscar}
            estado={filtros.estado}
            onEstado={filtros.onEstado}
            estados={ESTADOS}
            etiquetaBusqueda="Buscar recurso..."
          />
        ) : (
          <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-1 sm:flex-row sm:items-center">
            <div className="relative w-full min-w-0 flex-1 sm:max-w-xl">
              <Icon size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
                {iconos.buscar}
              </Icon>
              <input
                type="search"
                value={buscarUsuario}
                onChange={(evento) => setBuscarUsuario(evento.target.value)}
                placeholder="Nombre, correo o cédula..."
                aria-label="Buscar usuarios"
                className="w-full rounded-xl border border-polirent-cyan/35 bg-white py-2.5 pr-4 pl-10 text-sm text-polirent-deep placeholder:text-slate-400 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <select
              value={rolUsuario}
              onChange={(evento) => setRolUsuario(evento.target.value)}
              aria-label="Filtrar usuarios por rol"
              className="w-full appearance-none rounded-xl border border-polirent-cyan/35 bg-white px-3 py-2.5 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none sm:w-48 dark:border-polirent-cyan/25 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="">Todos los roles</option>
              <option value="estudiante">Estudiantes</option>
              <option value="administrador">Administradores</option>
            </select>
          </div>
        )}
        <button
          type="button"
          onClick={() => setSeccion((actual) => (actual === 'recursos' ? 'usuarios' : 'recursos'))}
          aria-pressed={seccion === 'usuarios'}
          className={btnNuevo}
        >
          <Icon size={18}>{seccion === 'recursos' ? iconos.usuarios : iconos.recursos}</Icon>
          {seccion === 'recursos' ? 'Usuarios' : 'Recursos'}
        </button>
        {seccion === 'recursos' && nuevo}
      </div>

      {seccion === 'recursos' ? (
        <section aria-label="Recursos" className={`${tarjetaAdmin} overflow-hidden`}>
          <div
            className="scroll-tabla max-h-[70vh] overflow-y-auto overflow-x-hidden"
            role="region"
            aria-label="Lista de herramientas"
            tabIndex={0}
          >
            <div className="scroll-progreso sticky top-0 z-20 -mb-[3px] h-[3px] bg-polirent-cyan" aria-hidden="true" />
            <div
              className={`sticky top-[3px] z-10 hidden border-b border-polirent-cyan/20 px-6 py-3 text-xs font-bold tracking-wide uppercase md:grid dark:border-polirent-cyan/15 ${cabeceraTablaAdmin} ${columnas}`}
              aria-hidden="true"
            >
              <span>ID</span>
              <span>Recurso</span>
              <span className="text-center">Categoría</span>
              <span className="text-center">Estado</span>
              <span className="text-center">Acciones</span>
            </div>
            {contenido}
          </div>
        </section>
      ) : (
        <GestionUsuarios
          buscar={buscarUsuario}
          rol={rolUsuario}
        />
      )}

      <DialogoConfirmacion
        abierto={Boolean(aEliminar)}
        titulo="Eliminar recurso"
        textoConfirmar="Sí, eliminar"
        procesando={eliminando}
        onConfirmar={confirmarEliminacion}
        onCancelar={cancelar}
      >
        ¿Seguro que deseas eliminar <strong className="text-slate-800 dark:text-slate-100">{aEliminar?.nombre}</strong>? Esta acción no se puede deshacer.
      </DialogoConfirmacion>
    </div>
  )
}
