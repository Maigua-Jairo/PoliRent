import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import { TarjetaResumen } from '../components/dashboard/Resumen.jsx'
import {
  cabeceraTablaPanel,
  Esqueleto,
  subtituloPaginaPanel,
  tarjetaPanel,
  tituloPaginaPanel,
  tituloSeccionPanel,
} from '../components/dashboard/comunes.jsx'
import { iconos } from '../components/layout/iconos.jsx'
import DialogoComprobante from '../components/DialogoComprobante.jsx'
import { obtenerMensajeError } from '../services/authService.js'
import { consultarMisPenalizaciones } from '../services/penalizacionService.js'
import { etiquetaTipoPenalizacion, tieneEstadoPenalizacion } from '../utils/penalizaciones.js'

const ETIQUETAS_ESTADO = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  pagada: 'Pagada',
  anulada: 'Anulada',
  parcial: 'Parcial',
}

const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

const formatearFecha = (fecha) => {
  if (!fecha) return '—'
  const valor = new Date(fecha)
  return Number.isNaN(valor.getTime())
    ? '—'
    : new Intl.DateTimeFormat('es-EC', { dateStyle: 'medium', timeZone: 'UTC' }).format(valor)
}

export default function MisPenalizaciones() {
  const [version, setVersion] = useState(0)
  const [datos, setDatos] = useState({
    cargando: true,
    error: '',
    total: 0,
    totalAdeudado: 0,
    totalEnRevision: 0,
    totalAtrasoEnCurso: 0,
    atrasoEnCurso: [],
    penalizaciones: [],
  })
  const [penalizacionComprobante, setPenalizacionComprobante] = useState(null)
  const [mensajeExito, setMensajeExito] = useState('')

  useEffect(() => {
    const controlador = new AbortController()
    const { signal } = controlador

    consultarMisPenalizaciones({}, { signal })
      .then((respuesta) => {
        if (!signal.aborted) {
          setDatos({
            cargando: false,
            error: '',
            total: respuesta.total ?? respuesta.penalizaciones?.length ?? 0,
            totalAdeudado: respuesta.totalAdeudado ?? 0,
            totalEnRevision: respuesta.totalEnRevision ?? 0,
            totalAtrasoEnCurso: respuesta.totalAtrasoEnCurso ?? 0,
            atrasoEnCurso: respuesta.atrasoEnCurso ?? [],
            penalizaciones: respuesta.penalizaciones ?? [],
          })
        }
      })
      .catch((error) => {
        if (!signal.aborted) {
          setDatos((actuales) => ({
            ...actuales,
            cargando: false,
            error: obtenerMensajeError(error),
          }))
        }
      })

    return () => controlador.abort()
  }, [version])

  const reintentar = useCallback(() => {
    setDatos((actuales) => ({ ...actuales, cargando: true, error: '' }))
    setVersion((actual) => actual + 1)
  }, [])

  const metricas = [
    {
      titulo: 'Total adeudado',
      valor: formatearMoneda(datos.totalAdeudado),
      detalle: 'pendientes y en revisión',
      icono: iconos.bolsa,
      tono: 'bg-polirent-deep text-white shadow-polirent-deep/30',
    },
    {
      titulo: 'Atraso en curso',
      valor: formatearMoneda(datos.totalAtrasoEnCurso),
      detalle: `${datos.atrasoEnCurso.length} ${datos.atrasoEnCurso.length === 1 ? 'préstamo vencido' : 'préstamos vencidos'}`,
      icono: iconos.reloj,
      tono: 'bg-polirent-cyan text-[#012434] shadow-polirent-cyan/30',
    },
    {
      titulo: 'Penalizaciones registradas',
      valor: datos.total,
      detalle: 'en tu historial',
      icono: iconos.historial,
      tono: 'bg-polirent-pink text-polirent-deep shadow-polirent-pink/30',
    },
    {
      titulo: 'En revisión',
      valor: formatearMoneda(datos.totalEnRevision),
      detalle: 'comprobantes pendientes de verificación',
      icono: iconos.reloj,
      tono: 'bg-polirent-lime text-polirent-deep shadow-polirent-lime/30',
    },
  ]

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <header>
        <h1 className={tituloPaginaPanel}>Mis penalizaciones</h1>
        <p className={subtituloPaginaPanel}>
          Revisa tus saldos pendientes, atrasos en curso y el historial de penalizaciones.
        </p>
      </header>

      {mensajeExito && <Alerta tipo="exito">{mensajeExito}</Alerta>}

      {datos.error ? (
        <div className="space-y-3">
          <Alerta>{datos.error}</Alerta>
          <button
            type="button"
            onClick={reintentar}
            className="rounded-lg bg-polirent-deep px-4 py-2 text-sm font-semibold text-white hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
          >
            Reintentar
          </button>
        </div>
      ) : (
        <>
          <section aria-label="Resumen de penalizaciones" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metricas.map((metrica) => (
              <TarjetaResumen key={metrica.titulo} {...metrica} cargando={datos.cargando} />
            ))}
          </section>

          <section aria-labelledby="titulo-atrasos-en-curso" className={`${tarjetaPanel} overflow-hidden`}>
            <div className="p-5">
              <h2 id="titulo-atrasos-en-curso" className={tituloSeccionPanel}>
                Atrasos en curso
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Montos calculados al día de hoy para préstamos que aún no se han devuelto.
              </p>
            </div>

            {datos.cargando ? (
              <div className="space-y-2 px-5 pb-5" role="status" aria-label="Cargando atrasos">
                {[0, 1].map((fila) => <Esqueleto key={fila} className="h-12" />)}
              </div>
            ) : !datos.atrasoEnCurso.length ? (
              <p className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400">No tienes atrasos en curso.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <caption className="sr-only">Préstamos con atraso y monto acumulado</caption>
                  <thead className={`text-xs font-bold ${cabeceraTablaPanel}`}>
                    <tr>
                      {['Recurso', 'Precio del recurso', 'Días de atraso', 'Monto acumulado'].map((columna) => (
                        <th key={columna} scope="col" className="px-5 py-3">{columna}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {datos.atrasoEnCurso.map((atraso) => (
                      <tr key={atraso.prestamo} className="text-slate-700 dark:text-slate-300">
                        <td className="px-5 py-3 font-medium text-polirent-deep dark:text-white">
                          {atraso.recurso?.nombre ?? 'Recurso eliminado'}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3">
                          {Number(atraso.recurso?.precio) > 0
                            ? formatearMoneda(atraso.recurso.precio)
                            : 'Sin precio registrado'}
                        </td>
                        <td className="px-5 py-3">{atraso.diasAtraso}</td>
                        <td className="px-5 py-3 font-semibold">{formatearMoneda(atraso.montoAcumulado)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section aria-labelledby="titulo-historial-penalizaciones" className={`${tarjetaPanel} overflow-hidden`}>
            <div className="p-5">
              <h2 id="titulo-historial-penalizaciones" className={tituloSeccionPanel}>
                Historial de penalizaciones
              </h2>
            </div>

            {datos.cargando ? (
              <div className="space-y-2 px-5 pb-5" role="status" aria-label="Cargando penalizaciones">
                {[0, 1, 2].map((fila) => <Esqueleto key={fila} className="h-12" />)}
              </div>
            ) : !datos.penalizaciones.length ? (
              <p className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400">Aún no tienes penalizaciones registradas.</p>
            ) : (
              <div className="max-h-[36rem] overflow-auto">
                <table className="w-full min-w-[1040px] text-left text-sm">
                  <caption className="sr-only">Historial de penalizaciones del estudiante</caption>
                  <thead className={`sticky top-0 text-xs font-bold ${cabeceraTablaPanel}`}>
                    <tr>
                      {['ID', 'Fecha', 'Recurso', 'Precio del recurso', 'Tipo', 'Descripción', 'Monto', 'Estado', 'Fecha de pago', 'Acciones'].map((columna) => (
                        <th key={columna} scope="col" className="px-4 py-3">{columna}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {datos.penalizaciones.map((penalizacion, indice) => (
                      <tr key={penalizacion._id} className="align-top text-slate-700 dark:text-slate-300">
                        <td className="px-4 py-3">{indice + 1}</td>
                        <td className="whitespace-nowrap px-4 py-3">{formatearFecha(penalizacion.fechaRegistro ?? penalizacion.createdAt)}</td>
                        <td className="px-4 py-3 font-medium text-polirent-deep dark:text-white">
                          {penalizacion.recurso?.nombre ?? 'Recurso eliminado'}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          {Number(penalizacion.recurso?.precio) > 0
                            ? formatearMoneda(penalizacion.recurso.precio)
                            : 'Sin precio registrado'}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">{etiquetaTipoPenalizacion(penalizacion)}</td>
                        <td className="max-w-64 whitespace-normal px-4 py-3">{penalizacion.descripcion || '—'}</td>
                        <td className="whitespace-nowrap px-4 py-3 font-semibold">{formatearMoneda(penalizacion.monto)}</td>
                        <td className="px-4 py-3">
                          {ETIQUETAS_ESTADO[penalizacion.estado] ?? penalizacion.estado}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">{formatearFecha(penalizacion.fechaPago)}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              to={`/penalizaciones/${penalizacion._id}`}
                              state={{ penalizacion }}
                              aria-label={`Ver detalle de la penalización de ${penalizacion.recurso?.nombre ?? 'el recurso'}`}
                              title="Ver detalle"
                              className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-polirent-cyan/30 text-polirent-deep transition-colors hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:border-polirent-cyan/20 dark:text-slate-300 dark:hover:bg-polirent-cyan/10 dark:hover:text-polirent-cyan"
                            >
                              <Icon size={17}>{iconos.ojo}</Icon>
                            </Link>
                          {tieneEstadoPenalizacion(penalizacion, ['pendiente', 'en_revision']) && (
                            <button
                              type="button"
                              onClick={() => {
                                setMensajeExito('')
                                setPenalizacionComprobante(penalizacion)
                              }}
                              className="whitespace-nowrap rounded-lg bg-polirent-deep px-3 py-2 text-xs font-semibold text-white hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
                            >
                              Subir comprobante
                            </button>
                          )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
      <DialogoComprobante
        penalizacion={penalizacionComprobante}
        onCerrar={() => setPenalizacionComprobante(null)}
        onExito={(mensaje) => {
          setMensajeExito(mensaje || 'Comprobante enviado para revisión')
          setPenalizacionComprobante(null)
          setDatos((actuales) => ({ ...actuales, cargando: true, error: '' }))
          setVersion((actual) => actual + 1)
        }}
      />
    </div>
  )
}
