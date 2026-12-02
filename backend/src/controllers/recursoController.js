import Recurso from '../models/Recurso.js'
import Prestamo, { ESTADOS_ACTIVOS } from '../models/Prestamo.js'
import { cloudinaryConfigurado, subirImagen, eliminarImagen } from '../config/cloudinary.js'
import { agregarDisponibilidad } from '../helpers/disponibilidadHelper.js'

const MSG_SIN_CLOUDINARY = 'La subida de imagenes no esta disponible: falta configurar Cloudinary'
const MSG_NOMBRE_REPETIDO = 'Ya existe un recurso con ese nombre'
// compara sin distinguir mayusculas ni tildes ("Balon de voley" = "balón de vóley"); no crea indices nuevos
const SIN_MAYUSCULAS_NI_TILDES = { locale: 'es', strength: 1 }

// otro recurso (distinto de `excluirId`) con el mismo nombre
const nombreRepetido = (nombre, excluirId = null) => Recurso
    .findOne({ nombre, ...(excluirId ? { _id: { $ne: excluirId } } : {}) })
    .collation(SIN_MAYUSCULAS_NI_TILDES)

// admite arreglo (JSON) o texto separado por comas (multipart/form-data)
const listaEtiquetas = (valor) => {
    if (valor === undefined) return undefined
    const lista = Array.isArray(valor) ? valor : String(valor).split(',')
    return lista.map(e => String(e).trim().replace(/\s+/g, ' ')).filter(Boolean)
}

//  registrar un recurso
const crearRecurso = async (req, res) => {
    const { nombre, descripcion, categoria, estado, imagen, etiquetas, precio, cantidad } = req.body
    try {
        // el nombre ya llega sin espacios sobrantes (validarRecurso)
        if (await nombreRepetido(nombre)) {
            return res.status(400).json({ msg: MSG_NOMBRE_REPETIDO })
        }
        let imagenSubida = null
        if (req.file) {
            if (!cloudinaryConfigurado()) {
                return res.status(503).json({ msg: MSG_SIN_CLOUDINARY })
            }
            imagenSubida = await subirImagen(req.file.buffer)
        }
        const recurso = await Recurso.create({
            nombre,
            descripcion: descripcion?.trim(),
            categoria,
            etiquetas: listaEtiquetas(etiquetas),
            estado,
            imagen: imagenSubida ? imagenSubida.url : imagen?.trim(),
            imagenId: imagenSubida?.publicId ?? null,
            precio: precio !== undefined ? Number(precio) : undefined,
            cantidad: cantidad !== undefined ? Number(cantidad) : undefined
        })
        res.status(201).json({ msg: 'Recurso registrado correctamente', recurso })
    } catch (error) {
        res.status(500).json({ msg: `Error al registrar el recurso - ${error}` })
    }
}

//  consultar los recursos y su estado (filtros opcionales: categoria, estado, buscar)
const listarRecursos = async (req, res) => {
    const { categoria, estado, buscar } = req.query
    try {
        const filtro = {}
        if (buscar !== undefined) {
            if (typeof buscar !== 'string' || buscar.length > 100) {
                return res.status(400).json({ msg: 'Busqueda no valida' })
            }
            const texto = buscar.trim()
            if (texto) {
                // se escapan los caracteres especiales para buscar el texto literal (sin distinguir mayusculas)
                const patron = new RegExp(texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
                filtro.$or = [{ nombre: patron }, { descripcion: patron }, { etiquetas: patron }]
            }
        }
        if (categoria !== undefined) {
            if (typeof categoria !== 'string' || !['tecnico', 'academico', 'recreativo'].includes(categoria)) {
                return res.status(400).json({ msg: 'Categoria no valida' })
            }
            filtro.categoria = categoria
        }
        if (estado !== undefined) {
            if (typeof estado !== 'string' || !['disponible', 'prestado', 'mantenimiento'].includes(estado)) {
                return res.status(400).json({ msg: 'Estado no valido' })
            }
            filtro.estado = estado
        }
        const recursos = await Recurso.find(filtro).sort({ createdAt: -1 })
        // cantidad y unidades libres ahora: una sola agregacion para todo el listado
        res.status(200).json({ total: recursos.length, recursos: await agregarDisponibilidad(recursos) })
    } catch (error) {
        res.status(500).json({ msg: `Error al listar los recursos - ${error}` })
    }
}

// consultar un recurso
const detalleRecurso = async (req, res) => {
    try {
        const recurso = await Recurso.findById(req.params.id)
        if (!recurso) {
            return res.status(404).json({ msg: 'Recurso no encontrado' })
        }
        const [conCantidad] = await agregarDisponibilidad([recurso])
        res.status(200).json(conCantidad)
    } catch (error) {
        res.status(500).json({ msg: `Error al consultar el recurso - ${error}` })
    }
}

// actualizar un recurso
const actualizarRecurso = async (req, res) => {
    const { nombre, descripcion, categoria, estado, imagen, etiquetas, precio, cantidad } = req.body
    try {
        const recurso = await Recurso.findById(req.params.id)
        if (!recurso) {
            return res.status(404).json({ msg: 'Recurso no encontrado' })
        }
        // mismo criterio que al crear; se excluye al propio recurso para poder guardarlo con su mismo nombre
        if (nombre !== undefined && await nombreRepetido(nombre, recurso._id)) {
            return res.status(400).json({ msg: MSG_NOMBRE_REPETIDO })
        }
        if (nombre !== undefined) recurso.nombre = nombre
        if (categoria !== undefined) recurso.categoria = categoria
        if (descripcion !== undefined) recurso.descripcion = descripcion.trim()
        if (estado !== undefined) recurso.estado = estado
        if (etiquetas !== undefined) recurso.etiquetas = listaEtiquetas(etiquetas)
        if (precio !== undefined) recurso.precio = Number(precio)
        if (cantidad !== undefined) recurso.cantidad = Number(cantidad)
        // una imagen subida reemplaza a la anterior; una URL en texto solo se usa si no hay archivo
        let imagenAnteriorId = null
        if (req.file) {
            if (!cloudinaryConfigurado()) {
                return res.status(503).json({ msg: MSG_SIN_CLOUDINARY })
            }
            const imagenSubida = await subirImagen(req.file.buffer)
            imagenAnteriorId = recurso.imagenId
            recurso.imagen = imagenSubida.url
            recurso.imagenId = imagenSubida.publicId
        } else if (imagen !== undefined) {
            imagenAnteriorId = recurso.imagenId
            recurso.imagen = imagen.trim()
            recurso.imagenId = null
        }
        await recurso.save()
        await eliminarImagen(imagenAnteriorId)
        res.status(200).json({ msg: 'Recurso actualizado correctamente', recurso })
    } catch (error) {
        res.status(500).json({ msg: `Error al actualizar el recurso - ${error}` })
    }
}

// eliminar un recurso: solo si esta disponible y sin solicitudes activas (pendiente, aprobado o entregado)
const eliminarRecurso = async (req, res) => {
    try {
        const recurso = await Recurso.findById(req.params.id)
        if (!recurso) {
            return res.status(404).json({ msg: 'Recurso no encontrado' })
        }
        if (recurso.estado !== 'disponible') {
            return res.status(400).json({ msg: 'Solo se puede eliminar un recurso disponible' })
        }
        if (await Prestamo.exists({ recurso: recurso._id, estado: { $in: ESTADOS_ACTIVOS } })) {
            return res.status(400).json({ msg: 'No se puede eliminar un recurso con solicitudes activas (pendientes, aprobadas o entregadas)' })
        }
        await recurso.deleteOne()
        await eliminarImagen(recurso.imagenId)
        res.status(200).json({ msg: 'Recurso eliminado correctamente' })
    } catch (error) {
        res.status(500).json({ msg: `Error al eliminar el recurso - ${error}` })
    }
}

export { crearRecurso, listarRecursos, detalleRecurso, actualizarRecurso, eliminarRecurso }