import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import AuthLayout, { Field } from '../components/auth/AuthLayout.jsx'
import { btnPrimary, inputClass } from '../components/auth/authStyles.jsx'
import Alerta from '../components/Alerta.jsx'
import { regla, validarCorreoRecuperacion } from '../utils/validaciones.js'
import { obtenerMensajeError, solicitarRecuperacion } from '../services/authService.js'

/* Paso 1 de la recuperación: solicitar el enlace con el correo institucional */
export default function RecuperarClave() {
  const [errorServidor, setErrorServidor] = useState('')
  const [mensajeExito, setMensajeExito] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: { correo: '' } })

  const onSubmit = async ({ correo }) => {
    setErrorServidor('')
    setMensajeExito('')
    try {
      const respuesta = await solicitarRecuperacion(correo.trim())
      setMensajeExito(respuesta.msg)
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  return (
    <AuthLayout
      title="Recuperar contraseña"
      subtitle="Ingresa tu correo electrónico y te indicaremos cómo restablecer tu contraseña."
      footer={
        <>
          ¿La recordaste?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:underline">
            Inicia sesión
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 dark:bg-slate-900 dark:ring-slate-800"
      >
        <Alerta>{errorServidor}</Alerta>
        <Alerta tipo="exito">{mensajeExito}</Alerta>

        <Field id="correo" label="Correo electrónico" icon="mail" error={errors.correo?.message}>
          <input
            id="correo"
            type="email"
            autoComplete="email"
            placeholder="usuario@dominio.com"
            aria-invalid={!!errors.correo}
            aria-describedby={errors.correo ? 'correo-error' : undefined}
            className={inputClass(errors.correo)}
            {...register('correo', { validate: regla(validarCorreoRecuperacion) })}
          />
        </Field>

        <button type="submit" className={btnPrimary} disabled={isSubmitting}>
          {isSubmitting ? 'Enviando…' : 'Solicitar recuperación'}
        </button>
      </form>
    </AuthLayout>
  )
}
