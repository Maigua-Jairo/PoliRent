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

const ESQUEMAS = {
  prestamos: {
    columnas: [
      ['N.º', (_fila, indice) => String(indice + 1)],
      ['Estudiante', (fila) => fila.estudiante],
      ['Cédula', (fila) => fila.cedula],
      ['Correo', (fila) => fila.correo],
      ['Facultad', (fila) => fila.facultad],
      ['Recurso', (fila) => fila.recurso],
      ['Categoría', (fila) => categoria(fila.categoria)],
      ['Estado', (fila) => estadoPrestamo(fila.estado)],
      ['Motivo', (fila) => fila.motivoPrestamo],
      ['Solicitado el', (fila) => fecha(fila.solicitadoEl)],
      ['Cantidad', (fila) => numero(fila.cantidad)],
      ['Retiro programado', (fila) => fecha(fila.fechaRetiroProgramada)],
      ['Entrega real', (fila) => fecha(fila.fechaEntregaReal)],
      ['Devolución prevista', (fila) => fecha(fila.fechaDevolucionProgramada)],
      ['Devolución real', (fila) => fecha(fila.fechaDevolucionReal)],
      ['Docente', (fila) => fila.docente],
      ['Correo docente', (fila) => fila.correoDocente],
      ['Teléfono docente', (fila) => fila.telefonoDocente],
      ['Entregado por', (fila) => fila.entregadoPor],
      ['Recibido por', (fila) => fila.recibidoPor],
      ['Condición', (fila) => fila.condicion],
      ['Evidencia entrega', (fila) => fila.evidenciaEntrega],
      ['Evidencia devolución', (fila) => fila.evidenciaDevolucion],
      ['Penalización total', (fila) => moneda(fila.penalizacionTotal)],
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
      ['Veces prestado', (fila) => numero(fila.vecesPrestado)],
      ['Última entrega', (fila) => fecha(fila.ultimaEntrega)],
      ['Devoluciones con incidente', (fila) => numero(fila.incidentes)],
      ['Penalizado', (fila) => moneda(fila.penalizado)],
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
      ['Registrada el', (fila) => fecha(fila.fechaRegistro ?? fila.registradaEl)],
      ['Pagada el', (fila) => fecha(fila.fechaPago)],
      ['Motivo de anulación', (fila) => fila.motivoAnulacion],
      ['Comprobante (URL)', (fila) => fila.comprobante],
      ['Referencia', (fila) => fila.referencia],
      ['Revisada el', (fila) => fecha(fila.fechaRevision)],
    ],
    filas: (datos) => datos.penalizaciones ?? [],
  },
}

export const generarReportePDF = (tipo, datos, rango) => {
  const esquema = ESQUEMAS[tipo]
  if (!esquema) throw new Error('El tipo de reporte no es válido.')

  const doc = new jsPDF({ orientation: 'landscape', format: 'a4', unit: 'mm' })
  const titulo = TITULOS[tipo]
  const filas = esquema.filas(datos)
  const cuerpo = filas.length
    ? filas.map((fila, indice) => esquema.columnas.map(([, obtenerValor]) => String(obtenerValor(fila, indice) ?? '')))
    : [esquema.columnas.map((_, indice) => indice === 0 ? 'Sin registros en el período.' : '')]
  const rangoTexto = `Período: ${rango.desde} al ${rango.hasta}`

  doc.setProperties({ title: titulo, subject: rangoTexto, creator: 'PoliRent' })
  autoTable(doc, {
    head: [esquema.columnas.map(([etiqueta]) => etiqueta)],
    body: cuerpo,
    startY: 27,
    margin: { top: 27, right: 9, bottom: 12, left: 9 },
    theme: 'grid',
    styles: { fontSize: 6, cellPadding: 1.4, overflow: 'linebreak' },
    headStyles: { fillColor: [19, 53, 92], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [243, 247, 251] },
    horizontalPageBreak: true,
    horizontalPageBreakRepeat: [0],
    didDrawPage: ({ pageNumber }) => {
      const ancho = doc.internal.pageSize.getWidth()
      const alto = doc.internal.pageSize.getHeight()
      doc.setFontSize(13)
      doc.setTextColor(19, 53, 92)
      doc.text(titulo, 9, 12)
      doc.setFontSize(8)
      doc.setTextColor(90)
      doc.text(rangoTexto, 9, 19)
      doc.text(`Página ${pageNumber}`, ancho - 9, alto - 5, { align: 'right' })
    },
  })

  return doc.output('blob')
}
