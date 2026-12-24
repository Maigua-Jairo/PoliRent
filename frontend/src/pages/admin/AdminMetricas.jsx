import { useEffect, useState } from 'react'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import {
  botonAdmin,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
  tituloSeccionAdmin,
} from '../../components/dashboard/comunes.jsx'
import { buscarEstado, CATEGORIAS } from '../../utils/recursos.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import {
  consultarReportePenalizaciones,
  consultarReportePrestamos,
  consultarReporteRecursos,
} from '../../services/reporteService.js'
import { descargarArchivo } from '../../utils/reporte.js'
import SelectorSeccionesPenalizacion from '../../components/SelectorSeccionesPenalizacion.jsx'

const coloresCategoria = {
  tecnico: '#28afcb',
  academico: '#014e6a',
  recreativo: '#ff3d8e',
  sin_categoria: '#d8ff00',
}
const estadosAprobados = new Set(['aprobado', 'entregado', 'devuelto'])
const formatearNumero = (valor) => valor === '—' ? valor : new Intl.NumberFormat('es-EC').format(Number(valor ?? 0))
const formatearMoneda = (valor) => new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(valor ?? 0))
const formatearPorcentaje = (valor) => new Intl.NumberFormat('es-EC', { maximumFractionDigits: 1 }).format(Number(valor ?? 0))
const etiquetasRazon = {
  perdido: 'Pérdida',
  danos_frecuentes: 'Daños frecuentes',
  alta_demanda: 'Alta demanda',
  en_mantenimiento: 'En mantenimiento',
}
const etiquetasTipoPenalizacion = {
  atraso: 'Atraso',
  danio: 'Daño o incompleto',
  perdida: 'Pérdida',
}
const seccionesMetricas = [
  { id: 'resumen', etiqueta: 'Resumen' },
  { id: 'recaudacion', etiqueta: 'Recaudación por penalizaciones' },
  { id: 'analisis', etiqueta: 'Tendencias y reportes' },
]

const fechaISO = (fecha) => {
  const anio = fecha.getFullYear()
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${anio}-${mes}-${dia}`
}

const obtenerRangoFechas = (periodo, fechaActual) => {
  const hoy = new Date(fechaActual)
  const desde = new Date(hoy)
  desde.setDate(desde.getDate() - Number(periodo) + 1)
  return { desde: fechaISO(desde), hasta: fechaISO(hoy) }
}

const errorDeRango = (rango, hoy) => {
  if (!rango.desde || !rango.hasta) return 'Selecciona una fecha inicial y una fecha final.'
  if (rango.desde > rango.hasta) return 'La fecha inicial no puede ser posterior a la fecha final.'
  if (rango.hasta > hoy) return 'La fecha final no puede ser futura.'
  return ''
}

const fechaLegible = (fecha) => {
  if (!fecha) return ''
  const [anio, mes, dia] = fecha.split('-')
  return `${dia}/${mes}/${anio}`
}

function Tendencia({ prestamos, rango }) {
  const [anioInicio, mesInicio, diaInicio] = rango.desde.split('-').map(Number)
  const [anioFin, mesFin, diaFin] = rango.hasta.split('-').map(Number)
  const inicio = new Date(anioInicio, mesInicio - 1, diaInicio)
  inicio.setHours(0, 0, 0, 0)
  const dias = Math.max(
    1,
    Math.round((
      Date.UTC(anioFin, mesFin - 1, diaFin)
      - Date.UTC(anioInicio, mesInicio - 1, diaInicio)
    ) / 86_400_000) + 1,
  )
  const series = [
    { key: 'solicitadas', label: 'Solicitudes', color: '#28afcb', incluir: () => true },
    { key: 'aprobadas', label: 'Aprobadas', color: '#014e6a', incluir: (p) => estadosAprobados.has(p.estado) },
    { key: 'canceladas', label: 'Canceladas', color: '#ff3d8e', incluir: (p) => p.estado === 'cancelado' },
  ].map((serie) => ({
    ...serie,
    valores: Array.from({ length: dias }, (_, indice) => {
      const fecha = new Date(inicio)
      fecha.setDate(inicio.getDate() + indice)
      const clave = fechaISO(fecha)
      return prestamos.filter((prestamo) =>
        prestamo.solicitadoEl?.slice(0, 10) === clave && serie.incluir(prestamo),
      ).length
    }),
  }))
  if (!series[0].valores.some((valor) => valor > 0)) {
    return <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">No hay solicitudes en el período seleccionado.</p>
  }
  const maximo = Math.max(...series.flatMap((serie) => serie.valores), 1)
  const etiquetas = [0, 0.25, 0.5, 0.75, 1].map((fraccion) => {
    const fecha = new Date(inicio)
    fecha.setDate(inicio.getDate() + Math.round((dias - 1) * fraccion))
    return { dia: Math.round((dias - 1) * fraccion), texto: fecha.toLocaleDateString('es-EC', { day: 'numeric', month: 'short' }) }
  })

  return (
    <div className="rounded-2xl border border-polirent-cyan/20 bg-polirent-cyan/5 p-4 dark:border-polirent-cyan/15 dark:bg-slate-800/60">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className={tituloSeccionAdmin}>Tendencia de Préstamos</h2>
        <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-300">
          {series.map((serie) => (
            <span key={serie.key} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: serie.color }} />
              {serie.label}
            </span>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 600 220" preserveAspectRatio="none" className="h-52 w-full" role="img" aria-label="Solicitudes por día dentro del período seleccionado">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="0" x2="600" y1={30 + i * 42} y2={30 + i * 42} stroke="#cbd5e1" strokeDasharray="5 8" />
        ))}
        {series.map(({ key, valores, color }) => {
          const points = valores
            .map((valor, indice) => `${(indice / Math.max(dias - 1, 1)) * 600},${190 - (valor / maximo) * 150}`)
            .join(' ')
          return <polyline key={key} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" points={points} />
        })}
      </svg>
      <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
        {etiquetas.map((etiqueta) => <span key={etiqueta.dia}>{etiqueta.texto}</span>)}
      </div>
    </div>
  )
}

function DonutChart({ items }) {
  const total = items.reduce((acc, item) => acc + item.value, 0)
  const gradient = items.reduce(
    (resultado, item) => {
      const inicio = resultado.offset
      const fin = inicio + (total ? (item.value / total) * 100 : 0)
      return {
        offset: fin,
        stops: [...resultado.stops, `${item.color} ${inicio}% ${fin}%`],
      }
    },
    { offset: 0, stops: [] },
  ).stops.join(', ')

  if (!items.length) {
    return <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">No hay préstamos registrados en este período.</p>
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 sm:justify-start">
      <div className="relative h-40 w-40 shrink-0 rounded-full" style={{ background: `conic-gradient(${gradient})` }}>
        <div className="absolute inset-[16%] rounded-full bg-white dark:bg-slate-900" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-extrabold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearNumero(total)}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Préstamos</div>
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
              <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span>{item.label}</span>
            </div>
            <span className="font-bold tabular-nums text-polirent-deep dark:text-polirent-lime">{item.porcentaje}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AdminMetricas() {
  const { cargando, error, errorMetricas, metricas } = useDashboardAdmin()
  const [seccionActiva, setSeccionActiva] = useState('resumen')
  const [periodo, setPeriodo] = useState('30')
  const [fechaActual, setFechaActual] = useState(() => new Date())
  const [rangoPersonalizado, setRangoPersonalizado] = useState(null)
  const [tipoReporte, setTipoReporte] = useState('prestamos')
  const rango = periodo === 'personalizado' && rangoPersonalizado
    ? rangoPersonalizado
    : obtenerRangoFechas(periodo === 'personalizado' ? '30' : periodo, fechaActual)
  const identificadorRango = `${rango.desde}:${rango.hasta}`
  const errorRango = errorDeRango(rango, fechaISO(fechaActual))
  const [reportes, setReportes] = useState({
    rango: identificadorRango,
    cargando: true,
    error: '',
    errores: { prestamos: '', recursos: '', penalizaciones: '' },
    prestamos: [],
    recursos: [],
    penalizaciones: [],
    totalPenalizaciones: 0,
    totalMontoPenalizaciones: 0,
  })
  const [generando, setGenerando] = useState(false)
  const [errorGeneracion, setErrorGeneracion] = useState('')
  const cargandoReportes = !errorRango && (reportes.cargando || reportes.rango !== identificadorRango)

  useEffect(() => {
    const controlador = new AbortController()
    if (errorRango) return () => controlador.abort()

    const rangoConsulta = { desde: rango.desde, hasta: rango.hasta }
    Promise.allSettled([
      consultarReportePrestamos(rangoConsulta),
      consultarReporteRecursos(rangoConsulta),
      consultarReportePenalizaciones(rangoConsulta),
    ])
      .then(([resultadoPrestamos, resultadoRecursos, resultadoPenalizaciones]) => {
        if (controlador.signal.aborted) return
        const obtenerDatos = (resultado, campo, nombre) => {
          if (resultado.status === 'rejected') {
            return { datos: [], error: `${nombre}: ${obtenerMensajeError(resultado.reason)}` }
          }
          const datos = resultado.value?.[campo]
          if (!Array.isArray(datos)) {
            return { datos: [], error: `El reporte de ${nombre.toLowerCase()} no tiene un formato válido.` }
          }
          return { datos, error: '' }
        }
        const resultadoDatosPrestamos = obtenerDatos(resultadoPrestamos, 'prestamos', 'Préstamos')
        const resultadoDatosRecursos = obtenerDatos(resultadoRecursos, 'recursos', 'Recursos')
        const resultadoDatosPenalizaciones = obtenerDatos(resultadoPenalizaciones, 'penalizaciones', 'Penalizaciones')
        const errores = {
          prestamos: resultadoDatosPrestamos.error,
          recursos: resultadoDatosRecursos.error,
          penalizaciones: resultadoDatosPenalizaciones.error,
        }
        const erroresReporte = Object.values(errores).filter(Boolean)
        setReportes({
          rango: identificadorRango,
          cargando: false,
          error: erroresReporte.join(' '),
          errores,
          prestamos: resultadoDatosPrestamos.datos,
          recursos: resultadoDatosRecursos.datos,
          penalizaciones: resultadoDatosPenalizaciones.datos,
          totalPenalizaciones: resultadoPenalizaciones.status === 'fulfilled' ? resultadoPenalizaciones.value.total ?? 0 : 0,
          totalMontoPenalizaciones: resultadoPenalizaciones.status === 'fulfilled' ? resultadoPenalizaciones.value.totalMonto ?? 0 : 0,
        })
      })
      .catch((e) => {
        if (!controlador.signal.aborted) {
          setReportes((actual) => ({
            ...actual,
            rango: identificadorRango,
            cargando: false,
            error: obtenerMensajeError(e),
          }))
        }
      })

    return () => controlador.abort()
  }, [errorRango, identificadorRango, rango.desde, rango.hasta])

  const generarReporte = async () => {
    if (errorRango || reportes.errores[tipoReporte]) return
    setGenerando(true)
    setErrorGeneracion('')
    try {
      const { generarReportePDF } = await import('../../utils/reportePDF.js')
      const archivo = generarReportePDF(tipoReporte, reportes, rango)
      descargarArchivo(archivo, `reporte-polirent-${tipoReporte}-${rango.hasta}.pdf`, 'application/pdf')
    } catch (e) {
      setErrorGeneracion(obtenerMensajeError(e))
    } finally {
      setGenerando(false)
    }
  }

  const actualizarFecha = (campo) => (evento) => {
    const valor = evento.target.value
    setRangoPersonalizado((actual) => ({ ...(actual ?? rango), [campo]: valor }))
    setPeriodo('personalizado')
  }

  const prestamos = reportes.prestamos
  const aprobadas = prestamos.filter((prestamo) => estadosAprobados.has(prestamo.estado)).length
  const usuariosActivos = new Set(prestamos.map((prestamo) => prestamo.correo).filter(Boolean)).size
  const totalUsos = reportes.recursos.reduce((total, recurso) => total + recurso.vecesPrestado, 0)
  const usoPorCategoria = reportes.recursos.reduce((uso, recurso) => {
    if (recurso.vecesPrestado > 0) uso[recurso.categoria] = (uso[recurso.categoria] ?? 0) + recurso.vecesPrestado
    return uso
  }, {})
  const categoriaItems = Object.entries(usoPorCategoria).map(([valor, total]) => ({
    label: CATEGORIAS.find((categoria) => categoria.valor === valor)?.etiqueta ?? valor,
    value: total,
    porcentaje: totalUsos ? Math.round((total / totalUsos) * 100) : 0,
    color: coloresCategoria[valor] ?? '#28afcb',
  }))
  const resumen = [
    { label: 'Total de Recursos', valor: metricas ? metricas.recursos?.total ?? 0 : '—', color: '#28afcb' },
    { label: 'Solicitudes Totales', valor: reportes.errores.prestamos ? '—' : prestamos.length, color: '#014e6a' },
    { label: 'Solicitudes Aprobadas', valor: reportes.errores.prestamos ? '—' : aprobadas, color: '#d8ff00' },
    { label: 'Usuarios Activos', valor: reportes.errores.prestamos ? '—' : usuariosActivos, color: '#ff3d8e' },
  ]
  const recursosMasSolicitados = [...reportes.recursos]
    .sort((a, b) => b.vecesPrestado - a.vecesPrestado)
    .slice(0, 5)

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className={tituloPaginaAdmin}>Métricas y Reportes</h1>
          <p className={subtituloPaginaAdmin}>Este módulo te permite visualizar el rendimiento del sistema y generar reportes detallados.</p>
        </div>
        <div className="grid gap-3 rounded-2xl border border-polirent-cyan/25 bg-polirent-surface p-4 text-sm dark:border-polirent-cyan/20 dark:bg-slate-900 sm:grid-cols-[auto_1fr_1fr] sm:items-end">
          <label className="flex flex-col gap-1 font-semibold text-polirent-deep dark:text-polirent-cyan">
            Período
            <select
              aria-label="Período de métricas"
              value={periodo}
              onChange={(evento) => {
                const valor = evento.target.value
                setFechaActual(new Date())
                if (valor === 'personalizado') {
                  setRangoPersonalizado(rango)
                  setPeriodo(valor)
                } else {
                  setPeriodo(valor)
                  setRangoPersonalizado(null)
                }
              }}
              className="min-h-10 rounded-lg border border-polirent-cyan/35 bg-white px-3 font-semibold text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="7">Últimos 7 días</option>
              <option value="30">Últimos 30 días</option>
              <option value="90">Últimos 90 días</option>
              <option value="personalizado">Rango personalizado</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-semibold text-polirent-deep dark:text-polirent-cyan">
            Desde
            <input
              type="date"
              aria-label="Fecha desde"
              value={rango.desde}
              max={fechaISO(fechaActual)}
              onChange={actualizarFecha('desde')}
              className="min-h-10 rounded-lg border border-polirent-cyan/35 bg-white px-3 font-normal text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
          <label className="flex flex-col gap-1 font-semibold text-polirent-deep dark:text-polirent-cyan">
            Hasta
            <input
              type="date"
              aria-label="Fecha hasta"
              value={rango.hasta}
              max={fechaISO(fechaActual)}
              onChange={actualizarFecha('hasta')}
              className="min-h-10 rounded-lg border border-polirent-cyan/35 bg-white px-3 font-normal text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300 sm:col-span-3">
            Rango aplicado: {fechaLegible(rango.desde) || '—'} al {fechaLegible(rango.hasta) || '—'}.
          </p>
        </div>
      </div>

      <SelectorSeccionesPenalizacion
        secciones={seccionesMetricas}
        activa={seccionActiva}
        onCambiar={setSeccionActiva}
        idBase="metricas-admin"
        ariaLabel="Secciones de métricas"
      />

      {errorRango && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{errorRango}</p>}
      {(cargando || cargandoReportes) && <p className="text-sm text-slate-500 dark:text-slate-400">Cargando métricas…</p>}
      {!cargando && error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {!cargando && errorMetricas && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{errorMetricas}</p>}
      {!cargandoReportes && reportes.error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{reportes.error}</p>}
      {errorGeneracion && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{errorGeneracion}</p>}

      {!errorRango && !cargando && !cargandoReportes && (
        <div
          role="tabpanel"
          id="metricas-admin-panel"
          aria-labelledby={`metricas-admin-tab-${seccionActiva}`}
          tabIndex={0}
          className="space-y-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-polirent-cyan"
        >
          {seccionActiva === 'resumen' && (
            <>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {resumen.map((item) => (
                  <div key={item.label} className={`${tarjetaAdmin} p-4`}>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{item.label}</p>
                    <p className="mt-2 text-4xl font-extrabold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearNumero(item.valor)}</p>
                    <div className="mt-3 h-1 rounded-full" style={{ backgroundColor: item.color }} />
                  </div>
                ))}
              </div>

              <div className="grid items-start gap-6 xl:grid-cols-2">
                <section aria-labelledby="titulo-penalizaciones-resumen" className={`${tarjetaAdmin} p-5`}>
                  <div className="mb-5">
                    <h2 id="titulo-penalizaciones-resumen" className={tituloSeccionAdmin}>Penalizaciones</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Resumen por estado y monto vigente por tipo.</p>
                  </div>
                  {metricas?.penalizaciones ? (
                    <>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {[
                          { etiqueta: 'Pendientes', cantidad: metricas.penalizaciones.pendientes?.cantidad, monto: metricas.penalizaciones.pendientes?.monto },
                          { etiqueta: 'Parciales', cantidad: metricas.penalizaciones.parciales?.cantidad, monto: null },
                          { etiqueta: 'Pagadas', cantidad: metricas.penalizaciones.pagadas?.cantidad, monto: metricas.penalizaciones.pagadas?.monto },
                          { etiqueta: 'Anuladas', cantidad: metricas.penalizaciones.anuladas?.cantidad, monto: null },
                        ].map((item) => (
                          <div key={item.etiqueta} className="rounded-xl bg-polirent-cyan/5 p-3 ring-1 ring-polirent-cyan/10 dark:bg-slate-800/70 dark:ring-polirent-cyan/10">
                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{item.etiqueta}</p>
                            <p className="mt-1 text-2xl font-extrabold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearNumero(item.cantidad)}</p>
                            {item.monto !== null && <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{formatearMoneda(item.monto)}</p>}
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-4 text-sm dark:border-slate-700">
                        {[
                          ['Atraso', metricas.penalizaciones.montoPorTipo?.atraso],
                          ['Daño o incompleto', metricas.penalizaciones.montoPorTipo?.danio],
                          ['Pérdida', metricas.penalizaciones.montoPorTipo?.perdida],
                        ].map(([etiqueta, monto]) => (
                          <p key={etiqueta} className="text-slate-600 dark:text-slate-300">
                            {etiqueta}: <span className="font-semibold text-polirent-deep dark:text-polirent-lime">{formatearMoneda(monto)}</span>
                          </p>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">Resumen de penalizaciones no disponible.</p>
                  )}
                </section>

                <section aria-labelledby="titulo-reposicion" className={`${tarjetaAdmin} p-5`}>
                  <div className="mb-5">
                    <h2 id="titulo-reposicion" className={tituloSeccionAdmin}>Recursos por reponer o ampliar</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Prioridad según pérdidas, incidentes, demanda y mantenimiento.</p>
                  </div>
                  {Array.isArray(metricas?.recursosParaReponer) ? (
                    metricas.recursosParaReponer.length ? (
                      <ul className="space-y-3">
                        {metricas.recursosParaReponer.map((item) => (
                          <li key={item.recurso?._id ?? item.recurso?.nombre} className="rounded-xl border border-polirent-cyan/20 p-3 dark:border-polirent-cyan/15">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate font-semibold text-polirent-deep dark:text-white">{item.recurso?.nombre ?? 'Recurso sin nombre'}</p>
                                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                  {buscarEstado(item.recurso?.estado).etiqueta} · {formatearNumero(item.vecesPrestado)} préstamos · {formatearNumero(item.incidentes)} incidentes
                                </p>
                              </div>
                              <span className="shrink-0 rounded-full bg-polirent-cyan/10 px-2.5 py-1 text-xs font-semibold text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-cyan">
                                {formatearNumero(item.ocupacion30Dias)} % de ocupación
                              </span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {(item.razones ?? []).map((razon) => (
                                <span key={razon} className="rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                                  {etiquetasRazon[razon] ?? razon}
                                </span>
                              ))}
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">No hay recursos que requieran reposición o ampliación.</p>
                    )
                  ) : (
                    <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">Datos de reposición no disponibles.</p>
                  )}
                </section>
              </div>
            </>
          )}

          {seccionActiva === 'recaudacion' && (
            <section aria-label="Recaudación de penalizaciones" className={`${tarjetaAdmin} p-5`}>
              {metricas?.penalizaciones?.recaudado ? (
                <>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className={tituloSeccionAdmin}>Recaudación por penalizaciones</h2>
                    <p>
                      <span className="mr-2 text-sm text-slate-500 dark:text-slate-400">Total recaudado</span>
                      <strong className="text-lg font-bold tabular-nums text-polirent-deep dark:text-polirent-lime">
                        {formatearMoneda(metricas.penalizaciones.recaudado.total)}
                      </strong>
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Solo incluye penalizaciones pagadas.</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-polirent-cyan dark:text-polirent-cyan">Por recurso</h3>
                      {metricas.penalizaciones.recaudado.porRecurso?.length ? (
                        <ul className="max-h-52 space-y-2 overflow-y-auto">
                          {metricas.penalizaciones.recaudado.porRecurso.map((item) => (
                            <li key={item.recurso ?? item.nombre} className="flex items-start justify-between gap-3 text-sm">
                              <span className="min-w-0">
                                <span className="block truncate font-medium text-slate-700 dark:text-slate-200">{item.nombre}</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                  {formatearNumero(item.cantidad)} {item.cantidad === 1 ? 'penalización' : 'penalizaciones'}
                                </span>
                              </span>
                              <span className="shrink-0 text-right">
                                <span className="block font-semibold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearMoneda(item.monto)}</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">{formatearPorcentaje(item.porcentaje)} %</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-500 dark:text-slate-400">Sin recaudación por recurso.</p>
                      )}
                    </div>
                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-polirent-cyan dark:text-polirent-cyan">Por tipo</h3>
                      {metricas.penalizaciones.recaudado.porTipo?.length ? (
                        <ul className="space-y-2">
                          {metricas.penalizaciones.recaudado.porTipo.map((item) => (
                            <li key={item.tipo} className="flex items-center justify-between gap-3 text-sm">
                              <span>
                                <span className="block font-medium text-slate-700 dark:text-slate-200">
                                  {etiquetasTipoPenalizacion[item.tipo] ?? item.tipo}
                                </span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                  {formatearNumero(item.cantidad)} {item.cantidad === 1 ? 'penalización' : 'penalizaciones'}
                                </span>
                              </span>
                              <span className="text-right">
                                <span className="block font-semibold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearMoneda(item.monto)}</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">{formatearPorcentaje(item.porcentaje)} %</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-500 dark:text-slate-400">Sin recaudación por tipo.</p>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">Datos de recaudación no disponibles.</p>
              )}
            </section>
          )}

          {seccionActiva === 'analisis' && (
            <>
              <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
                <section className={`${tarjetaAdmin} p-4`}>
                  {reportes.errores.prestamos ? (
                    <p className="text-sm text-red-600 dark:text-red-400">No se pudo cargar la tendencia de préstamos.</p>
                  ) : (
                    <Tendencia prestamos={prestamos} rango={rango} />
                  )}
                </section>
                <section className={`${tarjetaAdmin} p-4`}>
                  <h2 className={`mb-4 ${tituloSeccionAdmin}`}>Distribución por Categoría</h2>
                  {reportes.errores.recursos ? (
                    <p className="text-sm text-red-600 dark:text-red-400">No se pudo cargar la distribución por categoría.</p>
                  ) : (
                    <DonutChart items={categoriaItems} />
                  )}
                </section>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
                <section className={`${tarjetaAdmin} p-4`}>
                  <h2 className={`mb-4 ${tituloSeccionAdmin}`}>Recursos Más Solicitados</h2>
                  {reportes.errores.recursos ? (
                    <p className="text-sm text-red-600 dark:text-red-400">No se pudieron cargar los recursos más solicitados.</p>
                  ) : recursosMasSolicitados.length ? (
                    <div className="space-y-4">
                      {recursosMasSolicitados.map((recurso, indice) => {
                        const maximo = Math.max(...recursosMasSolicitados.map((item) => item.vecesPrestado), 1)
                        return (
                          <div key={recurso.recurso} className="flex items-center gap-3">
                            <span className="w-7 text-sm font-bold text-slate-500 dark:text-slate-400">{indice + 1}.</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-3">
                                <p className="truncate text-sm font-semibold text-polirent-deep dark:text-white">{recurso.recurso}</p>
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-300">{recurso.vecesPrestado} préstamos</span>
                              </div>
                              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                                <div className="h-full rounded-full bg-gradient-to-r from-polirent-deep via-polirent-cyan to-polirent-pink" style={{ width: `${(recurso.vecesPrestado / maximo) * 100}%` }} />
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">No hay préstamos registrados en este período.</p>
                  )}
                </section>

                <section className={`${tarjetaAdmin} p-4`}>
                  <h2 className={`mb-4 ${tituloSeccionAdmin}`}>Reporte Rápido</h2>
                  <div className="space-y-3">
                    {[
                      { id: 'prestamos', etiqueta: 'Reporte de préstamos', icono: '📊' },
                      { id: 'recursos', etiqueta: 'Reporte de recursos', icono: '📦' },
                      { id: 'penalizaciones', etiqueta: 'Reporte de penalizaciones', icono: '⚠️' },
                    ].map((reporte) => (
                      <button
                        key={reporte.id}
                        type="button"
                        aria-pressed={tipoReporte === reporte.id}
                        onClick={() => setTipoReporte(reporte.id)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm font-medium transition ${
                          tipoReporte === reporte.id
                            ? 'border-polirent-cyan bg-polirent-cyan/10 text-polirent-deep dark:border-polirent-cyan/50 dark:bg-polirent-cyan/10 dark:text-polirent-cyan'
                            : 'border-polirent-cyan/20 bg-polirent-surface text-slate-700 hover:border-polirent-cyan/60 hover:bg-polirent-cyan/5 dark:border-polirent-cyan/15 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-cyan">{reporte.icono}</span>
                        {reporte.etiqueta}
                      </button>
                    ))}
                  </div>
                  {tipoReporte === 'penalizaciones' && (
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      {reportes.errores.penalizaciones
                        ? 'No fue posible cargar el reporte de penalizaciones.'
                        : `${formatearNumero(reportes.totalPenalizaciones)} registros · ${formatearMoneda(reportes.totalMontoPenalizaciones)} no anulados en el período.`}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={generarReporte}
                    disabled={generando || cargandoReportes || Boolean(errorRango) || Boolean(reportes.errores[tipoReporte])}
                    className={`${botonAdmin} mt-5 w-full py-3`}
                  >
                    {generando ? 'Generando…' : 'Generar Reporte PDF'}
                  </button>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Se aplicará el rango seleccionado: {fechaLegible(rango.desde)} al {fechaLegible(rango.hasta)}.
                  </p>
                </section>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
