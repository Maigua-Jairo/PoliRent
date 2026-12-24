import { useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import Alerta from '../Alerta.jsx'
import { Field } from '../auth/AuthLayout.jsx'
import { btnSecondary, inputClass } from '../auth/authStyles.jsx'
import { botonPanel } from '../dashboard/comunes.jsx'
import IndicadorPasos from '../IndicadorPasos.jsx'
import { obtenerTerminosPrestamo, solicitarPrestamo } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import { regla } from '../../utils/validaciones.js'
import {
  DIAS_MAX_PRESTAMO,
  fechaDevolucionISO,
  MOTIVO_MAX,
  normalizarFechaRetiro,
  normalizarOrtografiaTerminos,
  validarFechaDevolucion,
  validarFechaEntrega,
  validarMotivo,
} from '../../utils/prestamos.js'

const fechaRetiroParaEnviar = (fecha, hora) => normalizarFechaRetiro(fecha, hora, new Date())
const PASOS_RESERVA = ['Docente', 'Fechas y unidades', 'Términos', 'Confirmación']
const CONDICION_USO_CAMPUS = 'El recurso no puede salir del campus de la EPN y debe utilizarse únicamente dentro de sus instalaciones.'
const CAMPOS_POR_PASO = [
  ['docenteNombre', 'docenteCorreo', 'docenteTelefono'],
  ['fechaRetiro', 'horaRetiro', 'cantidad', 'fechaDevolucion', 'horaDevolucion'],
  ['motivoPrestamo', 'aceptaTerminos'],
]

/* ---------- Solicitud de préstamo de un recurso disponible (HU-008) ---------- */
export default function FormularioSolicitud({ recurso, terminosInicial = null, onCancelar }) {
  const navigate = useNavigate()
  const [hoy] = useState(() => new Date())
  const [paso, setPaso] = useState(1)
  const [errorServidor, setErrorServidor] = useState('')
  const [terminos, setTerminos] = useState(terminosInicial)
  const [errorTerminos, setErrorTerminos] = useState('')
  const [reintentosTerminos, setReintentosTerminos] = useState(0)
  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      fechaRetiro: '',
      horaRetiro: '',
      fechaDevolucion: '',
      horaDevolucion: '',
      cantidad: 1,
      motivoPrestamo: '',
      docenteNombre: '',
      docenteCorreo: '',
      docenteTelefono: '',
      aceptaTerminos: false,
    },
  })
  const motivoPrestamo = useWatch({ control, name: 'motivoPrestamo' }) ?? ''
  const [fechaRetiro, horaRetiro, horaDevolucion] = useWatch({
    control,
    name: ['fechaRetiro', 'horaRetiro', 'horaDevolucion'],
  })
  const valoresSolicitud = useWatch({ control }) ?? {}
  const cantidadDisponible = Number(recurso.cantidadDisponible ?? recurso.cantidad ?? 1)
  const cantidadMaxima = Math.min(10, Math.max(1, Number(recurso.cantidad) || 1))

  useEffect(() => {
    if (terminosInicial) return undefined
    const controlador = new AbortController()
    let vigente = true
    obtenerTerminosPrestamo({ signal: controlador.signal })
      .then((respuesta) => {
        if (vigente) {
          setTerminos(respuesta)
          setErrorTerminos('')
        }
      })
      .catch((error) => {
        if (vigente && !controlador.signal.aborted) setErrorTerminos(obtenerMensajeError(error))
      })
    return () => {
      vigente = false
      controlador.abort()
    }
  }, [reintentosTerminos, terminosInicial])

  const onSubmit = async ({
    fechaRetiro,
    horaRetiro,
    fechaDevolucion,
    horaDevolucion,
    cantidad,
    motivoPrestamo,
    docenteNombre,
    docenteCorreo,
    docenteTelefono,
  }) => {
    setErrorServidor('')
    try {
      const fechaRetiroNormalizada = fechaRetiroParaEnviar(fechaRetiro, horaRetiro)
      const respuesta = await solicitarPrestamo({
        recursoId: recurso._id,
        fechaDevolucion: fechaDevolucionISO(fechaDevolucion),
        fechaRetiro: fechaRetiroNormalizada,
        horaRetiro: horaRetiro || undefined,
        horaDevolucion: horaDevolucion || undefined,
        cantidad: Number(cantidad),
        motivoPrestamo: motivoPrestamo.trim() || undefined,
        aceptaTerminos: true,
        docenteReferencia: {
          nombre: docenteNombre.trim(),
          correo: docenteCorreo.trim(),
          telefono: docenteTelefono.trim(),
        },
      })
      navigate('/solicitudes', { state: { mensaje: respuesta.msg } })
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  const avanzarPaso = async () => {
    if (await trigger(CAMPOS_POR_PASO[paso - 1] ?? [])) setPaso((actual) => actual + 1)
  }

  const gestionarEnvio = async (evento) => {
    evento.preventDefault()
    if (paso < PASOS_RESERVA.length) {
      await avanzarPaso()
      return
    }
    await handleSubmit(onSubmit)(evento)
  }

  return (
    <form
      onSubmit={gestionarEnvio}
      noValidate
      className="space-y-5"
      aria-labelledby="titulo-solicitar"
    >
      <div className="space-y-3">
        <div>
          <h2 id="titulo-solicitar" className="text-lg font-bold text-polirent-cyan">
            Solicitar préstamo
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Completa la solicitud en cuatro pasos. El préstamo puede durar hasta {DIAS_MAX_PRESTAMO} días.
          </p>
        </div>
        <IndicadorPasos pasos={PASOS_RESERVA} actual={paso} />
      </div>
      <Alerta>{errorServidor}</Alerta>

      <div hidden={paso !== 1} className="space-y-4 rounded-xl border border-polirent-cyan/25 bg-white/70 p-4 dark:border-polirent-cyan/20 dark:bg-slate-900/60">
        <h3 className="font-semibold text-polirent-cyan">Docente de referencia</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          La asociación podrá contactarlo si se presenta algún inconveniente con la devolución del recurso.
        </p>
        <Field id="docenteNombre" label="Nombre completo" icon="cap" tema="panel" error={errors.docenteNombre?.message}>
          <input
            id="docenteNombre"
            type="text"
            maxLength={100}
            autoComplete="name"
            aria-invalid={!!errors.docenteNombre}
            aria-describedby={errors.docenteNombre ? 'docenteNombre-error' : undefined}
            className={inputClass(errors.docenteNombre)}
            {...register('docenteNombre', {
              validate: regla((valor = '') => {
                const nombre = valor.trim()
                if (!nombre) return 'El nombre del docente es obligatorio.'
                if (nombre.length < 3 || nombre.length > 100) return 'El nombre debe tener entre 3 y 100 caracteres.'
                return ''
              }),
            })}
          />
        </Field>
        <Field id="docenteCorreo" label="Correo electrónico" icon="mail" tema="panel" error={errors.docenteCorreo?.message}>
          <input
            id="docenteCorreo"
            type="email"
            maxLength={100}
            autoComplete="email"
            aria-invalid={!!errors.docenteCorreo}
            aria-describedby={errors.docenteCorreo ? 'docenteCorreo-error' : undefined}
            className={inputClass(errors.docenteCorreo)}
            {...register('docenteCorreo', {
              validate: regla((valor = '') => {
                const correo = valor.trim()
                if (!correo) return 'El correo del docente es obligatorio.'
                if (correo.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return 'Ingresa un correo válido.'
                return ''
              }),
            })}
          />
        </Field>
        <Field id="docenteTelefono" label="Teléfono" icon="phone" tema="panel" error={errors.docenteTelefono?.message} hint="Opcional. Ingresa entre 7 y 15 dígitos, espacios, + o -">
          <input
            id="docenteTelefono"
            type="tel"
            maxLength={15}
            autoComplete="tel"
            aria-invalid={!!errors.docenteTelefono}
            aria-describedby={errors.docenteTelefono ? 'docenteTelefono-error' : undefined}
            className={inputClass(errors.docenteTelefono)}
            {...register('docenteTelefono', {
              validate: regla((valor = '') => {
                const telefono = valor.trim()
                if (telefono && !/^[\d+\- ]{7,15}$/.test(telefono)) return 'El teléfono del docente no es válido.'
                return ''
              }),
            })}
          />
        </Field>
      </div>

      <div hidden={paso !== 2} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="fechaRetiro" label="Fecha de retiro" icon="calendar" tema="panel" error={errors.fechaRetiro?.message}>
            <input
              id="fechaRetiro"
              type="date"
              aria-invalid={!!errors.fechaRetiro}
              aria-describedby={errors.fechaRetiro ? 'fechaRetiro-error' : undefined}
              className={inputClass(errors.fechaRetiro)}
              {...register('fechaRetiro', {
                validate: regla((v) => validarFechaEntrega(v, horaRetiro, hoy)),
              })}
            />
          </Field>
          <Field id="horaRetiro" label="Hora de retiro" icon="clock" tema="panel" error={errors.horaRetiro?.message}>
            <input
              id="horaRetiro"
              type="time"
              aria-invalid={!!errors.horaRetiro}
              aria-describedby={errors.horaRetiro ? 'horaRetiro-error' : undefined}
              className={inputClass(errors.horaRetiro)}
              {...register('horaRetiro')}
            />
          </Field>
        </div>
        <p className="-mt-2 text-xs text-slate-500 dark:text-slate-400">
          Si seleccionas hoy después de las 18:00 y no indicas hora, el retiro se programará para la próxima apertura disponible.
        </p>

        <Field
          id="cantidad"
          label="Cantidad de unidades"
          icon="recursos"
          tema="panel"
          error={errors.cantidad?.message}
          hint={`${cantidadDisponible} unidad(es) disponible(s) ahora; máximo ${cantidadMaxima} por solicitud`}
        >
          <input
            id="cantidad"
            type="number"
            min={1}
            max={cantidadMaxima}
            step={1}
            aria-invalid={!!errors.cantidad}
            aria-describedby={errors.cantidad ? 'cantidad-error' : undefined}
            className={inputClass(errors.cantidad)}
            {...register('cantidad', {
              valueAsNumber: true,
              validate: regla((valor) => {
                if (!Number.isInteger(valor) || valor < 1) return 'La cantidad debe ser un número entero de al menos 1.'
                if (valor > cantidadMaxima) return `Puedes solicitar hasta ${cantidadMaxima} unidad(es) de este recurso.`
                return ''
              }),
            })}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="fechaDevolucion" label="Fecha de devolución" icon="calendar" tema="panel" error={errors.fechaDevolucion?.message}>
            <input
              id="fechaDevolucion"
              type="date"
              aria-invalid={!!errors.fechaDevolucion}
              aria-describedby={errors.fechaDevolucion ? 'fechaDevolucion-error' : undefined}
              className={inputClass(errors.fechaDevolucion)}
              {...register('fechaDevolucion', {
                validate: regla((v) => validarFechaDevolucion(
                  v,
                  fechaRetiro || hoy,
                  horaRetiro,
                  horaDevolucion,
                  hoy,
                )),
              })}
            />
          </Field>
          <Field id="horaDevolucion" label="Hora de devolución" icon="clock" tema="panel" error={errors.horaDevolucion?.message}>
            <input
              id="horaDevolucion"
              type="time"
              aria-invalid={!!errors.horaDevolucion}
              aria-describedby={errors.horaDevolucion ? 'horaDevolucion-error' : undefined}
              className={inputClass(errors.horaDevolucion)}
              {...register('horaDevolucion')}
            />
          </Field>
        </div>
      </div>

      <div hidden={paso !== 3} className="space-y-4">
        <div>
          <label htmlFor="motivoPrestamo" className="mb-1.5 block text-sm font-semibold text-polirent-cyan">
            Motivo <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <textarea
            id="motivoPrestamo"
            rows={3}
            maxLength={MOTIVO_MAX}
            placeholder="¿Para qué proyecto o actividad lo necesitas?"
            aria-invalid={!!errors.motivoPrestamo}
            aria-describedby={errors.motivoPrestamo ? 'motivoPrestamo-error' : undefined}
            className={`${inputClass(errors.motivoPrestamo, false)} resize-y`}
            {...register('motivoPrestamo', { validate: regla(validarMotivo) })}
          />
          <p className="mt-1 flex justify-between text-xs">
            <span id="motivoPrestamo-error" className="text-red-600 dark:text-red-400">{errors.motivoPrestamo?.message}</span>
            <span className="text-slate-400">{motivoPrestamo.length}/{MOTIVO_MAX}</span>
          </p>
        </div>

        <section aria-labelledby="titulo-terminos" className="space-y-3 rounded-xl border border-polirent-cyan/25 bg-white/70 p-4 dark:border-polirent-cyan/20 dark:bg-slate-900/60">
          <h3 id="titulo-terminos" className="font-semibold text-polirent-cyan">Términos y condiciones</h3>
          {errorTerminos ? (
            <div className="space-y-2" role="alert">
              <p className="text-sm text-red-600 dark:text-red-400">{errorTerminos}</p>
              <button type="button" className="text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan" onClick={() => setReintentosTerminos((actual) => actual + 1)}>
                Reintentar carga
              </button>
            </div>
          ) : !terminos ? (
            <p role="status" className="text-sm text-slate-500 dark:text-slate-400">Cargando términos y condiciones…</p>
          ) : (
            <>
              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {terminos.condiciones.map((condicion) => (
                  <li key={condicion}>{normalizarOrtografiaTerminos(condicion)}</li>
                ))}
                {!terminos.condiciones.some((condicion) => condicion.toLocaleLowerCase().includes('campus de la epn')) && (
                  <li>{CONDICION_USO_CAMPUS}</li>
                )}
              </ul>
              <label className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  aria-invalid={!!errors.aceptaTerminos}
                  aria-describedby={errors.aceptaTerminos ? 'aceptaTerminos-error' : undefined}
                  className="mt-1 accent-polirent-cyan"
                  {...register('aceptaTerminos', { required: 'Debes aceptar los términos y condiciones.' })}
                />
                <span>Acepto los términos y condiciones del préstamo.</span>
              </label>
              {errors.aceptaTerminos && <p id="aceptaTerminos-error" className="text-xs font-medium text-red-600 dark:text-red-400">{errors.aceptaTerminos.message}</p>}
            </>
          )}
        </section>
      </div>

      <section hidden={paso !== 4} aria-labelledby="titulo-confirmacion" className="space-y-4 rounded-xl border border-polirent-cyan/25 bg-polirent-cyan/5 p-4 dark:border-polirent-cyan/20 dark:bg-slate-800/50">
        <h3 id="titulo-confirmacion" className="font-semibold text-polirent-cyan">Confirma tu solicitud</h3>
        <p className="text-sm text-slate-500 dark:text-slate-300">Verifica los datos antes de enviar la solicitud.</p>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-slate-500 dark:text-slate-400">Docente de referencia</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.docenteNombre || '—'}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Correo del docente</dt><dd className="break-all font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.docenteCorreo || '—'}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Retiro</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.fechaRetiro || 'Próxima fecha disponible'}{valoresSolicitud.horaRetiro ? ` · ${valoresSolicitud.horaRetiro}` : ''}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Devolución</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.fechaDevolucion || '—'}{valoresSolicitud.horaDevolucion ? ` · ${valoresSolicitud.horaDevolucion}` : ''}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Cantidad</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.cantidad || 1} unidad(es)</dd></div>
          <div className="sm:col-span-2"><dt className="text-slate-500 dark:text-slate-400">Motivo</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.motivoPrestamo || 'No especificado'}</dd></div>
        </dl>
        <p className="rounded-lg bg-white/80 p-3 text-xs text-slate-500 dark:bg-slate-900/70 dark:text-slate-300">
          Aceptaste los términos y condiciones del préstamo.
        </p>
      </section>

      <div className="flex flex-col-reverse gap-3 border-t border-polirent-cyan/15 pt-4 sm:flex-row sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          {onCancelar && (
            <button type="button" className={btnSecondary} onClick={onCancelar}>
              Cancelar
            </button>
          )}
          {paso > 1 && (
            <button type="button" className={btnSecondary} onClick={() => setPaso((actual) => actual - 1)}>
              Anterior
            </button>
          )}
        </div>
        {paso < PASOS_RESERVA.length ? (
          <button type="button" className={`${botonPanel} sm:min-w-36`} onClick={avanzarPaso} disabled={paso === 3 && !terminos}>
            Siguiente
          </button>
        ) : (
          <button type="submit" className={`${botonPanel} sm:min-w-44`} disabled={isSubmitting || !terminos}>
            {isSubmitting ? 'Enviando solicitud…' : 'Enviar solicitud'}
          </button>
        )}
      </div>
    </form>
  )
}
