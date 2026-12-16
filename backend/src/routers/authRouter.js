import {Router} from 'express'
import {listarFacultades, registro, login, logout, perfil, actualizarPerfil, recuperarClave, restablecerClave, verificarCorreo, reenviarVerificacion} from '../controllers/authController.js'
import {verificarTokenJWT} from '../middlewares/authMiddleware.js'
import {validarRegistro, validarLogin, validarActualizarPerfil, validarRecuperarClave, validarRestablecerClave} from '../middlewares/validationMiddleware.js'
const router = Router()

// lista de facultades para el combo (publico, solo lectura)
router.get('/facultades', listarFacultades)
router.post('/registro', validarRegistro, registro)
router.post('/login', validarLogin, login)
router.post('/logout', verificarTokenJWT, logout)
router.get('/perfil', verificarTokenJWT, perfil)
router.put('/perfil', verificarTokenJWT, validarActualizarPerfil, actualizarPerfil)
router.post('/recuperar-clave', validarRecuperarClave, recuperarClave)
router.post('/recuperar-clave/:token', validarRestablecerClave, restablecerClave)
// verificacion del correo: el enlace del correo apunta aqui (pagina HTML) y el reenvio no revela si el correo existe
router.get('/auth/verificar-correo', verificarCorreo)
router.post('/auth/reenviar-verificacion', validarRecuperarClave, reenviarVerificacion)

export default router
