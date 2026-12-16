import './config/environment.js'
import app from './server.js'
import conectarBaseDatos from './config/database.js'
import {configurarCloudinary, cloudinaryConfigurado} from './config/cloudinary.js'
import {iniciarRecordatorios} from './helpers/recordatorioHelper.js'
import {proveedorCorreo} from './config/mailer.js'
import {verificarCorreoActivo} from './helpers/politicasHelper.js'

const PORT = process.env.PORT || 4000

const iniciar = async () => {
    await conectarBaseDatos()
    configurarCloudinary()
    if(!cloudinaryConfigurado()){
        console.log('Cloudinary sin configurar: la subida de imagenes estara deshabilitada')
    }
    // sin proveedor de correo no se envian avisos ni enlaces y las cuentas nuevas se crean ya verificadas
    if(!proveedorCorreo()){
        console.log('Correo sin configurar (BREVO_API_KEY o SMTP_*): no se envian correos y las cuentas nuevas se crean ya verificadas')
    }else if(verificarCorreoActivo() && process.env.NODE_ENV === 'production' && !process.env.BACKEND_PUBLIC_URL){
        console.log('BACKEND_PUBLIC_URL sin configurar: no se puede armar el enlace de verificacion y las cuentas nuevas se crean ya verificadas')
    }
    app.listen(PORT, ()=>{
        console.log(`Servidor Poli Rent corriendo en el puerto ${PORT}`)
        // recordatorios automaticos de devolucion (no en NODE_ENV=test)
        iniciarRecordatorios()
    })
}

iniciar()
