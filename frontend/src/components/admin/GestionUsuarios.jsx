import { useCallback, useEffect, useMemo, useState } from 'react'
import Alerta from '../Alerta.jsx'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import Icon from '../Icon.jsx'
import {
  cabeceraTablaAdmin,
  Esqueleto,
  tarjetaAdmin,
  tituloSeccionAdmin,
} from '../dashboard/comunes.jsx'
import { iconos } from '../layout/iconos.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import { eliminarUsuario, listarUsuarios } from '../../services/usuarioService.js'

const btnIcono =
  'grid h-9 w-9 place-items-center rounded-lg text-polirent-deep/75 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-500 dark:text-polirent-cyan dark:hover:bg-red-500/10 dark:hover:text-red-400'

const normalizar = (valor) =>
  String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')

const nombreCompleto = (usuario) =>
  [usuario.nombres, usuario.apellidos].filter(Boolean).join(' ') || 'Usuario sin nombre'

export default function GestionUsuarios({ buscar, rol }) {
  const [resultado, setResultado] = useState({ usuarios: [], cargando: true, error: '' })
  const [version, setVersion] = useState(0)
  const [seleccionado, setSeleccionado] = useState(null)
  const [eliminando, setEliminando] = useState(false)
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: '' })

  useEffect(() => {
    const controlador = new AbortController()
    setResultado((actual) => ({ ...actual, cargando: true, error: '' }))
    listarUsuarios(rol ? { rol } : {}, { signal: controlador.signal })
      .then(({ usuarios }) => {
        if (!controlador.signal.aborted) setResultado({ usuarios, cargando: false, error: '' })
      })
      .catch((error) => {
        if (!controlador.signal.aborted) {
          setResultado({ usuarios: [], cargando: false, error: obtenerMensajeError(error) })
        }
      })
    return () => controlador.abort()
  }, [rol, version])

  const cancelarEliminacion = useCallback(() => setSeleccionado(null), [])
  const recargar = () => setVersion((actual) => actual + 1)

  const confirmarEliminacion = async () => {
    if (!seleccionado) return
    setEliminando(true)
    try {
      const respuesta = await eliminarUsuario(seleccionado.id)
      setResultado((actual) => ({
        ...actual,
        usuarios: actual.usuarios.filter((usuario) => usuario.id !== seleccionado.id),
      }))
      setAviso({ tipo: 'exito', texto: respuesta.msg })
    } catch (error) {
      setAviso({ tipo: 'error', texto: obtenerMensajeError(error) })
    } finally {
      setEliminando(false)
      setSeleccionado(null)
    }
  }

  const usuariosVisibles = useMemo(() => {
    const consulta = normalizar(buscar.trim())
    if (!consulta) return resultado.usuarios
    return resultado.usuarios.filter((usuario) =>
      [usuario.nombres, usuario.apellidos, usuario.correo, usuario.cedula, usuario.telefono, usuario.facultad]
        .some((valor) => normalizar(valor).includes(consulta)),
    )
  }, [buscar, resultado.usuarios])

  return (
    <>
      <section aria-labelledby="titulo-usuarios" className={`${tarjetaAdmin} overflow-hidden`}>
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-polirent-cyan/20 p-5 dark:border-polirent-cyan/15">
          <div>
            <h2 id="titulo-usuarios" className={tituloSeccionAdmin}>Usuarios registrados</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Consulta las cuentas y elimina estudiantes. No se pueden eliminar administradores ni cuentas con préstamos sin devolver.
            </p>
          </div>
          <span className="rounded-full bg-polirent-cyan/10 px-3 py-1 text-xs font-semibold text-polirent-deep dark:text-polirent-cyan">
            {usuariosVisibles.length} {usuariosVisibles.length === 1 ? 'usuario' : 'usuarios'}
          </span>
        </div>

        <Alerta tipo={aviso.tipo} className="m-5 mb-0">{aviso.texto}</Alerta>

        {resultado.cargando ? (
          <div className="space-y-3 p-5" role="status" aria-label="Cargando usuarios">
            {[0, 1, 2].map((indice) => <Esqueleto key={indice} className="h-16" />)}
          </div>
        ) : resultado.error ? (
          <div className="space-y-3 p-5">
            <Alerta>{resultado.error}</Alerta>
            <button type="button" onClick={recargar} className="text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
              Reintentar carga
            </button>
          </div>
        ) : usuariosVisibles.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            {buscar || rol ? 'No hay usuarios que coincidan con los filtros.' : 'No hay usuarios registrados.'}
          </p>
        ) : (
          <div className="scroll-tabla overflow-x-auto" role="region" aria-label="Lista de usuarios" tabIndex={0}>
            <table className="w-full min-w-[940px] text-left text-sm" aria-label="Usuarios registrados">
              <thead className={`${cabeceraTablaAdmin} text-xs font-bold tracking-wide uppercase`}>
                <tr>
                  <th scope="col" className="px-5 py-3">N.º</th>
                  <th scope="col" className="px-5 py-3">Nombre</th>
                  <th scope="col" className="px-5 py-3">Correo</th>
                  <th scope="col" className="px-5 py-3">Cédula</th>
                  <th scope="col" className="px-5 py-3">Teléfono</th>
                  <th scope="col" className="px-5 py-3">Facultad</th>
                  <th scope="col" className="px-5 py-3">Rol</th>
                  <th scope="col" className="px-5 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {usuariosVisibles.map((usuario, indice) => {
                  const nombre = nombreCompleto(usuario)
                  const administrador = usuario.rol === 'administrador'
                  const estudiante = usuario.rol === 'estudiante'
                  return (
                    <tr key={usuario.id} className="text-slate-600 transition-colors hover:bg-polirent-cyan/5 dark:text-slate-300 dark:hover:bg-white/[0.03]">
                      <td className="px-5 py-4 font-mono text-xs text-slate-500 dark:text-slate-400">{indice + 1}</td>
                      <td className="px-5 py-4 font-semibold text-polirent-deep dark:text-white">{nombre}</td>
                      <td className="px-5 py-4">{usuario.correo}</td>
                      <td className="px-5 py-4 font-mono text-xs">{usuario.cedula}</td>
                      <td className="px-5 py-4">{usuario.telefono}</td>
                      <td className="max-w-52 truncate px-5 py-4" title={usuario.facultad || 'Sin facultad'}>
                        {usuario.facultad || 'Sin facultad'}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          administrador
                            ? 'bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300'
                            : estudiante
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                        }`}>
                          {administrador ? 'Administrador' : estudiante ? 'Estudiante' : 'Sin rol'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        {estudiante ? (
                          <button
                            type="button"
                            onClick={() => setSeleccionado(usuario)}
                            aria-label={`Eliminar usuario ${nombre}`}
                            title="Eliminar estudiante"
                            className={btnIcono}
                          >
                            <Icon size={18}>{iconos.papelera}</Icon>
                          </button>
                        ) : (
                          <span className="text-slate-400" aria-label="Sin acciones disponibles">—</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <DialogoConfirmacion
        abierto={Boolean(seleccionado)}
        titulo="Eliminar estudiante"
        textoConfirmar="Sí, eliminar usuario"
        textoCancelar="Conservar usuario"
        procesando={eliminando}
        onConfirmar={confirmarEliminacion}
        onCancelar={cancelarEliminacion}
      >
        Se eliminará la cuenta de <strong className="text-slate-800 dark:text-slate-100">{seleccionado ? nombreCompleto(seleccionado) : ''}</strong>,
        junto con su historial de préstamos y notificaciones. No se puede deshacer y el backend rechazará la operación si tiene un recurso sin devolver.
      </DialogoConfirmacion>
    </>
  )
}
