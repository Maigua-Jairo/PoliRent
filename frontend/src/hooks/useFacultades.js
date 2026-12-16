import { useCallback, useEffect, useState } from 'react'
import { obtenerFacultades, obtenerMensajeError } from '../services/authService.js'

const ERROR_CARGA = 'No se pudo cargar la lista de facultades. Inténtalo nuevamente.'

export default function useFacultades() {
  const [facultades, setFacultades] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [intentos, setIntentos] = useState(0)

  useEffect(() => {
    let activo = true

    obtenerFacultades()
      .then((resultado) => {
        if (!activo) return
        if (!Array.isArray(resultado) || resultado.length === 0) {
          setFacultades([])
          setError(ERROR_CARGA)
          return
        }
        setFacultades(resultado)
      })
      .catch((errorCarga) => {
        if (!activo) return
        setFacultades([])
        setError(obtenerMensajeError(errorCarga))
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [intentos])

  const reintentar = useCallback(() => {
    setFacultades([])
    setCargando(true)
    setError('')
    setIntentos((actual) => actual + 1)
  }, [])

  return { facultades, cargando, error, reintentar }
}
