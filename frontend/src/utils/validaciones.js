export const DOMINIO_INSTITUCIONAL = '@epn.edu.ec'

const CORREO_EPN = /^[a-zA-Z0-9._%+-]+@epn\.edu\.ec$/i
const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+(\s[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+)*$/
const FACULTADES_ANTERIORES = {
  'ingenieria en sistemas': 'FIS',
  'ingenieria civil': 'FICA',
  'ingenieria ambiental': 'FICA',
  'ingenieria quimica': 'FIQA',
}
const clave = (valor) =>
  String(valor).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, ' ').toLowerCase()

/* Cada validador devuelve '' si el valor es válido o el mensaje de error */

export const validarCorreoEPN = (correo = '') => {
  const valor = correo.trim()
  if (!valor) return 'El campo correo es obligatorio'
  if (valor.length > 100) return 'El campo correo debe tener máximo 100 caracteres'
  if (!CORREO_EPN.test(valor)) return 'Usa tu correo institucional @epn.edu.ec'
  return ''
}

export const validarCorreoLogin = (correo = '') => {
  const valor = correo.trim()
  if (!valor) return 'El campo correo es obligatorio'
  if (valor.length > 100) return 'El campo correo debe tener máximo 100 caracteres'
  if (!CORREO_EPN.test(valor)) return 'Usa tu correo institucional @epn.edu.ec'
  return ''
}

export const validarCorreoRecuperacion = (correo = '') => {
  const valor = correo.trim()
  if (!valor) return 'El campo correo es obligatorio'
  if (valor.length > 100) return 'El campo correo debe tener máximo 100 caracteres'
  if (!CORREO_VALIDO.test(valor)) return 'Ingresa un correo válido'
  return ''
}

export const validarContrasenaLogin = (contrasena = '') => {
  if (!contrasena.trim()) return 'El campo contraseña es obligatorio'
  if (contrasena.trim().length > 72) return 'El campo contraseña debe tener máximo 72 caracteres'
  return ''
}

export const validarNombre = (valor = '', campo, maximo = 50) => {
  const texto = valor.trim()
  const nombreCampo = campo === 'El nombre' ? 'nombres' : 'apellidos'
  if (!texto) return `El campo ${nombreCampo} es obligatorio`
  if (texto.length > maximo) {
    return maximo === 50
      ? `El campo ${nombreCampo} debe tener máximo 50 caracteres`
      : `El campo ${nombreCampo} debe tener un máximo de ${maximo} caracteres`
  }
  if (texto.length < 2) return `${campo} es demasiado corto.`
  if (!SOLO_LETRAS.test(texto)) return `${campo} solo puede contener letras.`
  return ''
}

/* Cédula ecuatoriana: 10 dígitos, provincia 01-24 (o 30), tercer dígito < 6 y dígito verificador (módulo 10) */
export const validarCedula = (cedula = '') => {
  if (!cedula.trim()) return 'El campo cedula es obligatorio'
  if (!/^\d{10}$/.test(cedula)) return 'La cédula debe tener 10 dígitos.'

  const provincia = Number(cedula.slice(0, 2))
  if (!((provincia >= 1 && provincia <= 24) || provincia === 30)) return 'La cédula no es válida.'
  if (Number(cedula[2]) >= 6) return 'La cédula no es válida.'

  const suma = cedula
    .slice(0, 9)
    .split('')
    .reduce((acc, d, i) => {
      let n = Number(d) * (i % 2 === 0 ? 2 : 1)
      if (n > 9) n -= 9
      return acc + n
    }, 0)
  const verificador = (10 - (suma % 10)) % 10
  if (verificador !== Number(cedula[9])) return 'La cédula no es válida.'
  return ''
}

export const validarTelefono = (telefono = '') => {
  if (!telefono.trim()) return 'El campo telefono es obligatorio'
  if (!/^09\d{8}$/.test(telefono)) return 'Ingresa un celular válido de 10 dígitos (09XXXXXXXX).'
  return ''
}

export const codigoFacultad = (facultad = '', facultades = []) => {
  if (typeof facultad !== 'string' || !facultad.trim()) return ''
  const valor = clave(facultad)
  const coincidencia = facultades.find((f) => clave(f.codigo) === valor || clave(f.nombre) === valor)
  if (coincidencia) return coincidencia.codigo
  const codigoAnterior = FACULTADES_ANTERIORES[valor]
  return facultades.find((f) => f.codigo === codigoAnterior)?.codigo ?? codigoAnterior ?? facultad
}

export const validarFacultad = (facultad = '', facultades = []) => {
  if (typeof facultad !== 'string' || !facultad.trim()) return 'El campo facultad es obligatorio'
  const codigo = codigoFacultad(facultad, facultades)
  if (facultades.some((f) => f.codigo === codigo)) return ''
  if (facultades.length) {
    return `Selecciona una facultad valida: ${facultades.map((f) => `${f.codigo} (${f.nombre})`).join(', ')}`
  }
  return 'Selecciona una facultad valida.'
}

export const validarContrasena = (contrasena = '') => {
  if (!contrasena.trim()) return 'El campo contraseña es obligatorio'
  if (contrasena.length > 72) return 'El campo contraseña debe tener máximo 72 caracteres'
  if (contrasena.length < 8) return 'Debe tener al menos 8 caracteres.'
  if (!/[A-Z]/.test(contrasena)) return 'Debe incluir al menos una letra mayúscula.'
  if (!/[a-z]/.test(contrasena)) return 'Debe incluir al menos una letra minúscula.'
  if (!/\d/.test(contrasena)) return 'Debe incluir al menos un número.'
  return ''
}

export const validarConfirmacion = (campoOriginal) => (valor, form) => {
  if (!valor) return 'Confirma tu contraseña.'
  if (valor !== form[campoOriginal]) return 'Las contraseñas no coinciden.'
  return ''
}

/* Adapta un validador al formato de react-hook-form (true si es válido, mensaje si no) */
export const regla = (validador) => (valor, form) => validador(valor, form) || true
