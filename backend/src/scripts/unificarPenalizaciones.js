import '../config/environment.js'
import mongoose from 'mongoose'
import Penalizacion from '../models/Penalizacion.js'
import {construirPenalizacionCompuesta} from '../helpers/penalizacionCompuestaHelper.js'

const ejecutar = process.argv.includes('--execute')

const iniciar = async () => {
    if(!process.env.MONGODB_URI){
        throw new Error('Falta MONGODB_URI; configura el entorno antes de ejecutar la migracion')
    }

    await mongoose.connect(process.env.MONGODB_URI)
    try{
        const antiguas = await Penalizacion.find({
            prestamo: {$ne: null},
            componentes: {$exists: false}
        }).sort({createdAt: 1}).lean()
        const porPrestamo = new Map()
        for(const penalizacion of antiguas){
            const id = String(penalizacion.prestamo)
            porPrestamo.set(id, [...(porPrestamo.get(id) ?? []), penalizacion])
        }
        const grupos = [...porPrestamo.values()].filter(grupo => grupo.length > 1)
        console.log(`Grupos que se pueden unificar: ${grupos.length}`)
        console.log(`Documentos involucrados: ${grupos.reduce((total, grupo) => total + grupo.length, 0)}`)
        if(!ejecutar){
            console.log('Simulacion completada; usa --execute para aplicar los cambios.')
            return
        }

        for(const grupo of grupos){
            const compuesto = construirPenalizacionCompuesta(grupo)
            const ids = grupo.slice(1).map(penalizacion => penalizacion._id)
            const sesion = await mongoose.startSession()
            try{
                await sesion.withTransaction(async () => {
                    const reemplazo = await Penalizacion.replaceOne(
                        {_id: compuesto._id},
                        compuesto,
                        {session: sesion, runValidators: true, timestamps: false}
                    )
                    if(reemplazo.matchedCount !== 1){
                        throw new Error(`No se encontro el registro principal ${compuesto._id}`)
                    }
                    await Penalizacion.deleteMany({_id: {$in: ids}}, {session: sesion})
                })
            }finally{
                await sesion.endSession()
            }
        }
        console.log('Migracion completada.')
    }finally{
        await mongoose.disconnect()
    }
}

iniciar().catch(async error => {
    console.error(`Error al unificar penalizaciones: ${error.message}`)
    await mongoose.disconnect()
    process.exitCode = 1
})
