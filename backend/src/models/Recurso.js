import { Schema, model } from "mongoose"

const CATEGORIAS = ['tecnico', 'academico', 'recreativo']
const ESTADOS = ['disponible', 'prestado', 'mantenimiento']

const RecursoSchema = new Schema({
    nombre:{
        type: String,
        required: true,
        trim: true
    },
    descripcion:{
        type: String,
        trim: true,
        default: ''
    },
    categoria:{
        type: String,
        required: true,
        enum: CATEGORIAS
    },
        // palabras clave que la IA usa para recomendar el recurso (ej. robotica, arduino, sensores)
    etiquetas:{
        type: [String],
        default: []
    },
    estado:{
        type: String,
        enum: ESTADOS,
        default: 'disponible'
    },
    imagen:{
        type: String,
        trim: true,
        default: ''
    },
    // identificador de la imagen en cloudinary, necesario para reemplazarla o eliminarla
    imagenId:{
        type: String,
        default: null
    },
    // precio de reposicion POR UNIDAD en dolares: base para calcular las penalizaciones por atraso, dano o perdida
    precio:{
        type: Number,
        min: 0,
        default: 0
    },
    // unidades del recurso en el inventario (los recursos antiguos sin el campo valen 1).
    // Las unidades libres se calculan con los prestamos activos (helpers/disponibilidadHelper.js), no se guardan
    // 0 solo cuando se perdieron todas las unidades (el recurso queda en mantenimiento hasta reponerlo)
    cantidad:{
        type: Number,
        min: 0,
        default: 1
    },
    // unidades perdidas acumuladas (se descuentan de cantidad al registrar una perdida; los recursos antiguos cuentan 0)
    cantidadPerdida:{
        type: Number,
        min: 0,
        default: 0
    }
},{
    timestamps: true,
    // el identificador de cloudinary es interno: no se envia al cliente
    toJSON: {transform: (doc, ret) => {
        delete ret.imagenId
        return ret
    }}
})

export {CATEGORIAS, ESTADOS}
export default model('Recurso', RecursoSchema)