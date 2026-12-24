import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import Icon from '../../components/Icon.jsx'
import IndicadorPasos from '../../components/IndicadorPasos.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import { btnSecondary, icons, inputClass, selectClass } from '../../components/auth/authStyles.jsx'
import {
  botonAdmin,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
} from '../../components/dashboard/comunes.jsx'
import { actualizarRecurso, crearRecurso, obtenerRecurso } from '../../services/recursoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import {
  CATEGORIAS,
  ESTADOS,
  normalizarEtiquetasRecurso,
  TIPOS_IMAGEN,
  validarDescripcionRecurso,
  validarEtiquetasRecurso,
  validarImagen,
  validarNombreRecurso,
  validarPrecioRecurso,
} from '../../utils/recursos.jsx'
import { regla } from '../../utils/validaciones.js'

const VACIO = {
  nombre: '',
  categoria: '',
  estado: 'disponible',
  descripcion: '',
  cantidad: 1,
  precio: '',
  etiquetas: '',
  imagen: null,
}
const MAX_DESCRIPCION = 500
const PASOS_RECURSO = ['Datos básicos', 'Inventario', 'Detalles', 'Imagen']
const CAMPOS_POR_PASO = [
  ['nombre', 'categoria'],
  ['cantidad'],
  ['descripcion', 'precio', 'etiquetas'],
  ['imagen'],
]
const btnGuardar = `${botonAdmin} w-full sm:w-auto`
const etiqueta = 'mb-1.5 block text-sm font-semibold text-polirent-deep dark:text-slate-100'
const errorTexto = 'mt-1.5 text-xs font-medium text-red-600 dark:text-red-400'

/* ---------- Registrar o actualizar un recurso (HU-003) ---------- */
export default function FormularioRecurso() {
  const { id } = useParams()
  const edicion = Boolean(id)
  const navigate = useNavigate()
  const [errorServidor, setErrorServidor] = useState('')
  const [original, setOriginal] = useState(null)
  const [quitarImagen, setQuitarImagen] = useState(false)
  const [paso, setPaso] = useState(1)
  const dialogoRef = useRef(null)
  const tituloRef = useRef(null)

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: VACIO })

  // En edición carga el recurso y llena el formulario
  useEffect(() => {
    if (!edicion) return
    obtenerRecurso(id)
      .then((r) => {
        setOriginal(r)
        reset({
          nombre: r.nombre,
          categoria: r.categoria,
          estado: r.estado,
          descripcion: r.descripcion ?? '',
          cantidad: r.cantidad ?? 1,
          precio: Number(r.precio) > 0 ? String(r.precio) : '',
          etiquetas: normalizarEtiquetasRecurso(r.etiquetas ?? []).join(', '),
          imagen: null,
        })
      })
      .catch((e) => setErrorServidor(obtenerMensajeError(e)))
  }, [edicion, id, reset])

  const [imagenes, descripcion = '', categoriaElegida, etiquetas = '', nombre = ''] = useWatch({
    control,
    name: ['imagen', 'descripcion', 'categoria', 'etiquetas', 'nombre'],
  })
  const archivo = imagenes?.[0]
  // URL temporal para previsualizar el archivo elegido; se libera al cambiarlo o salir
  const vistaPrevia = useMemo(
    () => (archivo && !validarImagen(archivo) ? URL.createObjectURL(archivo) : ''),
    [archivo],
  )
  useEffect(() => () => vistaPrevia && URL.revokeObjectURL(vistaPrevia), [vistaPrevia])

  const onSubmit = async (form) => {
    setErrorServidor('')
    const datos = {
      nombre: form.nombre.trim(),
      categoria: form.categoria,
      estado: edicion ? form.estado : 'disponible',
      descripcion: form.descripcion.trim(),
      cantidad: Number(form.cantidad),
      precio: form.precio === '' ? undefined : Number(form.precio),
      etiquetas: normalizarEtiquetasRecurso(form.etiquetas),
      imagen: form.imagen?.[0],
      // una cadena vacía le indica al backend que quite la imagen actual
      ...(quitarImagen && !form.imagen?.[0] && { imagen: '' }),
    }
    try {
      const respuesta = edicion ? await actualizarRecurso(id, datos) : await crearRecurso(datos)
      navigate('/admin/recursos', { state: { mensaje: respuesta.msg } })
    } catch (e) {
      setErrorServidor(obtenerMensajeError(e))
    }
  }

  const cargandoEdicion = edicion && !original && !errorServidor
  const imagenActual = !quitarImagen && original?.imagen

  useEffect(() => {
    tituloRef.current?.focus()
  }, [])

  const cerrarFormulario = () => {
    if (!isSubmitting) navigate('/admin/recursos')
  }

  const avanzarPaso = async () => {
    if (await trigger(CAMPOS_POR_PASO[paso - 1])) setPaso((actual) => actual + 1)
  }

  const manejarTeclasDialogo = (evento) => {
    if (evento.key === 'Escape') {
      evento.preventDefault()
      cerrarFormulario()
      return
    }
    if (evento.key !== 'Tab') return

    const elementos = [...(dialogoRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) ?? [])]
    if (!elementos.length) {
      evento.preventDefault()
      return
    }

    const primero = elementos[0]
    const ultimo = elementos[elementos.length - 1]
    if (evento.shiftKey && (document.activeElement === primero || document.activeElement === tituloRef.current)) {
      evento.preventDefault()
      ultimo.focus()
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault()
      primero.focus()
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5 lg:left-64">
      <section
        ref={dialogoRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-formulario-recurso"
        aria-describedby="descripcion-formulario-recurso"
        onKeyDown={manejarTeclasDialogo}
        className={`${tarjetaAdmin} relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto p-5 shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:p-8`}
      >
        <header className="flex flex-col gap-4 border-b border-polirent-cyan/20 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-polirent-cyan/15">
          <div>
            <h1 ref={tituloRef} tabIndex={-1} id="titulo-formulario-recurso" className={tituloPaginaAdmin}>
              {edicion ? 'Editar recurso' : 'Nuevo recurso'}
            </h1>
            <p id="descripcion-formulario-recurso" className={subtituloPaginaAdmin}>
              {edicion
                ? 'Este módulo te permite actualizar la información del recurso en el catálogo.'
                : 'Este módulo te permite registrar un recurso técnico, académico o recreativo.'}
            </p>
          </div>
        </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-busy={cargandoEdicion}
        className="grid gap-5 pt-5 sm:grid-cols-2"
      >
        <Alerta className="sm:col-span-2">{errorServidor}</Alerta>

        <div className="sm:col-span-2">
          <IndicadorPasos pasos={PASOS_RECURSO} actual={paso} />
        </div>

        <div hidden={paso !== 1} className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="nombre" className={etiqueta}>Nombre</label>
            <input
              id="nombre"
              type="text"
              maxLength={30}
              placeholder="Kit Arduino Uno"
              aria-invalid={!!errors.nombre}
              aria-describedby={errors.nombre ? 'nombre-error' : undefined}
              className={inputClass(errors.nombre, false)}
              {...register('nombre', { validate: regla(validarNombreRecurso) })}
            />
            {errors.nombre && <p id="nombre-error" className={errorTexto}>{errors.nombre.message}</p>}
            <p className="mt-1 text-right text-xs text-slate-400">{nombre.length}/30 caracteres</p>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="categoria" className={etiqueta}>Categoría</label>
            <div className="relative">
              <select
                id="categoria"
                aria-invalid={!!errors.categoria}
                aria-describedby={errors.categoria ? 'categoria-error' : undefined}
                className={`${selectClass} ${errors.categoria ? 'border-red-400' : ''}`}
                {...register('categoria', { required: 'Selecciona una categoría.' })}
              >
                <option value="" disabled>Selecciona una categoría</option>
                {CATEGORIAS.map((c) => (
                  <option key={c.valor} value={c.valor}>{c.etiqueta}</option>
                ))}
              </select>
              <Icon size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400">{icons.chevron}</Icon>
            </div>
            {errors.categoria && <p id="categoria-error" className={errorTexto}>{errors.categoria.message}</p>}
          </div>
        </div>

        <div hidden={paso !== 2} className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
          <div>
            <label htmlFor="estado-recurso" className={etiqueta}>Estado</label>
            <div className="relative">
              <select
                id="estado-recurso"
                className={`${selectClass} disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 dark:disabled:bg-slate-800/60 dark:disabled:text-slate-400`}
                disabled={!edicion}
                {...register('estado')}
              >
                {ESTADOS.filter((estado) => edicion || estado.valor === 'disponible').map((e) => (
                  <option key={e.valor} value={e.valor}>{e.etiqueta}</option>
                ))}
              </select>
              <Icon size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400">{icons.chevron}</Icon>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              {edicion ? 'Puedes cambiar el estado del recurso.' : 'Los recursos nuevos siempre se registran como disponibles.'}
            </p>
          </div>

          <div>
            <label htmlFor="cantidad-recurso" className={etiqueta}>Cantidad de unidades</label>
            <input
              id="cantidad-recurso"
              type="number"
              min={1}
              max={1000}
              step={1}
              aria-invalid={!!errors.cantidad}
              aria-describedby={errors.cantidad ? 'cantidad-recurso-error' : undefined}
              className={inputClass(errors.cantidad, false)}
              {...register('cantidad', {
                valueAsNumber: true,
                validate: regla((valor) => {
                  if (!Number.isInteger(valor) || valor < 1) return 'La cantidad debe ser al menos 1.'
                  if (valor > 1000) return 'La cantidad no debe superar las 1000 unidades.'
                  return ''
                }),
              })}
            />
            {errors.cantidad && <p id="cantidad-recurso-error" className={errorTexto}>{errors.cantidad.message}</p>}
          </div>
        </div>

        <div hidden={paso !== 3} className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="descripcion" className={etiqueta}>Descripción <span className="font-normal text-slate-400">(opcional)</span></label>
            <textarea
              id="descripcion"
              rows={4}
              maxLength={MAX_DESCRIPCION}
              placeholder="Características, accesorios incluidos, cuidados…"
              aria-invalid={!!errors.descripcion}
              aria-describedby={errors.descripcion ? 'descripcion-error' : undefined}
              className={`${selectClass} resize-y pr-3`}
              {...register('descripcion', { validate: regla(validarDescripcionRecurso) })}
            />
            {errors.descripcion && <p id="descripcion-error" className={errorTexto}>{errors.descripcion.message}</p>}
            <p className="mt-1 text-right text-xs text-slate-400">{descripcion.length}/{MAX_DESCRIPCION}</p>
          </div>

          <div>
            <label htmlFor="precio-recurso" className={etiqueta}>
              Precio de reposición por unidad{' '}
              <span className="font-normal text-slate-400">{edicion ? '(opcional)' : '(obligatorio)'}</span>
            </label>
            <input
              id="precio-recurso"
              type="number"
              min="0.01"
              max="100000"
              step="0.01"
              inputMode="decimal"
              aria-invalid={!!errors.precio}
              aria-describedby={errors.precio ? 'precio-recurso-error' : 'precio-recurso-ayuda'}
              aria-required={!edicion}
              className={inputClass(errors.precio, false)}
              {...register('precio', {
                validate: regla((valor) => {
                  if (!edicion && !String(valor ?? '').trim()) return 'El precio es obligatorio.'
                  return validarPrecioRecurso(valor)
                }),
              })}
            />
            {errors.precio ? (
              <p id="precio-recurso-error" className={errorTexto}>{errors.precio.message}</p>
            ) : (
              <p id="precio-recurso-ayuda" className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                {edicion
                  ? 'En edición, dejarlo vacío conserva el valor actual.'
                  : 'Ingresa el precio de reposición por unidad.'}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="etiquetas-recurso" className={etiqueta}>
              Etiquetas{' '}
              <span className="font-normal text-slate-400">
                ({edicion ? 'opcional' : 'obligatorias'}, separadas por comas)
              </span>
            </label>
            <input
              id="etiquetas-recurso"
              type="text"
              value={etiquetas}
              aria-invalid={!!errors.etiquetas}
              aria-describedby={errors.etiquetas ? 'etiquetas-recurso-error' : 'etiquetas-recurso-ayuda'}
              aria-required={!edicion}
              className={inputClass(errors.etiquetas, false)}
              {...register('etiquetas', {
                validate: regla((valor) => {
                  if (!edicion && !normalizarEtiquetasRecurso(valor).length) return 'Ingresa al menos una etiqueta.'
                  return validarEtiquetasRecurso(valor)
                }),
              })}
            />
            {errors.etiquetas ? (
              <p id="etiquetas-recurso-error" className={errorTexto}>{errors.etiquetas.message}</p>
            ) : (
              <p id="etiquetas-recurso-ayuda" className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                Máximo 15 etiquetas, de 2 a 30 caracteres cada una y sin repetir.
              </p>
            )}
          </div>
        </div>

        <div hidden={paso !== 4} className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <span className={etiqueta}>
              Imagen{' '}
              <span className="font-normal text-slate-400">
                ({edicion ? 'opcional' : 'obligatoria'}, JPG/PNG/WEBP, máx. 2 MB)
              </span>
            </span>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {vistaPrevia ? (
                <img src={vistaPrevia} alt="Vista previa de la nueva imagen" className="h-28 w-36 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700" />
              ) : (
                <ImagenRecurso
                  recurso={{ nombre: original?.nombre ?? 'Recurso', categoria: categoriaElegida || 'tecnico', imagen: imagenActual }}
                  tamanoIcono={30}
                  className="h-28 w-36 rounded-xl ring-1 ring-slate-200 dark:ring-slate-700"
                />
              )}
              <div className="space-y-2">
                <label htmlFor="imagen" className={`${btnSecondary} cursor-pointer`}>
                  {archivo || imagenActual ? 'Cambiar imagen' : 'Seleccionar imagen'}
                </label>
                <input
                  id="imagen"
                  type="file"
                  accept={TIPOS_IMAGEN.join(',')}
                  className="sr-only"
                  aria-invalid={!!errors.imagen}
                  aria-describedby={errors.imagen ? 'imagen-error' : undefined}
                  aria-required={!edicion}
                  {...register('imagen', {
                    validate: (lista) => {
                      if (!edicion && !lista?.[0]) return 'Selecciona una imagen.'
                      return validarImagen(lista?.[0]) || true
                    },
                  })}
                />
                {archivo && <p className="max-w-56 truncate text-xs text-slate-500 dark:text-slate-400">{archivo.name}</p>}
                {imagenActual && !archivo && (
                  <button type="button" onClick={() => setQuitarImagen(true)} className="block text-xs font-semibold text-red-600 hover:underline dark:text-red-400">
                    Quitar imagen actual
                  </button>
                )}
                {errors.imagen && <p id="imagen-error" className={errorTexto}>{errors.imagen.message}</p>}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={cerrarFormulario} disabled={isSubmitting} className={btnSecondary}>Cancelar</button>
          {paso > 1 && (
            <button type="button" onClick={() => setPaso((actual) => actual - 1)} disabled={isSubmitting} className={btnSecondary}>
              Anterior
            </button>
          )}
          {paso < PASOS_RECURSO.length ? (
            <button type="button" onClick={avanzarPaso} disabled={isSubmitting || cargandoEdicion} className={btnGuardar}>
              Siguiente
            </button>
          ) : (
            <button type="submit" className={btnGuardar} disabled={isSubmitting || cargandoEdicion}>
              {isSubmitting ? 'Guardando…' : edicion ? 'Guardar cambios' : 'Registrar recurso'}
            </button>
          )}
        </div>
      </form>
      </section>
    </div>,
    document.body,
  )
}
