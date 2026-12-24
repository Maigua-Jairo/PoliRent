import { useCallback, useEffect, useState } from 'react'
import PenalizacionesAdmin from '../../components/admin/PenalizacionesAdmin.jsx'
import { subtituloPaginaAdmin, tituloPaginaAdmin } from '../../components/dashboard/comunes.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import { listarPenalizaciones } from '../../services/penalizacionService.js'

export default function AdminPenalizaciones() {
  const [version, setVersion] = useState(0)
  const [datos, setDatos] = useState({
    cargando: true,
    error: '',
    penalizaciones: [],
    total: 0,
    totalPendiente: 0,
    totalEnRevision: 0,
  })
  const [estadoConsulta, setEstadoConsulta] = useState('')

  useEffect(() => {
    const controlador = new AbortController()
    const { signal } = controlador

    listarPenalizaciones(estadoConsulta ? { estado: estadoConsulta } : {}, { signal })
      .then((respuesta) => {
        if (!signal.aborted) {
          setDatos({
            cargando: false,
            error: '',
            penalizaciones: respuesta.penalizaciones ?? [],
            total: respuesta.total ?? respuesta.penalizaciones?.length ?? 0,
            totalPendiente: respuesta.totalPendiente ?? 0,
            totalEnRevision: respuesta.totalEnRevision ?? 0,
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
  }, [version, estadoConsulta])

  const recargar = useCallback(() => {
    setDatos((actuales) => ({ ...actuales, cargando: true, error: '' }))
    setVersion((actual) => actual + 1)
  }, [])

  const cambiarEstado = useCallback((estado) => {
    setDatos((actuales) => ({ ...actuales, cargando: true, error: '' }))
    setEstadoConsulta(estado)
  }, [])

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <header>
        <h1 className={tituloPaginaAdmin}>Gestión de penalizaciones</h1>
        <p className={subtituloPaginaAdmin}>
          Este módulo te permite consultar, filtrar y administrar las penalizaciones registradas.
        </p>
      </header>

      <PenalizacionesAdmin {...datos} onActualizar={recargar} onCambiarEstado={cambiarEstado} />
    </div>
  )
}
