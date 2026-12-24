import { useEffect, useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { Field } from '../components/auth/AuthLayout.jsx'
import { btnSecondary, icons, inputClass } from '../components/auth/authStyles.jsx'
import {
  botonPanel,
  subtituloPaginaPanel,
  tarjetaPanel,
  tituloPaginaPanel,
  tituloSeccionPanel,
} from '../components/dashboard/comunes.jsx'
import PasswordInput from '../components/auth/PasswordInput.jsx'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import Avatar from '../components/Avatar.jsx'
import useFacultades from '../hooks/useFacultades.js'
import {
  codigoFacultad,
  regla,
  validarConfirmacion,
  validarContrasena,
  validarNombre,
  validarTelefono,
} from '../utils/validaciones.js'
import { actualizarPerfil, obtenerMensajeError, obtenerPerfil } from '../services/authService.js'
import { esAdministrador, useAuthStore } from '../store/authStore.js'

const tarjetaPerfil = `${tarjetaPanel} p-6 sm:p-8`
const btnGuardarPanel = `${botonPanel} w-full sm:w-auto`
const pestanaPanel = (activa) =>
  `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    activa
      ? 'bg-polirent-deep text-white shadow-sm dark:bg-polirent-cyan dark:text-[#012434]'
      : 'bg-polirent-cyan/10 text-polirent-deep hover:bg-polirent-cyan/20 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
  }`

const datosEditables = (u, facultades) => ({
  nombres: u?.nombres ?? '',
  apellidos: u?.apellidos ?? '',
  telefono: u?.telefono ?? '',
  facultad: codigoFacultad(u?.facultad, facultades),
})

const SECCIONES = [
  { valor: 'perfil', etiqueta: 'Perfil' },
  { valor: 'seguridad', etiqueta: 'Seguridad' },
  { valor: 'notificaciones', etiqueta: 'Notificaciones' },
]

/* ---------- Configuración de cuenta: ver y modificar perfil (HU-002) ---------- */
export default function Perfil() {
  const usuario = useAuthStore((state) => state.usuario)
  const actualizarUsuario = useAuthStore((state) => state.actualizarUsuario)
  const [errorCarga, setErrorCarga] = useState('')
  const [params, setParams] = useSearchParams()
  const seccion = SECCIONES.some((s) => s.valor === params.get('seccion')) ? params.get('seccion') : 'perfil'

  // Refresca los datos desde el backend al entrar (pueden haber cambiado en otro dispositivo)
  useEffect(() => {
    obtenerPerfil()
      .then(({ usuario }) => actualizarUsuario(usuario))
      .catch((error) => setErrorCarga(obtenerMensajeError(error)))
  }, [actualizarUsuario])

  return (
    <div className="mx-auto max-w-4xl space-y-6 motion-safe:animate-aparecer">
      <div>
        <h1 className={tituloPaginaPanel}>Configuración de cuenta</h1>
        <p className={subtituloPaginaPanel}>Este módulo te permite gestionar tu información personal y preferencias.</p>
      </div>

      <Alerta>{errorCarga}</Alerta>

      <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Secciones de la cuenta">
        {SECCIONES.map((s) => (
          <button
            key={s.valor}
            type="button"
            role="tab"
            id={`pestana-${s.valor}`}
            aria-selected={seccion === s.valor}
            aria-controls="panel-cuenta"
            onClick={() => setParams(s.valor === 'perfil' ? {} : { seccion: s.valor }, { replace: true })}
            className={pestanaPanel(seccion === s.valor)}
          >
            {s.etiqueta}
          </button>
        ))}
      </div>

      <div id="panel-cuenta" role="tabpanel" aria-labelledby={`pestana-${seccion}`}>
        {seccion === 'perfil' && <FormularioDatos usuario={usuario} onActualizado={actualizarUsuario} />}
        {seccion === 'seguridad' && <FormularioClave />}
        {seccion === 'notificaciones' && <PreferenciasNotificaciones />}
      </div>
    </div>
  )
}

function FormularioDatos({ usuario, onActualizado }) {
  const [errorServidor, setErrorServidor] = useState('')
  const [mensajeExito, setMensajeExito] = useState('')
  const { facultades, cargando: cargandoFacultades, error: errorFacultades, reintentar } = useFacultades()
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting, isDirty, dirtyFields },
  } = useForm({
    mode: 'onTouched',
    values: datosEditables(usuario, facultades),
    resetOptions: { keepDirtyValues: true },
  })
  const [nombres = '', apellidos = ''] = useWatch({
    control,
    name: ['nombres', 'apellidos'],
  })
  // `values` sincroniza el formulario cuando el usuario del store cambia (carga inicial o guardado)

  const onSubmit = async (form) => {
    setErrorServidor('')
    setMensajeExito('')
    try {
      const cambios = {}
      if (dirtyFields.nombres) cambios.nombres = form.nombres.trim()
      if (dirtyFields.apellidos) cambios.apellidos = form.apellidos.trim()
      if (dirtyFields.telefono) cambios.telefono = form.telefono
      const respuesta = await actualizarPerfil(cambios)
      onActualizado(respuesta.usuario)
      reset(datosEditables(respuesta.usuario, facultades))
      setMensajeExito(respuesta.msg)
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  const campo = (name, validador) => ({
    id: name,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: inputClass(errors[name]),
    ...register(name, { validate: regla(validador) }),
  })
  const facultadActual = datosEditables(usuario, facultades).facultad
  const facultadActualOficial = facultades.some((facultad) => facultad.codigo === facultadActual)

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={tarjetaPerfil} aria-labelledby="titulo-datos">
      <h2 id="titulo-datos" className={tituloSeccionPanel}>
        Información personal
      </h2>
      <div className="mt-5 grid gap-8 md:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="grid content-start gap-5 sm:grid-cols-2">
          <Alerta className="sm:col-span-2">{errorServidor}</Alerta>
          <Alerta tipo="exito" className="sm:col-span-2">{mensajeExito}</Alerta>
          {errorFacultades && (
            <div className="sm:col-span-2">
              <Alerta>{errorFacultades}</Alerta>
              <button type="button" onClick={reintentar} className="mt-2 text-sm font-semibold text-brand-600 hover:underline">
                Reintentar carga de facultades
              </button>
            </div>
          )}

          <Field id="nombres" label="Nombres" icon="user" tema="panel" error={errors.nombres?.message} hint={`${nombres.length}/30 caracteres`}>
            <input {...campo('nombres', (v) => validarNombre(v, 'El nombre', 30))} type="text" maxLength={30} autoComplete="given-name" />
          </Field>
          <Field id="apellidos" label="Apellidos" icon="user" tema="panel" error={errors.apellidos?.message} hint={`${apellidos.length}/30 caracteres`}>
            <input {...campo('apellidos', (v) => validarNombre(v, 'El apellido', 30))} type="text" maxLength={30} autoComplete="family-name" />
          </Field>
          <div className="sm:col-span-2">
            <Field id="correo" label="Correo electrónico" icon="mail" tema="panel" hint="El correo institucional no se puede modificar.">
              <input
                id="correo"
                type="email"
                value={usuario?.correo ?? ''}
                readOnly
                className={`${inputClass(false)} cursor-not-allowed bg-slate-50! text-slate-500! dark:bg-slate-800/60! dark:text-slate-400!`}
              />
            </Field>
          </div>
          <Field id="telefono" label="Teléfono" icon="phone" tema="panel" error={errors.telefono?.message}>
            <input {...campo('telefono', validarTelefono)} type="tel" inputMode="numeric" maxLength={10} autoComplete="tel" />
          </Field>
          <Field
            id="facultad"
            label="Facultad"
            icon="cap"
            tema="panel"
            hint={cargandoFacultades
              ? 'Cargando la facultad…'
              : facultadActual
                ? 'La facultad asociada a tu cuenta es de solo lectura.'
                : 'No hay una facultad registrada para esta cuenta.'}
          >
            <Controller
              name="facultad"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  id="facultad"
                  disabled
                  className={`${inputClass(false, true, true)} disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 dark:disabled:bg-slate-800/60 dark:disabled:text-slate-400`}
                >
                  <option value="" disabled>
                    Facultad no asignada
                  </option>
                  {facultadActual && !facultadActualOficial && (
                    <option value={facultadActual}>{usuario?.facultad}</option>
                  )}
                  {facultades.map((facultad) => (
                    <option key={facultad.codigo} value={facultad.codigo}>
                      {facultad.nombre}
                    </option>
                  ))}
                </select>
              )}
            />
            <Icon size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400">
              {icons.chevron}
            </Icon>
          </Field>
        </div>

        <aside className="order-first flex flex-col items-center gap-4 md:order-none">
          <div className="grid h-36 w-36 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
            <Avatar usuario={usuario} tamano="xl" />
          </div>
          <dl className="w-full space-y-3 rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-800/60">
            {[
              ['Cédula', usuario?.cedula],
              ['Rol', esAdministrador(usuario) ? 'Administrador' : 'Estudiante'],
            ].map(([titulo, valor]) => (
              <div key={titulo}>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">{titulo}</dt>
                <dd className="break-all font-semibold text-polirent-deep dark:text-white">{valor || '—'}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end dark:border-slate-800">
        <button type="button" onClick={() => reset()} disabled={isSubmitting || !isDirty} className={`${btnSecondary} disabled:opacity-50`}>
          Cancelar
        </button>
        <button type="submit" className={btnGuardarPanel} disabled={isSubmitting || !isDirty}>
          {isSubmitting ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </div>
    </form>
  )
}

function FormularioClave() {
  const setToken = useAuthStore((state) => state.setToken)
  const [errorServidor, setErrorServidor] = useState('')
  const [mensajeExito, setMensajeExito] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: { passwordActual: '', password: '', confirmarPassword: '' } })

  const password = register('password', { validate: regla(validarContrasena) })
  const onChangePassword = async (e) => {
    await password.onChange(e)
    if (getValues('confirmarPassword')) trigger('confirmarPassword')
  }

  const onSubmit = async ({ passwordActual, password }) => {
    setErrorServidor('')
    setMensajeExito('')
    try {
      const respuesta = await actualizarPerfil({ passwordActual, password })
      // el backend cierra las demás sesiones y entrega un token nuevo para esta
      if (respuesta.token) setToken(respuesta.token)
      reset()
      setMensajeExito('Contraseña actualizada. Se cerró la sesión en tus otros dispositivos.')
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={tarjetaPerfil} aria-labelledby="titulo-clave">
      <h2 id="titulo-clave" className={tituloSeccionPanel}>
        Cambiar contraseña
      </h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Alerta className="sm:col-span-2">{errorServidor}</Alerta>
        <Alerta tipo="exito" className="sm:col-span-2">{mensajeExito}</Alerta>

        <div className="sm:col-span-2">
          <Field id="passwordActual" label="Contraseña actual" icon="lock" tema="panel" error={errors.passwordActual?.message}>
            <PasswordInput
              id="passwordActual"
              autoComplete="current-password"
              error={errors.passwordActual?.message}
              {...register('passwordActual', { required: 'Ingresa tu contraseña actual.' })}
            />
          </Field>
        </div>
        <Field
          id="password"
          label="Nueva contraseña"
          icon="lock"
          tema="panel"
          error={errors.password?.message}
          hint="Mín. 8 y máx. 72 caracteres, con mayúscula, minúscula y número."
        >
          <PasswordInput
            id="password"
            autoComplete="new-password"
            error={errors.password?.message}
            {...password}
            maxLength={72}
            onChange={onChangePassword}
          />
        </Field>
        <Field id="confirmarPassword" label="Confirmar contraseña" icon="lock" tema="panel" error={errors.confirmarPassword?.message}>
          <PasswordInput
            id="confirmarPassword"
            autoComplete="new-password"
            error={errors.confirmarPassword?.message}
            {...register('confirmarPassword', { validate: regla(validarConfirmacion('password')) })}
          />
        </Field>
      </div>
      <div className="mt-6 flex justify-end">
        <button type="submit" className={btnGuardarPanel} disabled={isSubmitting}>
          {isSubmitting ? 'Actualizando…' : 'Actualizar contraseña'}
        </button>
      </div>
    </form>
  )
}

/* ---------- Preferencias de notificaciones (provisional: aún no existen en el backend) ---------- */
function PreferenciasNotificaciones() {
  const administrador = esAdministrador(useAuthStore((state) => state.usuario))
  const opciones = administrador
    ? [
      'Avisarme cuando se registre una penalización por un recurso prestado.',
      'Avisarme cuando se confirme o rechace el comprobante de pago de una penalización.',
    ]
    : [
      'Avisarme por correo cuando cambie el estado de una solicitud.',
      'Recordarme un día antes de la fecha de devolución.',
    ]
  return (
    <section className={tarjetaPerfil} aria-labelledby="titulo-notificaciones">
      <h2 id="titulo-notificaciones" className={tituloSeccionPanel}>
        Notificaciones
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {administrador
          ? 'Estas preferencias de pagos estarán disponibles próximamente. Mientras tanto, recibirás los avisos en la campana y por correo según la configuración del sistema.'
          : 'Estas preferencias estarán disponibles próximamente.'}
      </p>
      <ul className="mt-5 space-y-3">
        {opciones.map((opcion) => (
          <li key={opcion}>
            <label className="flex cursor-not-allowed items-start gap-3 text-sm text-slate-500 dark:text-slate-400">
              <input type="checkbox" disabled defaultChecked className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand-500" />
              {opcion}
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}
