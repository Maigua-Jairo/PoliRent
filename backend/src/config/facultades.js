// Facultades oficiales de la EPN (lista cerrada). El sistema es general: estudiantes y administradores eligen una.
// En la base de datos se guarda el NOMBRE completo (mismo formato que antes); el codigo sirve para el combo del frontend.
// Se acepta el codigo o el nombre (sin distinguir mayusculas ni tildes) y se guarda el nombre canonico.

const FACULTADES_EPN = Object.freeze([
    {codigo: 'ESFOT', nombre: 'Escuela de Formación de Tecnólogos'},
    {codigo: 'FIS', nombre: 'Ingeniería de Sistemas'},
    {codigo: 'FIEE', nombre: 'Ingeniería Eléctrica y Electrónica'},
    {codigo: 'FIM', nombre: 'Ingeniería Mecánica'},
    {codigo: 'FICA', nombre: 'Ingeniería Civil y Ambiental'},
    {codigo: 'FIQA', nombre: 'Ingeniería Química y Agroindustria'},
    {codigo: 'FIGP', nombre: 'Ingeniería en Geología y Petróleos'},
    {codigo: 'FC', nombre: 'Ciencias'},
    {codigo: 'FCA', nombre: 'Ciencias Administrativas'}
].map(f => Object.freeze(f)))

// nombres canonicos (los valores que se guardan)
const NOMBRES_FACULTADES = FACULTADES_EPN.map(f => f.nombre)

// nombres de la lista anterior: se siguen aceptando al enviarlos y se guardan con el nombre nuevo
const NOMBRES_ANTERIORES = {
    'Ingeniería en Sistemas': 'FIS',
    'Ingeniería Civil': 'FICA',
    'Ingeniería Ambiental': 'FICA',
    'Ingeniería Química': 'FIQA'
}

const clave = (texto) => String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, ' ').toLowerCase()

const indice = new Map()
for (const f of FACULTADES_EPN) {
    indice.set(clave(f.codigo), f)
    indice.set(clave(f.nombre), f)
    // tambien "Facultad de Ingenieria Mecanica"
    indice.set(clave(`Facultad de ${f.nombre}`), f)
}
for (const [nombre, codigo] of Object.entries(NOMBRES_ANTERIORES)) {
    indice.set(clave(nombre), FACULTADES_EPN.find(f => f.codigo === codigo))
}

/** Facultad {codigo, nombre} que corresponde al texto (codigo o nombre), o null */
const buscarFacultad = (valor) => typeof valor === 'string' && valor.trim() ? indice.get(clave(valor)) ?? null : null

/** Nombre canonico que se guarda, o null si no es una facultad de la lista */
const normalizarFacultad = (valor) => buscarFacultad(valor)?.nombre ?? null

const listaFacultadesTexto = () => FACULTADES_EPN.map(f => `${f.codigo} (${f.nombre})`).join(', ')

const MSG_FACULTAD = () => `Selecciona una facultad valida: ${listaFacultadesTexto()}`

export {FACULTADES_EPN, NOMBRES_FACULTADES, buscarFacultad, normalizarFacultad, listaFacultadesTexto, MSG_FACULTAD}
