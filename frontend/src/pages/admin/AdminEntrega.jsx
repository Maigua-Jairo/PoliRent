import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import DialogoEntrega from '../../components/admin/DialogoEntrega.jsx'
import DialogoDevolucion from '../../components/admin/DialogoDevolucion.jsx'
import Alerta from '../../components/Alerta.jsx'
import FiltrosTablaAdmin from '../../components/admin/FiltrosTablaAdmin.jsx'
import Icon from '../../components/Icon.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import {
  cabeceraTablaAdmin,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
} from '../../components/dashboard/comunes.jsx'
import { ESTADOS_PRESTAMO, filtrarPrestamosAdmin } from '../../utils/prestamos.js'

const nombreUsuario = (usuario) => {
  if (!usuario) return 'Sin usuario'
  return [usuario.nombres, usuario.apellidos].filter(Boolean).join(' ')
}

const nombreRecurso = (recurso) => recurso?.nombre ?? 'Recurso eliminado'
const controlAccion = 'rounded-lg border border-polirent-cyan/35 bg-transparent text-polirent-deep transition-colors hover:border-polirent-cyan hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:border-polirent-cyan/25 dark:text-polirent-cyan dark:hover:border-polirent-cyan dark:hover:bg-polirent-cyan/10 dark:hover:text-white'
const enlaceDetalle = `inline-grid h-9 w-9 shrink-0 place-items-center ${controlAccion}`
const botonRegistro = `inline-flex h-9 items-center justify-center whitespace-nowrap px-3 text-xs font-semibold ${controlAccion}`
const fechaMovimiento = (prestamo, esEntrega) => {
  const fecha = esEntrega
    ? prestamo.createdAt
    : prestamo.estado === 'devuelto'
      ? (prestamo.fechaDevolucionReal ?? prestamo.fechaDevolucion)
      : (prestamo.fechaEntregaReal ?? prestamo.fechaEntrega)
  return fecha ? new Date(fecha).toLocaleDateString('es-EC') : 'Sin fecha'
}

export default function AdminEntrega() {
  const { cargando, error, prestamos, recargar } = useDashboardAdmin()
  const [seccion, setSeccion] = useState('entregas')
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('')
  const [aEntregar, setAEntregar] = useState(null)
  const [aDevolver, setADevolver] = useState(null)
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: '' })
  const cerrarEntrega = useCallback(() => setAEntregar(null), [])
  const cerrarDevolucion = useCallback(() => setADevolver(null), [])
  const mostrarResultado = useCallback((resultado) => setAviso(resultado), [])
  const esEntrega = seccion === 'entregas'
  const estadosFlujo = ESTADOS_PRESTAMO.filter((opcion) =>
    esEntrega ? opcion.valor === 'aprobado' : ['entregado', 'devuelto'].includes(opcion.valor),
  )
  const filas = filtrarPrestamosAdmin(prestamos, {
    busqueda,
    estado,
    estadosIncluidos: esEntrega ? ['aprobado'] : ['entregado', 'devuelto'],
  })
  const etiquetaTabla = esEntrega ? 'Tabla de entregas por registrar' : 'Tabla de devoluciones pendientes y registradas'

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <div className="space-y-4">
        <div>
          <h1 className={tituloPaginaAdmin}>Entrega y devolución</h1>
          <p className={subtituloPaginaAdmin}>Registra la entrega de recursos aprobados y su devolución.</p>
        </div>
        <div role="tablist" aria-label="Tipo de movimiento" className="flex flex-wrap gap-2 border-b border-polirent-cyan/20 dark:border-polirent-cyan/15">
          {[
            { valor: 'entregas', etiqueta: 'Entregas', total: prestamos.filter((prestamo) => prestamo.estado === 'aprobado').length },
            { valor: 'devoluciones', etiqueta: 'Devoluciones', total: prestamos.filter((prestamo) => ['entregado', 'devuelto'].includes(prestamo.estado)).length },
          ].map((opcion) => (
            <button
              key={opcion.valor}
              id={`pestana-${opcion.valor}`}
              type="button"
              role="tab"
              aria-selected={seccion === opcion.valor}
              aria-controls="panel-movimientos"
              onClick={() => {
                setSeccion(opcion.valor)
                setEstado('')
              }}
              className={`-mb-px inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                seccion === opcion.valor
                  ? 'border-polirent-cyan text-polirent-deep dark:text-polirent-cyan'
                  : 'border-transparent text-slate-600 hover:text-polirent-deep dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {opcion.etiqueta}
              <span className="rounded-full bg-polirent-cyan/10 px-2 py-0.5 text-xs font-bold tabular-nums text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-lime">{opcion.total}</span>
            </button>
          ))}
        </div>
        <FiltrosTablaAdmin
          busqueda={busqueda}
          onBusqueda={setBusqueda}
          estado={estado}
          onEstado={setEstado}
          estados={estadosFlujo}
          etiquetaBusqueda="Buscar estudiante o recurso..."
        />
      </div>

      <section className={`${tarjetaAdmin} overflow-hidden`}>
        <div
          className="scroll-tabla max-h-[70vh] overflow-y-auto overflow-x-hidden"
          role="region"
          aria-label={etiquetaTabla}
          tabIndex={0}
        >
          <div className="scroll-progreso sticky top-0 z-20 -mb-[3px] h-[3px] bg-polirent-cyan" aria-hidden="true" />
          <div role="tabpanel" id="panel-movimientos" aria-labelledby={`pestana-${seccion}`}>
            <table className="w-full table-fixed text-left text-sm">
              <thead className={`sticky top-[3px] z-10 ${cabeceraTablaAdmin}`}>
                <tr>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">ID</th>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Estudiante</th>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Recurso</th>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">{esEntrega ? 'Fecha de solicitud' : 'Fecha del movimiento'}</th>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Devolución prevista</th>
                  <th scope="col" className="px-2 py-3 text-center font-semibold sm:px-4">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cargando && (
                  <tr>
                    <td colSpan="6" className="px-4 py-6 text-center text-slate-500 dark:text-slate-400">
                      Cargando {esEntrega ? 'entregas' : 'devoluciones'}…
                    </td>
                  </tr>
                )}
                {!cargando && error && (
                  <tr>
                    <td colSpan="6" className="px-4 py-6 text-center text-red-600 dark:text-red-400">{error}</td>
                  </tr>
                )}
                {!cargando && !error && filas.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-4 py-6 text-center text-slate-500 dark:text-slate-400">
                      {busqueda || estado
                        ? `No hay ${esEntrega ? 'entregas' : 'devoluciones'} que coincidan con los filtros.`
                        : esEntrega ? 'No hay entregas pendientes de registrar.' : 'No hay devoluciones registradas ni préstamos pendientes de devolución.'}
                    </td>
                  </tr>
                )}
                {!cargando && !error && filas.map((prestamo, indice) => (
                  <tr key={prestamo._id} className="border-t border-polirent-cyan/10 dark:border-polirent-cyan/10">
                    <td className="px-2 py-3 font-mono text-xs text-slate-500 sm:px-4 dark:text-slate-400">{indice + 1}</td>
                    <td className="break-words px-2 py-3 font-medium text-slate-700 sm:px-4 dark:text-slate-200">{nombreUsuario(prestamo.usuario)}</td>
                    <td className="break-words px-2 py-3 font-semibold text-polirent-deep sm:px-4 dark:text-white">{nombreRecurso(prestamo.recurso)}</td>
                    <td className="break-words px-2 py-3 text-slate-600 sm:px-4 dark:text-slate-300">
                      {fechaMovimiento(prestamo, esEntrega)}
                    </td>
                    <td className="break-words px-2 py-3 text-slate-600 sm:px-4 dark:text-slate-300">
                      {prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion
                        ? new Date(prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion).toLocaleDateString('es-EC')
                        : 'Sin fecha'}
                    </td>
                    <td className="px-2 py-3 text-center sm:px-4">
                      {esEntrega ? (
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/admin/entrega/${prestamo._id}`}
                            state={{ prestamo, tipoMovimiento: 'entrega' }}
                            aria-label={`Ver detalle de entrega de ${nombreRecurso(prestamo.recurso)}`}
                            className={enlaceDetalle}
                          >
                            <Icon size={17}>{iconos.ojo}</Icon>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setAEntregar(prestamo)}
                            aria-label={`Registrar entrega de ${nombreRecurso(prestamo.recurso)}`}
                            className={botonRegistro}
                          >
                            Registrar entrega
                          </button>
                        </div>
                      ) : prestamo.estado === 'entregado' ? (
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/admin/entrega/${prestamo._id}`}
                            state={{ prestamo, tipoMovimiento: 'devolucion' }}
                            aria-label={`Ver detalle de devolución de ${nombreRecurso(prestamo.recurso)}`}
                            className={enlaceDetalle}
                          >
                            <Icon size={17}>{iconos.ojo}</Icon>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setADevolver(prestamo)}
                            aria-label={`Registrar devolución de ${nombreRecurso(prestamo.recurso)}`}
                            className={botonRegistro}
                          >
                            Registrar devolución
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/admin/entrega/${prestamo._id}`}
                            state={{ prestamo, tipoMovimiento: 'devolucion' }}
                            aria-label={`Ver detalle de devolución de ${nombreRecurso(prestamo.recurso)}`}
                            className={enlaceDetalle}
                          >
                            <Icon size={17}>{iconos.ojo}</Icon>
                          </Link>
                          <span className="inline-flex rounded-full bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                            Devolución registrada
                          </span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Alerta tipo={aviso.tipo}>{aviso.texto}</Alerta>
      <DialogoEntrega
        prestamo={aEntregar}
        onCerrar={cerrarEntrega}
        onResultado={mostrarResultado}
        onRecargar={recargar}
      />
      <DialogoDevolucion
        prestamo={aDevolver}
        onCerrar={cerrarDevolucion}
        onResultado={mostrarResultado}
        onRecargar={recargar}
      />
    </div>
  )
}
