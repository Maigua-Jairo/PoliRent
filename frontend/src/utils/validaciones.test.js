import { describe, expect, test } from 'vitest'
import {
  regla,
  validarCedula,
  validarConfirmacion,
  validarContrasena,
  validarContrasenaLogin,
  validarCorreoEPN,
  validarCorreoLogin,
  validarCorreoRecuperacion,
  validarFacultad,
  validarNombre,
  validarTelefono,
  codigoFacultad,
} from './validaciones.js'

describe('validaciones', () => {
  test('correo: solo acepta el dominio institucional', () => {
    expect(validarCorreoEPN('juan.perez@epn.edu.ec')).toBe('')
    expect(validarCorreoEPN('juan@gmail.com')).toBe('Usa tu correo institucional @epn.edu.ec')
    expect(validarCorreoEPN('')).toBe('El campo correo es obligatorio')
  })

  test('el login exige correo institucional y valida campos requeridos', () => {
    expect(validarCorreoLogin('admin@epn.edu.ec')).toBe('')
    expect(validarCorreoLogin('admin@ejemplo.com')).toBe('Usa tu correo institucional @epn.edu.ec')
    expect(validarCorreoLogin('')).toBe('El campo correo es obligatorio')
    expect(validarContrasenaLogin('')).toBe('El campo contraseña es obligatorio')
    expect(validarContrasenaLogin('clave heredada')).toBe('')
  })

  test('recuperación acepta correos válidos de cualquier dominio', () => {
    expect(validarCorreoRecuperacion('usuario@gmail.com')).toBe('')
    expect(validarCorreoRecuperacion('usuario@epn.edu.ec')).toBe('')
    expect(validarCorreoRecuperacion('usuario-invalido')).toBe('Ingresa un correo válido')
    expect(validarCorreoRecuperacion('')).toBe('El campo correo es obligatorio')
  })

  test('nombre: exige letras y al menos 2 caracteres', () => {
    expect(validarNombre('José María', 'El nombre')).toBe('')
    expect(validarNombre('J', 'El nombre')).toMatch(/corto/)
    expect(validarNombre('Juan2', 'El nombre')).toMatch(/letras/)
    expect(validarNombre('', 'El nombre')).toBe('El campo nombres es obligatorio')
    expect(validarNombre('a'.repeat(51), 'El apellido')).toBe('El campo apellidos debe tener máximo 50 caracteres')
    expect(validarNombre('a'.repeat(31), 'El nombre', 30)).toBe('El campo nombres debe tener un máximo de 30 caracteres')
  })

  test('cédula: verifica el dígito verificador', () => {
    expect(validarCedula('1712345675')).toBe('')
    expect(validarCedula('1712345670')).toBe('La cédula no es válida.')
    expect(validarCedula('17123')).toMatch(/10 dígitos/)
    expect(validarCedula('9912345675')).toBe('La cédula no es válida.')
  })

  test('teléfono: formato 09XXXXXXXX', () => {
    expect(validarTelefono('0991234567')).toBe('')
    expect(validarTelefono('0221234567')).toMatch(/09XXXXXXXX/)
  })

  test('facultad: valida códigos y nombres de la lista del API, incluidos alias antiguos', () => {
    const facultades = [
      { codigo: 'FIS', nombre: 'Ingeniería de Sistemas' },
      { codigo: 'FICA', nombre: 'Ingeniería Civil y Ambiental' },
    ]
    expect(validarFacultad('FIS', facultades)).toBe('')
    expect(validarFacultad('Ingeniería en Sistemas', facultades)).toBe('')
    expect(codigoFacultad('Ingeniería en Sistemas', facultades)).toBe('FIS')
    expect(validarFacultad('Medicina', facultades)).toMatch(/Selecciona una facultad valida: FIS/)
    expect(validarFacultad('', facultades)).toBe('El campo facultad es obligatorio')
  })

  test('contraseña: mayúscula, minúscula, número y 8 caracteres', () => {
    expect(validarContrasena('Clave1234')).toBe('')
    expect(validarContrasena('Cl1')).toMatch(/8 caracteres/)
    expect(validarContrasena('clave1234')).toMatch(/mayúscula/)
    expect(validarContrasena('CLAVE1234')).toMatch(/minúscula/)
    expect(validarContrasena('ClaveSegura')).toMatch(/número/)
    expect(validarContrasena('a'.repeat(73))).toBe('El campo contraseña debe tener máximo 72 caracteres')
  })

  test('confirmación: compara contra el campo original', () => {
    const validar = validarConfirmacion('password')
    expect(validar('Clave1234', { password: 'Clave1234' })).toBe('')
    expect(validar('Otra1234', { password: 'Clave1234' })).toMatch(/no coinciden/)
  })

  test('regla: adapta el validador a react-hook-form', () => {
    expect(regla(validarTelefono)('0991234567')).toBe(true)
    expect(regla(validarTelefono)('123')).toMatch(/09XXXXXXXX/)
  })
})
