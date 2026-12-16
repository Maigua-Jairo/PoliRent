// Politicas de prestamo: penalizaciones, horario de entrega/devolucion y terminos y condiciones.
// Funciones puras (sin base de datos). Leen process.env al llamarse para poder cambiarlas en las pruebas.

const ZONA_HORARIA = 'America/Guayaquil'
// Ecuador no tiene horario de verano: siempre UTC-5
const DESFASE_ECUADOR = '-05:00'
const TOPE_PORCENTAJE = 100
const TERMINOS_VERSION = '1.0'
const CONDICIONES = ['bueno', 'danado', 'incompleto', 'perdido']
const MS_DIA = 24 * 60 * 60 * 1000
const MS_HORA = 60 * 60 * 1000
// plazo maximo de un prestamo en dias calendario (lo valida validarSolicitudPrestamo y lo explica el asistente)
const DIAS_MAX_PRESTAMO = 30

const numeroEntorno = (nombre, defecto) => {
    const valor = Number(process.env[nombre])
    return process.env[nombre] !== undefined && process.env[nombre] !== '' && Number.isFinite(valor) && valor >= 0 ? valor : defecto
}
const horaEntorno = (nombre, defecto) => {
    const valor = process.env[nombre]?.trim()
    return valor && /^([01]\d|2[0-3]):[0-5]\d$/.test(valor) ? valor : defecto
}
const aMinutos = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number)
    return h * 60 + m
}
const redondear = (x) => Math.round(x * 100) / 100

// entero >= minimo leido de una variable de entorno (si no es valido, el valor por defecto)
const enteroEntorno = (nombre, defecto, minimo = 0) => {
    const valor = numeroEntorno(nombre, defecto)
    return Number.isInteger(valor) && valor >= minimo ? valor : defecto
}

// maximo de solicitudes activas (pendiente, aprobado o entregado) que un estudiante puede tener a la vez
const maxSolicitudesActivas = () => enteroEntorno('MAX_SOLICITUDES_ACTIVAS', 5, 1)

// longitud permitida del motivo con el que el administrador rechaza una solicitud
const limitesMotivoRechazo = () => {
    const min = enteroEntorno('MOTIVO_RECHAZO_MIN', 30, 1)
    const max = enteroEntorno('MOTIVO_RECHAZO_MAX', 200, 1)
    return max >= min ? {min, max} : {min: 30, max: 200}
}

// minutos antes de la hora programada en los que ya se puede registrar la entrega
const toleranciaEntregaMin = () => enteroEntorno('ENTREGA_TOLERANCIA_MIN', 30)

// dias maximos de anticipacion con los que se puede programar la entrega
const reservaMaxDiasAnticipacion = () => enteroEntorno('RESERVA_MAX_DIAS_ANTICIPACION', 30)

// horas antes de la devolucion en las que se envia un recordatorio (de mayor a menor, sin repetidas)
const horasRecordatorio = () => {
    const texto = process.env.RECORDATORIO_HORAS_ANTES
    const lista = typeof texto === 'string' && texto.trim()
        ? texto.split(',').map(h => Number(h.trim())).filter(h => Number.isFinite(h) && h > 0)
        : []
    return [...new Set(lista.length ? lista : [24, 1])].sort((a, b) => b - a)
}

// cada cuantos minutos se revisan los recordatorios de devolucion
const intervaloRecordatorioMin = () => enteroEntorno('RECORDATORIO_INTERVALO_MIN', 15, 1)

// unidades maximas que se pueden pedir en una sola solicitud
const maxCantidadPorSolicitud = () => enteroEntorno('MAX_CANTIDAD_POR_SOLICITUD', 10, 1)

// unidades maximas que puede tener un recurso del inventario
const maxCantidadRecurso = () => enteroEntorno('MAX_CANTIDAD_RECURSO', 1000, 1)

// longitud permitida del motivo con el que el estudiante cancela una solicitud
const limitesMotivoCancelacion = () => {
    const min = enteroEntorno('MOTIVO_CANCELACION_MIN', 10, 1)
    const max = enteroEntorno('MOTIVO_CANCELACION_MAX', 200, 1)
    return max >= min ? {min, max} : {min: 10, max: 200}
}

// con NOTIFICAR_POR_CORREO=false las notificaciones no se envian por correo (solo quedan en la campana)
const notificarPorCorreo = () => process.env.NOTIFICAR_POR_CORREO !== 'false'

// verificacion de la cuenta por correo al registrarse (solo si ademas hay un proveedor de correo configurado)
const verificarCorreoActivo = () => process.env.VERIFICAR_CORREO !== 'false'
// horas de validez del enlace de verificacion y segundos minimos entre dos reenvios
const horasVerificacion = () => numeroEntorno('VERIFICACION_HORAS', 24) || 24
const esperaReenvioSeg = () => numeroEntorno('VERIFICACION_ESPERA_SEG', 60)

// tarifas en porcentaje del precio del recurso (por unidad; se multiplica por la cantidad prestada)
const tarifas = () => ({
    atrasoPorDia: numeroEntorno('PENALIZACION_ATRASO_DIA', 5),
    // prestamos del mismo dia (retiro y devolucion el mismo dia): % por hora o fraccion, hasta atrasoPorDia
    atrasoPorHora: numeroEntorno('PENALIZACION_ATRASO_HORA', 2),
    danio: numeroEntorno('PENALIZACION_DANIO', 20),
    perdida: numeroEntorno('PENALIZACION_PERDIDA', 100),
    tope: TOPE_PORCENTAJE
})

// horario permitido para entregar y devolver (hora de Ecuador)
const horario = () => ({
    inicio: horaEntorno('HORARIO_INICIO', '07:00'),
    fin: horaEntorno('HORARIO_FIN', '18:00'),
    zona: ZONA_HORARIA
})

// con VALIDAR_HORARIO=false no se valida el horario (desarrollo y pruebas)
const horarioActivo = () => process.env.VALIDAR_HORARIO !== 'false'

// con VALIDAR_FINES_DE_SEMANA=false se permite programar, entregar y devolver en sabado y domingo
const finesDeSemanaActivo = () => process.env.VALIDAR_FINES_DE_SEMANA !== 'false'

// minutos desde la medianoche en hora de Ecuador
const minutosDelDia = (fecha) => {
    const partes = new Intl.DateTimeFormat('en-GB', {timeZone: ZONA_HORARIA, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'})
        .formatToParts(new Date(fecha))
    const hora = Number(partes.find(p => p.type === 'hour').value) % 24
    const minuto = Number(partes.find(p => p.type === 'minute').value)
    return hora * 60 + minuto
}

// inicio y fin inclusive
const dentroDeHorario = (fecha = new Date()) => {
    const {inicio, fin} = horario()
    const minutos = minutosDelDia(fecha)
    return minutos >= aMinutos(inicio) && minutos <= aMinutos(fin)
}

const mensajeHorario = () => {
    const {inicio, fin} = horario()
    return `La entrega y la devolucion solo se registran entre las ${inicio} y las ${fin} (hora de Ecuador)`
}

// fecha AAAA-MM-DD de un instante en hora de Ecuador
const fechaEcuador = (fecha) => new Intl.DateTimeFormat('en-CA', {timeZone: ZONA_HORARIA, year: 'numeric', month: '2-digit', day: '2-digit'})
    .format(new Date(fecha))

// "AAAA-MM-DD" de un dia que existe (descarta 2026-02-31)
const esFechaISO = (texto) => typeof texto === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(texto)
    && !Number.isNaN(Date.parse(texto)) && new Date(texto).toISOString().slice(0, 10) === texto
// "HH:mm" de 00:00 a 23:59
const esHora = (texto) => typeof texto === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(texto)
// dia "AAAA-MM-DD" a la hora "HH:mm" de Ecuador
const combinarFechaHora = (fecha, hora) => new Date(`${fecha}T${hora}:00${DESFASE_ECUADOR}`)
// "AAAA-MM-DD" del dia siguiente a `fecha` en Ecuador
const diaSiguiente = (fecha) => fechaEcuador(new Date(combinarFechaHora(fecha, '12:00').getTime() + MS_DIA))

// sabado o domingo en hora de Ecuador
const esFinDeSemana = (fecha) => [0, 6].includes(new Date(`${fechaEcuador(fecha)}T12:00:00Z`).getUTCDay())

// "AAAA-MM-DD" del primer dia de lunes a viernes a partir de `fecha` (incluida); sin la validacion, la misma fecha
const diaHabilDesde = (fecha) => {
    let dia = fecha
    while (finesDeSemanaActivo() && esFinDeSemana(combinarFechaHora(dia, '12:00'))) dia = diaSiguiente(dia)
    return dia
}

const MSG_FIN_DE_SEMANA = 'No se atiende los fines de semana'
// mismo mensaje para el retiro y la devolucion programados (corto y directo)
const mensajeFinDeSemana = () => `${MSG_FIN_DE_SEMANA}; elige un dia de lunes a viernes`

// "dd/MM/yyyy HH:mm" en hora de Ecuador (para mensajes y notificaciones)
const formatearFechaHora = (fecha) => {
    const partes = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
        timeZone: ZONA_HORARIA, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date(fecha)).map(p => [p.type, p.value]))
    return `${partes.day}/${partes.month}/${partes.year} ${partes.hour}:${partes.minute}`
}

// "AAAA-MM-DD" -> ese dia a la hora de fin del horario en Ecuador; con hora -> new Date(valor); invalida -> null
const normalizarFechaDevolucion = (valor) => {
    if(typeof valor !== 'string' && !(valor instanceof Date)) return null
    if(typeof valor === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(valor.trim())){
        const texto = valor.trim()
        // descarta fechas imposibles como 2026-02-31
        if(Number.isNaN(Date.parse(texto)) || new Date(texto).toISOString().slice(0, 10) !== texto) return null
        return new Date(`${texto}T${horario().fin}:00${DESFASE_ECUADOR}`)
    }
    const fecha = new Date(valor)
    return Number.isNaN(fecha.getTime()) ? null : fecha
}

// ultimo instante (23:59:59.999 hora de Ecuador) del dia "hoy + dias": el limite se cuenta por dias calendario
const limiteMaximoDevolucion = (dias, ahora = new Date()) => {
    const hoy = new Date(`${fechaEcuador(ahora)}T00:00:00${DESFASE_ECUADOR}`)
    const destino = fechaEcuador(new Date(hoy.getTime() + dias * MS_DIA + 12 * 60 * 60 * 1000))
    return new Date(`${destino}T23:59:59.999${DESFASE_ECUADOR}`)
}

const dolares = (monto) => `$${(Number(monto) || 0).toFixed(2)}`
const cantidadValida = (cantidad) => Number.isInteger(Number(cantidad)) && Number(cantidad) >= 1 ? Number(cantidad) : 1

/**
 * Penalizacion por atraso (funcion pura; la usan la devolucion, el atraso en curso y el asistente).
 * - Prestamo del mismo dia (retiro y devolucion programados el mismo dia en Ecuador) con menos de 24 h de atraso:
 *   por hora o fraccion, porcentaje = min(horas x atrasoPorHora, atrasoPorDia).
 * - En otro caso (o con 24 h o mas): por dia o fraccion, porcentaje = min(dias x atrasoPorDia, tope).
 * Monto = precio x cantidad x porcentaje / 100 (2 decimales).
 * @returns {{tipoCalculo: 'hora'|'dia', unidades, porcentaje, monto, formula, dias, horas}}
 */
const calcularPenalizacionAtraso = ({fechaRetiro = null, fechaDevolucion, fechaReal, precio, cantidad = 1}) => {
    const t = tarifas()
    const base = Number(precio) || 0
    const unidadesPrestadas = cantidadValida(cantidad)
    const diferencia = new Date(fechaReal) - new Date(fechaDevolucion)
    const atrasado = Number.isFinite(diferencia) && diferencia > 0
    const dias = atrasado ? Math.ceil(diferencia / MS_DIA) : 0
    const horas = atrasado ? Math.ceil(diferencia / MS_HORA) : 0
    const mismoDia = Boolean(fechaRetiro) && fechaEcuador(fechaRetiro) === fechaEcuador(fechaDevolucion)
    const porHora = mismoDia && atrasado && diferencia < MS_DIA
    const tipoCalculo = porHora ? 'hora' : 'dia'
    const unidades = porHora ? horas : dias
    const porcentaje = porHora
        ? Math.min(horas * t.atrasoPorHora, t.atrasoPorDia)
        : Math.min(dias * t.atrasoPorDia, t.tope)
    const monto = redondear(base * unidadesPrestadas * porcentaje / 100)
    const tarifa = porHora ? t.atrasoPorHora : t.atrasoPorDia
    const tope = porHora ? `tope ${t.atrasoPorDia} % el primer dia` : `tope ${t.tope} %`
    const formula = atrasado
        ? `${tarifa} % x ${unidades} ${porHora ? 'hora(s)' : 'dia(s)'} = ${porcentaje} % (${tope}); `
            + `${dolares(base)} x ${unidadesPrestadas} unidad(es) x ${porcentaje} % = ${dolares(monto)}`
        : 'Sin atraso: no hay penalizacion'
    return {tipoCalculo, unidades, porcentaje, monto, formula, dias, horas}
}

// atraso por dia (compatibilidad): {dias, monto} de una unidad sin fecha de retiro
const calcularAtraso = (fechaDevolucion, fechaReal, precio) => {
    const {dias, monto} = calcularPenalizacionAtraso({fechaDevolucion, fechaReal, precio})
    return {dias, monto}
}

const DESCRIPCIONES = {
    danado: 'Recurso devuelto danado',
    incompleto: 'Recurso devuelto incompleto'
}

// nombre corto de cada concepto en el desglose ("perdida $5.00 + atraso $0.10")
const ETIQUETAS = {perdido: 'perdida', danado: 'dano', incompleto: 'incompleto'}

// penalizaciones de una devolucion. Cada concepto se calcula sobre precio x cantidad y, cuando coinciden
// (atraso + perdida, atraso + dano), se suman sin tope conjunto: el unico tope es el del atraso (100 % por
// prestamo, o el % diario en el primer dia de un prestamo del mismo dia). Cada concepto trae porcentaje y formula.
const calcularPenalizaciones = ({precio, cantidad = 1, fechaRetiro = null, fechaDevolucion, fechaDevolucionReal, condicion = 'bueno'}) => {
    const unidades = cantidadValida(cantidad)
    const precioUnidad = Number(precio) || 0
    const base = precioUnidad * unidades
    if(base <= 0) return {penalizaciones: [], total: 0, sinPrecio: true}
    const t = tarifas()
    const penalizaciones = []
    const porCondicion = (tipo, porcentaje, descripcion) => {
        const monto = redondear(base * porcentaje / 100)
        penalizaciones.push({tipo, monto, porcentaje, etiqueta: ETIQUETAS[condicion], descripcion,
            formula: `${dolares(precioUnidad)} x ${unidades} unidad(es) x ${porcentaje} % = ${dolares(monto)}`})
    }

    if(condicion === 'perdido'){
        porCondicion('perdida', t.perdida, 'Recurso perdido')
    }else if(['danado', 'incompleto'].includes(condicion)){
        porCondicion('danio', t.danio, DESCRIPCIONES[condicion])
    }

    const atraso = calcularPenalizacionAtraso({fechaRetiro, fechaDevolucion, fechaReal: fechaDevolucionReal, precio, cantidad: unidades})
    if(atraso.unidades > 0){
        const porHora = atraso.tipoCalculo === 'hora'
        penalizaciones.push({
            tipo: 'atraso', monto: atraso.monto, porcentaje: atraso.porcentaje, etiqueta: 'atraso', formula: atraso.formula, dias: atraso.dias,
            ...(porHora ? {horas: atraso.horas} : {}),
            descripcion: porHora
                ? `Atraso de ${atraso.horas} hora(s) en la devolucion (prestamo del mismo dia)`
                : `Atraso de ${atraso.dias} dia(s) en la devolucion`
        })
    }
    const validas = penalizaciones.filter(p => p.monto > 0)
    return {penalizaciones: validas, total: redondear(validas.reduce((s, p) => s + p.monto, 0)), sinPrecio: false}
}

/**
 * Lista de penalizaciones de una devolucion con su total (funcion pura; la usan la devolucion y el asistente).
 * El atraso se mide hasta fechaDevolucionReal (en la devolucion, el momento en que se registra).
 * @returns {{items: Array<{tipo, monto, porcentaje, formula, etiqueta, descripcion}>, total: number, sinPrecio: boolean}}
 */
const calcularPenalizacionesDevolucion = (datos) => {
    const {penalizaciones, total, sinPrecio} = calcularPenalizaciones(datos)
    return {items: penalizaciones, total, sinPrecio}
}

// "Debes $5.10: perdida $5.00 + atraso $0.10" ("" sin penalizaciones)
const resumenPenalizaciones = (items = [], total) => items.length
    ? `Debes ${dolares(total ?? items.reduce((s, p) => s + p.monto, 0))}: ${items.map(p => `${p.etiqueta ?? p.tipo} ${dolares(p.monto)}`).join(' + ')}`
    : ''

// terminos y condiciones que el estudiante acepta al solicitar
const textoTerminos = () => {
    const t = tarifas()
    const h = horario()
    const maximo = maxSolicitudesActivas()
    return {
        version: TERMINOS_VERSION,
        tarifas: t,
        horario: h,
        maxSolicitudesActivas: maximo,
        condiciones: [
            `Si el recurso se devuelve danado o incompleto, pagaras el ${t.danio} % de su precio.`,
            `Si pierdes el recurso, debes reponerlo completo o pagar el ${t.perdida} % de su precio.`,
            `Por cada dia o fraccion de atraso en la devolucion pagaras el ${t.atrasoPorDia} % del precio del recurso, hasta un maximo del ${t.tope} %.`,
            `Si el retiro y la devolucion son el mismo dia, el atraso se cobra por hora o fraccion: ${t.atrasoPorHora} % del precio por hora, hasta el ${t.atrasoPorDia} % el primer dia.`,
            'El precio es por unidad: si pides varias unidades, las penalizaciones se multiplican por la cantidad.',
            'Si coinciden el atraso y una devolucion danada, incompleta o perdida, sus penalizaciones se suman; el tope del atraso no limita el monto por la condicion.',
            `La entrega y la devolucion solo se realizan entre las ${h.inicio} y las ${h.fin} (hora de Ecuador), de lunes a viernes: no se atiende los fines de semana.`,
            'Si no devuelves el recurso, la asociacion contactara a tu docente de referencia.',
            'Mientras tengas penalizaciones pendientes no podras solicitar nuevos recursos.',
            `Puedes tener como maximo ${maximo} solicitudes activas (pendientes, aprobadas o entregadas) al mismo tiempo.`
        ]
    }
}

export {
    ZONA_HORARIA, TOPE_PORCENTAJE, TERMINOS_VERSION, CONDICIONES, MS_DIA, MS_HORA, DIAS_MAX_PRESTAMO, MSG_FIN_DE_SEMANA,
    tarifas, horario, horarioActivo, finesDeSemanaActivo, esFinDeSemana, diaHabilDesde, mensajeFinDeSemana, minutosDelDia, dentroDeHorario, mensajeHorario,
    normalizarFechaDevolucion, limiteMaximoDevolucion, calcularAtraso, calcularPenalizacionAtraso, calcularPenalizaciones, calcularPenalizacionesDevolucion, resumenPenalizaciones, textoTerminos,
    maxCantidadPorSolicitud, maxCantidadRecurso, limitesMotivoCancelacion, notificarPorCorreo, verificarCorreoActivo, horasVerificacion, esperaReenvioSeg,
    maxSolicitudesActivas, limitesMotivoRechazo, toleranciaEntregaMin, reservaMaxDiasAnticipacion, horasRecordatorio, intervaloRecordatorioMin,
    fechaEcuador, esFechaISO, esHora, combinarFechaHora, diaSiguiente, formatearFechaHora
}
