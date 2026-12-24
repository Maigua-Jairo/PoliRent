// Deben coincidir con ESTADOS_PRESTAMO en backend/src/models/Prestamo.js
// movimiento: título que se muestra en "Últimos movimientos"; tono: color del icono de ese movimiento
export const ESTADOS_PRESTAMO = [
  { valor: 'pendiente', etiqueta: 'En revisión', movimiento: 'Solicitud en revisión', tono: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400' },
  { valor: 'aprobado', etiqueta: 'Aprobada', movimiento: 'Solicitud aprobada', tono: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400' },
  { valor: 'entregado', etiqueta: 'En préstamo', movimiento: 'Préstamo entregado', tono: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400' },
  { valor: 'devuelto', etiqueta: 'Devuelto', movimiento: 'Devolución registrada', tono: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400' },
  { valor: 'rechazado', etiqueta: 'Rechazada', movimiento: 'Solicitud rechazada', tono: 'bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400' },
  { valor: 'cancelado', etiqueta: 'Cancelada', movimiento: 'Solicitud cancelada', tono: 'bg-slate-100 text-slate-500 dark:bg-slate-500/15 dark:text-slate-400' },
]

export const buscarEstadoPrestamo = (valor) => ESTADOS_PRESTAMO.find((e) => e.valor === valor) ?? ESTADOS_PRESTAMO[0]

const normalizarTexto = (valor) =>
  String(valor ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('es')

export const filtrarPrestamosAdmin = (prestamos, { busqueda = '', estado = '', estadosIncluidos } = {}) => {
  const consulta = normalizarTexto(busqueda.trim())

  return prestamos.filter((prestamo) => {
    if (estadosIncluidos && !estadosIncluidos.includes(prestamo.estado)) return false
    if (estado && prestamo.estado !== estado) return false
    if (!consulta) return true

    const texto = [
      prestamo.usuario?.nombres,
      prestamo.usuario?.apellidos,
      prestamo.usuario?.correo,
      prestamo.recurso?.nombre,
      prestamo.recurso?.categoria,
      buscarEstadoPrestamo(prestamo.estado).etiqueta,
      prestamo.estado,
    ].map(normalizarTexto).join(' ')

    return texto.includes(consulta)
  })
}

export const ESTADOS_ACTIVOS = ['pendiente', 'aprobado', 'entregado']
// Mismas reglas que cancelarPrestamo en backend/src/controllers/prestamoController.js
export const ESTADOS_CANCELABLES = ['pendiente']
export const puedeCancelar = (prestamo) => ESTADOS_CANCELABLES.includes(prestamo?.estado)
export const mensajeSolicitudesActivas = (activas, maximo) => {
  const disponibles = Math.max(0, maximo - activas)
  return `Tienes ${activas} de ${maximo} solicitudes activas; puedes pedir ${disponibles} recurso${disponibles === 1 ? '' : 's'} más.`
}
export const mensajeMaximoSolicitudes = (maximo) =>
  `Alcanzaste el máximo de ${maximo} solicitudes activas; cancela una solicitud pendiente, espera una respuesta o devuelve un recurso antes de solicitar otro.`
// Mismo límite que solicitarPrestamo en backend/src/controllers/prestamoController.js
export const mensajePrestamoActivo = (prestamo) => {
  const recurso = prestamo?.recurso?.nombre ? ` (${prestamo.recurso.nombre})` : ''
  return prestamo?.estado === 'pendiente'
    ? `Ya tienes una solicitud en revisión${recurso}. Cancélala o espera la respuesta antes de solicitar otro recurso.`
    : `Ya tienes un préstamo en curso${recurso}. Devuélvelo antes de solicitar otro recurso.`
}
// Aprobada (por retirar) o en préstamo (por devolver)
export const enCurso = (prestamo) => ['aprobado', 'entregado'].includes(prestamo?.estado)

// Pestañas de "Mis solicitudes"
export const PESTANAS_SOLICITUDES = [
  { valor: 'todas', etiqueta: 'Todas', estados: null },
  { valor: 'revision', etiqueta: 'En revisión', estados: ['pendiente'] },
  { valor: 'aprobadas', etiqueta: 'Aprobadas', estados: ['aprobado'] },
  { valor: 'prestamo', etiqueta: 'En préstamo', estados: ['entregado'] },
  { valor: 'devueltas', etiqueta: 'Devueltas', estados: ['devuelto'] },
  { valor: 'rechazadas', etiqueta: 'Rechazadas', estados: ['rechazado', 'cancelado'] },
]

export const filtrarPorPestana = (prestamos, pestana) => {
  const { estados } = PESTANAS_SOLICITUDES.find((p) => p.valor === pestana) ?? PESTANAS_SOLICITUDES[0]
  return estados ? prestamos.filter((p) => estados.includes(p.estado)) : prestamos
}

// Ubicación y horario provisionales: el backend aún no expone estos datos.
export const INFO_ENTREGA = {
  ubicacion: 'ESFOT - Laboratorio 2',
  horario: 'Lun - Vie: 07:00 - 16:00',
}

export const INSTRUCCIONES_RETIRO = [
  'Acércate al punto de retiro dentro del horario de atención.',
  'Presenta tu carné estudiantil al responsable.',
  'Revisa el estado del recurso antes de llevártelo.',
]

export const INSTRUCCIONES_DEVOLUCION = [
  'Devuelve el recurso en el mismo punto, dentro del horario de atención.',
  'Entrégalo limpio y con todos sus accesorios.',
  'Hazlo antes de la fecha de devolución para que otros estudiantes puedan usarlo.',
]

const DIA = 24 * 60 * 60 * 1000

// Mismas reglas que validarSolicitudPrestamo en backend/src/middlewares/validationMiddleware.js
export const DIAS_MAX_PRESTAMO = 30
export const DIAS_MAX_ANTICIPACION = 30
export const MOTIVO_MAX = 300

const CORRECCIONES_ORTOGRAFICAS_TERMINOS = [
  [/\bprestamo\b/gi, 'préstamo'],
  [/\bprestamos\b/gi, 'préstamos'],
  [/\bdevolucion\b/gi, 'devolución'],
  [/\bpenalizacion\b/gi, 'penalización'],
  [/\bpenalizaciones\b/gi, 'penalizaciones'],
  [/\bdanado\b/gi, 'dañado'],
  [/\bdanio\b/gi, 'daño'],
  [/\bperdida\b/gi, 'pérdida'],
  [/\basociacion\b/gi, 'asociación'],
  [/\bpagaras\b/gi, 'pagarás'],
  [/\bpodras\b/gi, 'podrás'],
  [/\bmaximo\b/gi, 'máximo'],
  [/\bdias\b/gi, 'días'],
  [/\bdia\b/gi, 'día'],
]

export const normalizarOrtografiaTerminos = (texto = '') =>
  CORRECCIONES_ORTOGRAFICAS_TERMINOS.reduce(
    (resultado, [expresion, reemplazo]) => resultado.replace(expresion, reemplazo),
    String(texto),
  )

/* 'YYYY-MM-DD' (valor de <input type="date">) en hora local */
export const desdeInput = (valor) => {
  const [anio, mes, dia] = valor.split('-').map(Number)
  return new Date(anio, mes - 1, dia)
}

export const aValorInput = (fecha) =>
  `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`

export const sumarDias = (fecha, dias) => new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() + dias)

const fechaEcuador = (fecha) => {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Guayaquil',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(fecha)
  const parte = (tipo) => partes.find((p) => p.type === tipo)?.value
  return `${parte('year')}-${parte('month')}-${parte('day')}`
}

const fechaInputValida = (valor) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false
  const fecha = desdeInput(valor)
  return !Number.isNaN(fecha.getTime()) && aValorInput(fecha) === valor
}

const sumarDiasISO = (valor, dias) => aValorInput(sumarDias(desdeInput(valor), dias))

export const normalizarFechaRetiro = (fecha, hora = '', ahora = new Date()) => {
  const cierre = new Date(ahora)
  cierre.setHours(18, 0, 0, 0)
  return fecha === aValorInput(ahora) && !hora && ahora > cierre ? undefined : fecha || undefined
}

export const validarFechaDevolucion = (valor, hoyOMarca, horaRetiro = '', horaDevolucion = '', ahora = new Date()) => {
  if (!valor) return 'Elige la fecha de devolución.'
  if (!fechaInputValida(valor)) return 'La fecha de devolución no es válida.'

  const fechaRetiro = typeof hoyOMarca === 'string' ? hoyOMarca : fechaEcuador(hoyOMarca ?? ahora)
  const hoy = fechaEcuador(ahora)
  if (valor < hoy) return 'La fecha de devolución debe ser posterior a hoy.'
  if (valor < fechaRetiro) return 'La fecha de devolución no puede ser anterior a la fecha de retiro.'
  if (valor > sumarDiasISO(fechaRetiro, DIAS_MAX_PRESTAMO)) {
    return `El préstamo no puede superar los ${DIAS_MAX_PRESTAMO} días.`
  }

  if (valor === fechaRetiro && horaRetiro && horaDevolucion && horaDevolucion <= horaRetiro) {
    return 'La hora de devolución debe ser posterior a la hora de retiro.'
  }
  return ''
}

export const validarFechaEntrega = (valor, _hora = '', ahora = new Date()) => {
  if (!valor) return ''
  if (!fechaInputValida(valor)) return 'La fecha de retiro no es válida.'
  const hoy = fechaEcuador(ahora)
  if (valor < hoy) return 'La fecha de retiro no puede ser anterior a hoy.'
  if (valor > sumarDiasISO(hoy, DIAS_MAX_ANTICIPACION)) {
    return `El retiro no se puede programar con más de ${DIAS_MAX_ANTICIPACION} días de anticipación.`
  }
  return ''
}

export const obtenerProgramacionEntrega = (fecha = '', hora = '', ahora = new Date()) => {
  if (fecha || hora) return { fecha, hora }
  const apertura = new Date(ahora)
  apertura.setHours(7, 0, 0, 0)
  const cierre = new Date(ahora)
  cierre.setHours(18, 0, 0, 0)
  if (ahora < apertura) return { fecha: aValorInput(ahora), hora: '07:00' }
  if (ahora <= cierre) return { fecha: aValorInput(ahora), hora: '' }
  return { fecha: aValorInput(sumarDias(ahora, 1)), hora: '07:00' }
}

export const validarMotivo = (valor = '') =>
  valor.length > MOTIVO_MAX ? `El motivo no debe superar los ${MOTIVO_MAX} caracteres.` : ''

/* El día elegido con la hora actual: así el día 30 cae justo en el límite que acepta el backend */
export const fechaDevolucionISO = (valor, _ahora = new Date()) => {
  return valor
}

/* Préstamos en curso que deben devolverse en los próximos `dias` días (o ya vencidos) */
export const devolucionesProximas = (prestamos, ahora, dias = 3) =>
  prestamos.filter((p) => p.estado === 'entregado'
    && new Date(p.fechaDevolucionProgramada ?? p.fechaDevolucion) - ahora <= dias * DIA)

/* Días que faltan para la devolución (negativo si ya venció) */
export const diasRestantes = (fecha, ahora) => Math.ceil((new Date(fecha) - ahora) / DIA)

export const formatearFecha = (fecha) =>
  fecha ? new Date(fecha).toLocaleDateString('es-EC', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'

export const formatearFechaHora = (fecha) =>
  fecha
    ? `${formatearFecha(fecha)} · ${new Date(fecha).toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', hour12: false })}`
    : '—'

// Provisional: el recurso no tiene un código de inventario; se arma con la categoría y el final del id
export const codigoRecurso = (recurso) =>
  recurso?._id ? `${(recurso.categoria ?? 'rec').slice(0, 3).toUpperCase()}-${String(recurso._id).slice(-4).toUpperCase()}` : ''
