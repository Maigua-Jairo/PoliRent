import crypto from 'crypto'
import Usuario from '../models/Usuario.js'
import {crearTokenJWT} from '../helpers/jwtHelper.js'
import {correoConfigurado, enviarCorreoRecuperacion, enviarCorreoVerificacion} from '../config/mailer.js'
import {plantillaPagina} from '../helpers/plantillasCorreo.js'
import {FACULTADES_EPN} from '../config/facultades.js'
import {verificarCorreoActivo, horasVerificacion, esperaReenvioSeg} from '../helpers/politicasHelper.js'

// url publica del backend para el enlace de verificacion. En produccion debe venir de BACKEND_PUBLIC_URL
// (nunca del encabezado Host de la peticion); fuera de produccion se usa el puerto local
const urlBackend = () => {
    const configurada = process.env.BACKEND_PUBLIC_URL?.trim().replace(/\/$/, '')
    if(configurada) return configurada
    return process.env.NODE_ENV === 'production' ? null : `http://localhost:${process.env.PORT || 4000}`
}

// se exige verificar el correo solo si esta activo y hay como enviarlo (sin proveedor nadie queda fuera)
const verificacionDisponible = () => verificarCorreoActivo() && correoConfigurado() && Boolean(urlBackend())

// envia el enlace; un fallo solo se registra (la cuenta queda sin verificar y se puede pedir otro enlace)
const enviarEnlaceVerificacion = async (usuario, token) => {
    const enlace = `${urlBackend()}/api/auth/verificar-correo?token=${token}`
    try{
        await enviarCorreoVerificacion(usuario, enlace, horasVerificacion())
        return true
    }catch(error){
        console.error(`No se pudo enviar el correo de verificacion: ${error.message}`)
        return false
    }
}

const datosUsuario = (u) => ({
    id: u._id,
    nombres: u.nombres,
    apellidos: u.apellidos,
    cedula: u.cedula,
    correo: u.correo,
    telefono: u.telefono,
    // estudiante y administrador tienen facultad (null si un administrador antiguo aun no la eligio)
    facultad: u.facultad ?? null,
    rol: u.rol,
    // false solo en cuentas nuevas que aun no confirmaron el correo (las anteriores no tienen el campo)
    emailVerificado: u.emailVerificado !== false
})

// registrarse (siempre como estudiante; el rol administrador se asigna en la base de datos)
const registro = async (req, res) => {
    const {nombres, apellidos, cedula, telefono, facultad, password} = req.body
    const correo = req.body.correo.trim().toLowerCase()
    try{
        if(await Usuario.exists({correo})){
            return res.status(400).json({msg: 'El correo ya esta registrado'})
        }
        if(await Usuario.exists({cedula})){
            return res.status(400).json({msg: 'La cedula ya esta registrada'})
        }
        const nuevoUsuario = new Usuario({
            nombres: nombres.trim(),
            apellidos: apellidos.trim(),
            cedula,
            correo,
            telefono,
            facultad
        })
        nuevoUsuario.password = await nuevoUsuario.encryptPassword(password)
        // con proveedor de correo la cuenta nace sin verificar y se envia el enlace; sin proveedor queda verificada
        const verificar = verificacionDisponible()
        let token = null
        if(verificar){
            const nuevo = Usuario.nuevoTokenVerificacion(horasVerificacion())
            token = nuevo.token
            Object.assign(nuevoUsuario, nuevo.campos, {emailVerificado: false})
        }else{
            nuevoUsuario.emailVerificado = true
        }
        await nuevoUsuario.save()
        if(verificar) await enviarEnlaceVerificacion(nuevoUsuario, token)
        // tras registrarse el usuario inicia sesion desde la pantalla de login (el token nunca va en la respuesta)
        res.status(201).json({
            msg: verificar ? 'Cuenta creada. Revisa tu correo institucional para verificarla' : 'Usuario registrado correctamente, ya puedes iniciar sesion',
            usuario: datosUsuario(nuevoUsuario)
        })
    }catch(error){
        // dos registros simultaneos con el mismo correo o cedula chocan con el indice unico
        if(error.code === 11000){
            return res.status(400).json({msg: 'El correo o la cedula ya estan registrados'})
        }
        res.status(500).json({msg: `Error al registrar usuario - ${error}`})
    }
}

//  iniciar sesion
const login = async (req, res) => {
    const {password} = req.body
    const correo = req.body.correo.trim().toLowerCase()
    try{
        // mensajes distintos por pedido del revisor (permiten saber que correos estan registrados).
        // Se mantiene el 401 de siempre: en el login no hay sesion que el frontend pueda cerrar
        const usuarioBDD = await Usuario.findOne({correo})
        if(!usuarioBDD){
            return res.status(401).json({msg: 'Correo no registrado'})
        }
        if(!(await usuarioBDD.matchPassword(password))){
            return res.status(401).json({msg: 'Contraseña incorrecta'})
        }
        // cuenta nueva sin verificar: 403 (no 401) para que el frontend ofrezca reenviar el enlace
        if(usuarioBDD.emailVerificado === false){
            return res.status(403).json({msg: 'Verifica tu correo: te enviamos un enlace de verificacion'})
        }
        const token = crearTokenJWT(usuarioBDD._id, usuarioBDD.rol, usuarioBDD.versionSesion)
        res.status(200).json({
            msg: 'Inicio de sesion exitoso',
            token,
            usuario: datosUsuario(usuarioBDD)
        })
    }catch(error){
        res.status(500).json({msg: `Error al iniciar sesion - ${error}`})
    }
}

// cerrar sesion (los tokens emitidos hasta ahora dejan de ser validos)
const logout = async (req, res) => {
    try{
        await Usuario.findByIdAndUpdate(req.usuarioHeader._id, {$inc: {versionSesion: 1}})
        res.status(200).json({msg: 'Sesion cerrada correctamente'})
    }catch(error){
        res.status(500).json({msg: `Error al cerrar sesion - ${error}`})
    }
}

// ver perfil
const perfil = async (req, res) => {
    const u = req.usuarioHeader
    res.status(200).json({usuario: {...datosUsuario(u), createdAt: u.createdAt, updatedAt: u.updatedAt}})
}

// modificar perfil (datos personales y/o contraseña; la cedula y el correo no cambian)
const actualizarPerfil = async (req, res) => {
    const {nombres, apellidos, telefono, facultad, password, passwordActual} = req.body
    try{
        const usuarioBDD = await Usuario.findById(req.usuarioHeader._id)
        if(nombres !== undefined) usuarioBDD.nombres = nombres.trim()
        if(apellidos !== undefined) usuarioBDD.apellidos = apellidos.trim()
        if(telefono !== undefined) usuarioBDD.telefono = telefono
        if(facultad !== undefined) usuarioBDD.facultad = facultad
        if(password !== undefined){
            if(!(await usuarioBDD.matchPassword(passwordActual))){
                // 400 y no 401: la sesion sigue siendo valida, solo el dato enviado es incorrecto
                return res.status(400).json({msg: 'La contraseña actual es incorrecta'})
            }
            usuarioBDD.password = await usuarioBDD.encryptPassword(password)
            // al cambiar la clave se cierran las demas sesiones y se entrega un token nuevo
            usuarioBDD.versionSesion += 1
        }
        await usuarioBDD.save()
        const token = password !== undefined ? crearTokenJWT(usuarioBDD._id, usuarioBDD.rol, usuarioBDD.versionSesion) : null
        res.status(200).json({
            msg: 'Perfil actualizado correctamente',
            ...(token && {token}),
            usuario: datosUsuario(usuarioBDD)
        })
    }catch(error){
        res.status(500).json({msg: `Error al actualizar el perfil - ${error}`})
    }
}

// recuperar clave (paso 1: solicitar)
const recuperarClave = async (req, res) => {
    const correo = req.body.correo.trim().toLowerCase()
    const mensaje = 'Si el correo esta registrado, te enviamos un enlace de recuperacion valido por 15 minutos'
    const enDesarrollo = process.env.NODE_ENV === 'development'
    // se valida antes de buscar al usuario para no revelar que correos estan registrados
    if(!correoConfigurado() && !enDesarrollo){
        return res.status(503).json({msg: 'El servicio de correo no esta disponible, intenta mas tarde'})
    }
    try{
        const usuarioBDD = await Usuario.findOne({correo})
        if(!usuarioBDD){
            return res.status(200).json({msg: mensaje})
        }
        const token = usuarioBDD.crearTokenRecuperacion()
        await usuarioBDD.save()
        if(correoConfigurado()){
            try{
                await enviarCorreoRecuperacion(usuarioBDD, token)
            }catch(error){
                console.error(`Error al enviar el correo de recuperacion: ${error.message}`)
                return res.status(502).json({msg: 'No se pudo enviar el correo de recuperacion, intenta mas tarde'})
            }
        }
        // en desarrollo tambien se devuelve el token para probar el flujo sin revisar el correo
        res.status(200).json({msg: mensaje, ...(enDesarrollo && {token})})
    }catch(error){
        res.status(500).json({msg: `Error al solicitar la recuperacion de la contraseña - ${error}`})
    }
}

// recuperar clave (paso 2: establecer la nueva clave)
const restablecerClave = async (req, res) => {
    const {token} = req.params
    const {password} = req.body
    try{
        const hash = crypto.createHash('sha256').update(token).digest('hex')
        const usuarioBDD = await Usuario.findOne({
            tokenRecuperacion: hash,
            tokenRecuperacionExpira: {$gt: new Date()}
        })
        if(!usuarioBDD){
            return res.status(400).json({msg: 'Token de recuperacion invalido o expirado'})
        }
        usuarioBDD.password = await usuarioBDD.encryptPassword(password)
        usuarioBDD.tokenRecuperacion = null
        usuarioBDD.tokenRecuperacionExpira = null
        usuarioBDD.versionSesion += 1
        await usuarioBDD.save()
        res.status(200).json({msg: 'Contraseña restablecida correctamente'})
    }catch(error){
        res.status(500).json({msg: `Error al restablecer la contraseña - ${error}`})
    }
}

// pagina del enlace de verificacion (helpers/plantillasCorreo.js: sin scripts ni recursos externos).
// Boton "Ir a iniciar sesion" solo si FRONTEND_URL esta definida
const responderPagina = (res, estado, {titulo, texto, exito}) => {
    const frontend = process.env.FRONTEND_URL?.split(',')[0].trim().replace(/\/$/, '')
    const boton = frontend ? {texto: 'Ir a iniciar sesion', url: `${frontend}/login`} : undefined
    return res.status(estado)
        .set('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'")
        .set('Cache-Control', 'no-store')
        .type('html')
        .send(plantillaPagina({titulo, texto, exito, boton}))
}

const PAGINA_EXITO = {titulo: 'Cuenta verificada', texto: 'Tu correo quedo confirmado. Ya puedes iniciar sesion en PoliRent.', exito: true}
const PAGINA_INVALIDA = {titulo: 'No pudimos verificar tu cuenta',
    texto: 'El enlace no es valido o ya expiro. Pide uno nuevo desde la pantalla de inicio de sesion.', exito: false}
const PAGINA_ERROR = {titulo: 'No pudimos verificar tu cuenta', texto: 'Ocurrio un error al verificar la cuenta. Intenta de nuevo mas tarde.', exito: false}

// enlace del correo de verificacion (publico): uso unico y con caducidad
const verificarCorreo = async (req, res) => {
    const {token} = req.query
    const invalido = () => responderPagina(res, 400, PAGINA_INVALIDA)
    // solo una cadena hexadecimal de 64 caracteres (nada de objetos, arreglos ni operadores)
    if(typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return invalido()
    try{
        const hash = crypto.createHash('sha256').update(token).digest('hex')
        // una sola operacion: busca el token vigente, marca la cuenta y lo borra (no se puede usar dos veces)
        const usuario = await Usuario.findOneAndUpdate(
            {tokenVerificacionHash: hash, verificacionExpira: {$gt: new Date()}},
            {$set: {emailVerificado: true}, $unset: {tokenVerificacionHash: 1, verificacionExpira: 1}},
            {new: true}
        )
        if(!usuario) return invalido()
        responderPagina(res, 200, PAGINA_EXITO)
    }catch(error){
        console.error(`Error al verificar el correo: ${error.message}`)
        responderPagina(res, 500, PAGINA_ERROR)
    }
}

// pide un nuevo enlace de verificacion (publico). Siempre responde lo mismo: no revela si el correo existe
const reenviarVerificacion = async (req, res) => {
    const correo = req.body.correo.trim().toLowerCase()
    const mensaje = 'Si el correo esta registrado y sin verificar, enviaremos un nuevo enlace'
    try{
        if(verificacionDisponible()){
            const nuevo = Usuario.nuevoTokenVerificacion(horasVerificacion())
            const limite = new Date(Date.now() - esperaReenvioSeg() * 1000)
            // condicion atomica: sin verificar y con la espera minima cumplida; el token nuevo invalida el anterior
            const usuario = await Usuario.findOneAndUpdate(
                {correo, emailVerificado: false, $or: [{verificacionEnviadaEn: {$lte: limite}}, {verificacionEnviadaEn: null}]},
                {$set: nuevo.campos},
                {new: true}
            )
            if(usuario) await enviarEnlaceVerificacion(usuario, nuevo.token)
        }
        res.status(200).json({msg: mensaje})
    }catch(error){
        res.status(500).json({msg: `Error al reenviar la verificacion - ${error}`})
    }
}

// lista oficial de facultades para el combo del registro y del perfil (publico)
const listarFacultades = (req, res) => {
    res.status(200).json({facultades: FACULTADES_EPN.map(({codigo, nombre}) => ({codigo, nombre}))})
}

export {listarFacultades, registro, login, logout, perfil, actualizarPerfil, recuperarClave, restablecerClave, verificarCorreo, reenviarVerificacion,
    verificacionDisponible, urlBackend}
