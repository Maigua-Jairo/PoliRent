import {jest} from '@jest/globals'
import {v2 as cloudinary} from 'cloudinary'

// utilidades para simular consultas de Mongoose sin base de datos

// consulta encadenable (populate, select, sort, lean, limit...) que se resuelve con `valor`
const consulta = (valor) => {
    const promesa = () => Promise.resolve(typeof valor === 'function' ? valor() : valor)
    const cadena = {
        then: (ok, error) => promesa().then(ok, error),
        catch: (error) => promesa().catch(error)
    }
    for(const metodo of ['populate', 'select', 'sort', 'lean', 'limit', 'skip', 'exec', 'collation']){
        cadena[metodo] = () => cadena
    }
    return cadena
}

// documento simulado con save() y los campos indicados
const documento = (campos) => {
    const doc = {...campos}
    doc.save = async () => doc
    return doc
}

// entregar/devolver exigen responsable, observaciones y foto de evidencia (multipart).
// Envuelve una peticion supertest ya autenticada; `campos` agrega condicion u otros textos
const conEvidencia = (req, campos = {}) => {
    const textos = {responsable: 'Luis Paz', observaciones: 'Registro del movimiento', ...campos}
    let r = req
    for(const [campo, valor] of Object.entries(textos)) r = r.field(campo, String(valor))
    return r.attach('evidencia', Buffer.from('imagen'), {filename: 'evidencia.png', contentType: 'image/png'})
}

// cloudinary simulado para la foto de evidencia (sin red); se restaura con jest.restoreAllMocks()
const simularCloudinary = () => {
    process.env.CLOUDINARY_CLOUD_NAME ??= 'nube'
    process.env.CLOUDINARY_API_KEY ??= 'clave'
    process.env.CLOUDINARY_API_SECRET ??= 'secreto'
    return jest.spyOn(cloudinary.uploader, 'upload_stream').mockImplementation((opciones, cb) => ({
        end: () => cb(null, {secure_url: 'https://res.cloudinary.com/evidencia.png', public_id: 'polirent/evidencias/evidencia'})
    }))
}

// descuento atomico de unidades perdidas (Recurso.findOneAndUpdate con $inc/$set) sobre el recurso simulado.
// No modifica el documento: el controlador copia los valores devueltos. Tambien simula Recurso.updateOne
const simularPerdidas = (Recurso, obtenerRecurso) => {
    jest.spyOn(Recurso, 'updateOne').mockResolvedValue({acknowledged: true, modifiedCount: 1})
    return jest.spyOn(Recurso, 'findOneAndUpdate').mockImplementation(async (filtro, cambio) => {
        const r = obtenerRecurso()
        if(!r) return null
        const actual = Number.isInteger(r.cantidad) ? r.cantidad : 1
        if(filtro.cantidad?.$gte !== undefined && actual < filtro.cantidad.$gte) return null
        const nuevo = {...r, cantidad: actual, cantidadPerdida: Number(r.cantidadPerdida) || 0, ...(cambio.$set ?? {})}
        for(const [campo, valor] of Object.entries(cambio.$inc ?? {})) nuevo[campo] = (Number(nuevo[campo]) || 0) + valor
        return nuevo
    })
}

export {consulta, documento, conEvidencia, simularCloudinary, simularPerdidas}
