const redondear = (monto) => Math.round((Number(monto) || 0) * 100) / 100
const comoFecha = (valor) => valor ? new Date(valor) : null
const componentesDe = (penalizacion) =>
    Array.isArray(penalizacion?.componentes) && penalizacion.componentes.length
        ? penalizacion.componentes
        : penalizacion ? [penalizacion] : []

const montoEnEstados = (penalizacion, estados) => redondear(
    componentesDe(penalizacion)
        .filter(componente => estados.includes(componente.estado))
        .reduce((total, componente) => total + (Number(componente.monto) || 0), 0)
)

const coincideEstado = (penalizacion, estado) =>
    penalizacion?.estado === estado || componentesDe(penalizacion).some(componente => componente.estado === estado)

const estadoGeneral = (componentes) => {
    const estados = new Set(componentes.map(componente => componente.estado))
    return estados.size === 1 ? componentes[0].estado : 'parcial'
}

const ultimaFecha = (componentes, campo) => componentes
    .map(componente => comoFecha(componente[campo]))
    .filter(Boolean)
    .sort((a, b) => b - a)[0]

const actualizarResumenCompuesto = (penalizacion) => {
    const componentes = componentesDe(penalizacion)
    if (componentes.length < 2) return penalizacion

    penalizacion.tipo = 'compuesta'
    penalizacion.monto = redondear(componentes.reduce((total, componente) => total + (Number(componente.monto) || 0), 0))
    penalizacion.estado = estadoGeneral(componentes)
    penalizacion.descripcion = componentes.map(componente => componente.descripcion).filter(Boolean).join('; ')
    const atraso = componentes.find(componente => componente.tipo === 'atraso')
    penalizacion.dias = atraso?.dias
    penalizacion.horas = atraso?.horas
    penalizacion.fechaPago = componentes.every(componente => componente.estado === 'pagada')
        ? ultimaFecha(componentes, 'fechaPago')
        : undefined
    penalizacion.motivoAnulacion = componentes.find(componente => componente.motivoAnulacion)?.motivoAnulacion
    penalizacion.motivoRechazoComprobante = [...componentes]
        .reverse()
        .find(componente => componente.motivoRechazoComprobante)?.motivoRechazoComprobante
    penalizacion.revisadaPor = componentes.find(componente => componente.revisadaPor)?.revisadaPor
    penalizacion.fechaRevision = ultimaFecha(componentes, 'fechaRevision')
    penalizacion.comprobante = [...componentes]
        .reverse()
        .find(componente => componente.comprobante?.url)?.comprobante
    return penalizacion
}

const componenteDesdeLegado = (penalizacion) => ({
    idOriginal: String(penalizacion._id),
    tipo: penalizacion.tipo,
    monto: penalizacion.monto,
    dias: penalizacion.dias,
    horas: penalizacion.horas,
    descripcion: penalizacion.descripcion ?? '',
    estado: penalizacion.estado ?? 'pendiente',
    fechaPago: penalizacion.fechaPago,
    motivoAnulacion: penalizacion.motivoAnulacion,
    registradaPor: penalizacion.registradaPor,
    comprobante: penalizacion.comprobante,
    motivoRechazoComprobante: penalizacion.motivoRechazoComprobante,
    revisadaPor: penalizacion.revisadaPor,
    fechaRevision: penalizacion.fechaRevision,
    createdAt: penalizacion.createdAt
})

const construirPenalizacionCompuesta = (penalizaciones) => {
    if (!Array.isArray(penalizaciones) || penalizaciones.length < 2) {
        throw new Error('Se requieren al menos dos penalizaciones para crear una penalizacion compuesta')
    }

    const ordenadas = [...penalizaciones].sort((a, b) => new Date(a.createdAt ?? 0) - new Date(b.createdAt ?? 0))
    const primera = ordenadas[0]
    const compuesta = {
        _id: primera._id,
        usuario: primera.usuario,
        prestamo: primera.prestamo,
        recurso: primera.recurso,
        registradaPor: primera.registradaPor,
        createdAt: primera.createdAt,
        updatedAt: ultimaFecha(ordenadas, 'updatedAt') ?? primera.updatedAt,
        __v: Math.max(...ordenadas.map(penalizacion => Number(penalizacion.__v) || 0)) + 1,
        componentes: ordenadas.map(componenteDesdeLegado)
    }
    return actualizarResumenCompuesto(compuesta)
}

export {
    componentesDe,
    montoEnEstados,
    coincideEstado,
    estadoGeneral,
    actualizarResumenCompuesto,
    construirPenalizacionCompuesta
}
