const ETIQUETAS_TIPO = {
  atraso: 'Atraso',
  danio: 'Daño',
  perdida: 'Pérdida',
}

export const tieneEstadoPenalizacion = (penalizacion, estados) => {
  const componentes = penalizacion?.componentes?.length ? penalizacion.componentes : [penalizacion]
  return estados.includes(penalizacion?.estado)
    || componentes.some((componente) => estados.includes(componente?.estado))
}

export const etiquetaTipoPenalizacion = (penalizacion) => {
  if (!penalizacion?.componentes?.length) {
    return ETIQUETAS_TIPO[penalizacion?.tipo] ?? penalizacion?.tipo ?? '—'
  }
  return [...new Set(penalizacion.componentes.map((componente) => (
    ETIQUETAS_TIPO[componente.tipo] ?? componente.tipo
  )))].join(' + ')
}
