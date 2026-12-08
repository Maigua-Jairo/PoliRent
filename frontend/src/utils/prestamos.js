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

const inicioDelDia = (fecha) => new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate())

/* 'YYYY-MM-DD' (valor de <input type="date">) en hora local */
export const desdeInput = (valor) => {
  const [anio, mes, dia] = valor.split('-').map(Number)
  return new Date(anio, mes - 1, dia)
}

export const aValorInput = (fecha) =>
  `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`

export const sumarDias = (fecha, dias) => new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() + dias)

export const validarFechaDevolucion = (valor, hoyOMarca, horaRetiro = '', horaDevolucion = '', _ahora = new Date()) => {
  if (!valor) return 'Elige la fecha de devolución.'
  const fecha = desdeInput(valor)
  if (Number.isNaN(fecha.getTime())) return 'La fecha de devolución no es válida.'

  if (typeof hoyOMarca === 'string') {
    const fechaRetiro = desdeInput(hoyOMarca)
    if (!Number.isNaN(fechaRetiro.getTime()) && horaRetiro && horaDevolucion
      && valor === hoyOMarca
      && horaDevolucion <= horaRetiro) {
      return 'La hora de devolución debe ser posterior a la hora de entrega.'
    }
    if (!Number.isNaN(fechaRetiro.getTime()) && fecha > sumarDias(fechaRetiro, DIAS_MAX_PRESTAMO)) {
      return `El préstamo no puede superar los ${DIAS_MAX_PRESTAMO} días desde la fecha de entrega.`
    }
  } else {
    const hoy = hoyOMarca
    if (fecha <= inicioDelDia(hoy)) return 'La fecha de devolución debe ser posterior a hoy.'
    if (fecha > sumarDias(hoy, DIAS_MAX_PRESTAMO)) return `El préstamo no puede superar los ${DIAS_MAX_PRESTAMO} días.`
  }
  return ''
}

export const validarHoraEntrega = (valor) => {
  if (!valor) return ''
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(valor) || valor < '07:00' || valor > '18:00') {
    return 'La hora de retiro debe estar entre las 07:00 y las 18:00 (hora de Ecuador).'
  }
  return ''
}

export const validarHoraDevolucion = (valor) => {
  if (!valor) return ''
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(valor) || valor < '07:00' || valor > '18:00') {
    return 'La hora de devolución debe estar entre las 07:00 y las 18:00 (hora de Ecuador).'
  }
  return ''
}

export const validarFechaEntrega = (valor, hora = '', ahora = new Date()) => {
  if (!valor) return ''
  const fecha = desdeInput(valor)
  if (Number.isNaN(fecha.getTime())) return 'La fecha de retiro no es válida.'
  if (fecha < inicioDelDia(ahora)) return 'La fecha de retiro no puede ser pasada.'
  if (fecha > sumarDias(inicioDelDia(ahora), 30)) return 'La fecha de retiro no puede superar los 30 días de anticipación.'
  if (valor === aValorInput(ahora) && !hora) {
    const cierre = new Date(ahora)
    cierre.setHours(18, 0, 0, 0)
    if (ahora > cierre) return 'Hoy ya cerró la atención; elige una fecha de entrega a partir de mañana.'
  }
  if (hora && !validarHoraEntrega(hora)) return ''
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
