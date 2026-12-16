// Deben coincidir con CATEGORIAS y ESTADOS en backend/src/models/Recurso.js
export const CATEGORIAS = [
  {
    valor: 'tecnico',
    etiqueta: 'Técnico',
    plural: 'Técnicos',
    descripcion: 'Herramientas, equipos electrónicos y kits de laboratorio para tus prácticas y proyectos.',
    tono: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
    acento: 'from-blue-500/25',
    // color de la categoría en gráficos (paleta validada para claro y oscuro)
    grafico: 'text-brand-500',
    icono: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />,
  },
  {
    valor: 'academico',
    etiqueta: 'Académico',
    plural: 'Académicos',
    descripcion: 'Material bibliográfico y recursos de apoyo para tus asignaturas e investigaciones.',
    tono: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
    acento: 'from-emerald-500/25',
    grafico: 'text-emerald-500 dark:text-emerald-600',
    icono: (
      <>
        <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
        <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
      </>
    ),
  },
  {
    valor: 'recreativo',
    etiqueta: 'Recreativo',
    plural: 'Recreativos',
    descripcion: 'Implementos deportivos y de ocio para actividades extracurriculares.',
    tono: 'bg-orange-100 text-orange-500 dark:bg-orange-500/15 dark:text-orange-400',
    acento: 'from-orange-500/25',
    grafico: 'text-orange-500 dark:text-orange-600',
    icono: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a14 14 0 0 1 0 18M3 12h18M5.6 5.6c3.5 2.8 9.3 2.8 12.8 0M5.6 18.4c3.5-2.8 9.3-2.8 12.8 0" />
      </>
    ),
  },
]

export const ESTADOS = [
  { valor: 'disponible', etiqueta: 'Disponible', tono: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300', punto: 'bg-emerald-500' },
  { valor: 'prestado', etiqueta: 'Prestado', tono: 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300', punto: 'bg-amber-500' },
  { valor: 'mantenimiento', etiqueta: 'Mantenimiento', tono: 'bg-slate-100 text-slate-700 ring-slate-500/20 dark:bg-slate-500/15 dark:text-slate-300', punto: 'bg-slate-400' },
]

export const buscarCategoria = (valor) => CATEGORIAS.find((c) => c.valor === valor) ?? CATEGORIAS[0]
export const buscarEstado = (valor) => ESTADOS.find((e) => e.valor === valor) ?? ESTADOS[0]

export const TIPOS_IMAGEN = ['image/jpeg', 'image/png', 'image/webp']
export const TAMANO_MAXIMO_IMAGEN = 2 * 1024 * 1024

/* Validadores del formulario de recursos (mismas reglas que validarRecurso en el backend) */
export const validarNombreRecurso = (valor = '') => {
  const texto = valor.trim().replace(/\s+/g, ' ')
  if (!texto) return 'El nombre es obligatorio.'
  if (texto.length < 3 || texto.length > 30) return 'El nombre debe tener entre 3 y 30 caracteres.'
  return ''
}

export const validarDescripcionRecurso = (valor = '') => {
  const longitud = valor.trim().length
  if (longitud > 0 && (longitud < 10 || longitud > 500)) {
    return 'La descripción debe tener entre 10 y 500 caracteres, o dejarse vacía.'
  }
  return ''
}

export const validarPrecioRecurso = (valor = '') => {
  const texto = String(valor).trim()
  if (!texto) return ''
  if (!/^\d+(\.\d+)?$/.test(texto)) return 'Ingresa un precio numérico válido.'

  const numero = Number(texto)
  if (!Number.isFinite(numero) || numero <= 0) return 'El precio debe ser mayor que 0.'
  if (numero > 100000) return 'El precio debe ser mayor que 0 y no superar 100000.'
  if (Math.abs(numero * 100 - Math.round(numero * 100)) > 1e-9) return 'El precio debe tener máximo 2 decimales.'
  return ''
}

export const normalizarEtiquetasRecurso = (valor = '') => {
  const lista = Array.isArray(valor) ? valor : String(valor).split(',')
  return lista.map((etiqueta) => etiqueta.trim().replace(/\s+/g, ' ')).filter(Boolean)
}

export const validarEtiquetasRecurso = (valor = '') => {
  const etiquetas = normalizarEtiquetasRecurso(valor)
  if (etiquetas.length > 15) return 'El recurso puede tener máximo 15 etiquetas.'
  if (etiquetas.some((etiqueta) => etiqueta.length < 2 || etiqueta.length > 30)) {
    return 'Cada etiqueta debe tener entre 2 y 30 caracteres.'
  }

  const normalizadas = etiquetas.map((etiqueta) =>
    etiqueta.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es'),
  )
  if (new Set(normalizadas).size !== normalizadas.length) return 'Las etiquetas no pueden repetirse.'
  return ''
}

export const validarImagen = (archivo) => {
  if (!archivo) return ''
  if (!TIPOS_IMAGEN.includes(archivo.type)) return 'La imagen debe ser JPG, PNG o WEBP.'
  if (archivo.size > TAMANO_MAXIMO_IMAGEN) return 'La imagen no debe superar los 2 MB.'
  return ''
}
