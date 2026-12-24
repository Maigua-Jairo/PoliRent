import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { buscarCategoria, buscarEstado } from './recursos.jsx'
import { buscarEstadoPrestamo } from './prestamos.js'

const TITULOS = {
  prestamos: 'Reporte de préstamos',
  recursos: 'Reporte de recursos',
  penalizaciones: 'Reporte de penalizaciones',
}

const ESTADOS_PENALIZACION = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  pagada: 'Pagada',
  anulada: 'Anulada',
  parcial: 'Parcial',
}

const fecha = (valor) => {
  if (!valor) return ''
  const parsed = new Date(valor)
  return Number.isNaN(parsed.getTime())
    ? ''
    : new Intl.DateTimeFormat('es-EC', {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: 'America/Guayaquil',
    }).format(parsed)
}

const moneda = (valor) => new Intl.NumberFormat('es-EC', {
  style: 'currency',
  currency: 'USD',
}).format(Number(valor) || 0)

const numero = (valor) => valor === null || valor === undefined ? '' : String(valor)
const categoria = (valor) => valor ? buscarCategoria(valor).etiqueta : ''
const estadoRecurso = (valor) => valor ? buscarEstado(valor).etiqueta : ''
const estadoPrestamo = (valor) => valor === 'pendiente' ? 'Pendiente' : buscarEstadoPrestamo(valor).etiqueta

const ETIQUETAS_INCIDENTE = {
  danado: 'Dañado',
  incompleto: 'Incompleto',
  perdido: 'Perdido',
}

export const obtenerMotivosIncidente = (recurso, prestamos = []) => {
  const motivos = [...new Set(
    prestamos
      .filter((prestamo) => prestamo.recurso === recurso && prestamo.condicion && prestamo.condicion !== 'bueno')
      .map((prestamo) => ETIQUETAS_INCIDENTE[prestamo.condicion] ?? prestamo.condicion),
  )]
  return motivos.length ? motivos.join(', ') : 'Sin incidentes'
}

const ESQUEMAS = {
  prestamos: {
    columnas: [
      ['N.º', (_fila, indice) => String(indice + 1)],
      ['Estudiante', (fila) => fila.estudiante],
      ['Recurso', (fila) => fila.recurso],
      ['Estado', (fila) => estadoPrestamo(fila.estado)],
      ['Cantidad', (fila) => numero(fila.cantidad)],
      ['Solicitada', (fila) => fecha(fila.solicitadoEl)],
      ['Retiro', (fila) => fecha(fila.fechaRetiroProgramada)],
      ['Entregado', (fila) => fecha(fila.fechaEntregaReal)],
      ['Devolución prevista', (fila) => fecha(fila.fechaDevolucionProgramada)],
    ],
    filas: (datos) => datos.prestamos ?? [],
  },
  recursos: {
    columnas: [
      ['Recurso', (fila) => fila.recurso],
      ['Categoría', (fila) => categoria(fila.categoria)],
      ['Estado actual', (fila) => estadoRecurso(fila.estado)],
      ['Precio', (fila) => moneda(fila.precio)],
      ['Solicitudes', (fila) => numero(fila.solicitudes)],
      ['Cantidad de préstamos', (fila) => numero(fila.vecesPrestado)],
      ['Última entrega', (fila) => fecha(fila.ultimaEntrega)],
      ['Incidentes', (fila) => numero(fila.incidentes)],
      ['Motivo del incidente', (fila, _indice, datos) => obtenerMotivosIncidente(fila.recurso, datos.prestamos)],
    ],
    filas: (datos) => datos.recursos ?? [],
  },
  penalizaciones: {
    columnas: [
      ['N.º', (_fila, indice) => String(indice + 1)],
      ['Estudiante', (fila) => fila.estudiante],
      ['Cédula', (fila) => fila.cedula],
      ['Correo', (fila) => fila.correo],
      ['Recurso', (fila) => fila.recurso],
      ['Tipo', (fila) => fila.tipo],
      ['Monto', (fila) => moneda(fila.monto)],
      ['Días de atraso', (fila) => numero(fila.diasAtraso)],
      ['Estado', (fila) => ESTADOS_PENALIZACION[fila.estado] ?? fila.estado],
      ['Registro', (fila) => fecha(fila.fechaRegistro ?? fila.registradaEl)],
      ['Fecha pago', (fila) => fecha(fila.fechaPago)],
    ],
    filas: (datos) => datos.penalizaciones ?? [],
  },
}

export const columnasReportePrestamos = ESQUEMAS.prestamos.columnas.map(([etiqueta]) => etiqueta)
export const columnasReporteRecursos = ESQUEMAS.recursos.columnas.map(([etiqueta]) => etiqueta)
export const columnasReportePenalizaciones = ESQUEMAS.penalizaciones.columnas.map(([etiqueta]) => etiqueta)

export const calcularMontoTotalRecaudado = (penalizaciones = []) => Math.round(
  penalizaciones.reduce((total, penalizacion) => {
    if (Array.isArray(penalizacion.desglose)) {
      return total + penalizacion.desglose
        .filter((componente) => componente.estado === 'pagada')
        .reduce((monto, componente) => monto + (Number(componente.monto) || 0), 0)
    }
    return total + (penalizacion.estado === 'pagada' ? Number(penalizacion.monto) || 0 : 0)
  }, 0) * 100,
) / 100

export const generarReportePDF = (tipo, datos, rango) => {
  const esquema = ESQUEMAS[tipo]
  if (!esquema) throw new Error('El tipo de reporte no es válido.')

  const doc = new jsPDF({ orientation: 'landscape', format: 'a4', unit: 'mm' })
  const titulo = TITULOS[tipo]
  const filas = esquema.filas(datos)
  const cuerpo = filas.length
    ? filas.map((fila, indice) => esquema.columnas.map(([, obtenerValor]) => String(obtenerValor(fila, indice, datos) ?? '')))
    : [esquema.columnas.map((_, indice) => indice === 0 ? 'Sin registros en el período.' : '')]
  const rangoTexto = `Período: ${rango.desde} al ${rango.hasta}`
  const fechaGeneracion = new Intl.DateTimeFormat('es-EC', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Guayaquil',
  }).format(new Date())

  const resumen = (() => {
    if (tipo === 'prestamos') {
      return [
        ['Registros', String(filas.length)],
        ['Unidades', String(filas.reduce((total, fila) => total + (Number(fila.cantidad) || 0), 0))],
      ]
    }
    if (tipo === 'recursos') {
      return [
        ['Recursos', String(filas.length)],
        ['Solicitudes', String(filas.reduce((total, fila) => total + (Number(fila.solicitudes) || 0), 0))],
        ['Cantidad de préstamos', String(filas.reduce((total, fila) => total + (Number(fila.vecesPrestado) || 0), 0))],
      ]
    }
    return [
      ['Registros', String(filas.length)],
      ['Monto total recaudado', moneda(calcularMontoTotalRecaudado(filas))],
    ]
  })()

  doc.setProperties({ title: titulo, subject: rangoTexto, creator: 'PoliRent' })
  doc.setFillColor(19, 53, 92)
  doc.rect(0, 0, 297, 34, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(20)
  doc.text('POLIRENT', 14, 16)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.text('Escuela Politécnica Nacional', 14, 23)
  doc.text('Sistema de préstamo de recursos', 14, 28)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.text(titulo.toUpperCase(), 283, 16, { align: 'right' })
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.text(`Generado: ${fechaGeneracion}`, 283, 23, { align: 'right' })
  doc.text(rangoTexto, 283, 28, { align: 'right' })

  doc.setTextColor(19, 53, 92)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.text('INFORMACIÓN DEL REPORTE', 14, 43)
  doc.setDrawColor(210, 220, 232)
  doc.line(14, 46, 283, 46)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(71, 85, 105)
  doc.text(`Tipo de reporte: ${TITULOS[tipo]}`, 14, 52)
  doc.text(`Período: ${rango.desde} al ${rango.hasta}`, 14, 57)
  doc.text(`Registros encontrados: ${filas.length}`, 14, 62)

  const inicioResumen = 68
  doc.setFillColor(236, 246, 255)
  doc.roundedRect(205, inicioResumen - 5, 78, 27, 2, 2, 'F')
  doc.setTextColor(19, 53, 92)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.text('RESUMEN', 211, inicioResumen + 1)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  resumen.forEach(([etiqueta, valor], indice) => {
    const y = inicioResumen + 7 + indice * 5
    doc.setTextColor(71, 85, 105)
    doc.text(etiqueta, 211, y)
    doc.setTextColor(15, 23, 42)
    doc.setFont('helvetica', 'bold')
    doc.text(valor, 277, y, { align: 'right' })
    doc.setFont('helvetica', 'normal')
  })

  autoTable(doc, {
    head: [esquema.columnas.map(([etiqueta]) => etiqueta)],
    body: cuerpo,
    startY: 98,
    margin: { top: 18, right: 14, bottom: 28, left: 14 },
    theme: 'grid',
    tableWidth: doc.internal.pageSize.getWidth() - 28,
    styles: { fontSize: 7.5, cellPadding: 2, overflow: 'linebreak', valign: 'middle' },
    headStyles: { fillColor: [236, 246, 255], textColor: [19, 53, 92], fontStyle: 'bold', lineColor: [210, 220, 232] },
    bodyStyles: { textColor: [51, 65, 85], lineColor: [226, 232, 240] },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    didDrawPage: ({ pageNumber }) => {
      const ancho = doc.internal.pageSize.getWidth()
      const alto = doc.internal.pageSize.getHeight()
      doc.setDrawColor(210, 220, 232)
      doc.line(14, alto - 24, ancho - 14, alto - 24)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(7)
      doc.setTextColor(19, 53, 92)
      doc.text('Términos y condiciones', 14, alto - 18)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(7)
      doc.setTextColor(100, 116, 139)
      doc.text('Documento generado por PoliRent para fines administrativos.', 14, alto - 13)
      doc.text('Gracias por utilizar PoliRent.', ancho - 14, alto - 18, { align: 'right' })
      doc.text(`Página ${pageNumber}`, ancho - 14, alto - 13, { align: 'right' })
    },
  })

  return doc.output('blob')
}
