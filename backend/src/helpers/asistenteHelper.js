// Asistente de PoliRent: motor local (sin servicios externos)
// Clasifica el mensaje del usuario en uno de tres tipos:
//   - ayuda:          dudas sobre el uso del sistema (preguntas frecuentes de abajo)
//   - recomendacion:  recursos del catalogo para un proyecto o actividad (motor TF-IDF de recomendacionHelper)
//   - fuera_de_tema:  cualquier otra cosa; el asistente no responde temas genericos
// Si hay GEMINI_API_KEY, geminiHelper redacta la respuesta con esta misma base de conocimiento
// y este motor queda como respaldo.

import {tarifas, horario, DIAS_MAX_PRESTAMO, maxSolicitudesActivas, horasRecordatorio, maxCantidadPorSolicitud, limitesMotivoCancelacion,
    calcularPenalizacionAtraso, combinarFechaHora, fechaEcuador} from './politicasHelper.js'

const TIPOS_RESPUESTA = ['ayuda', 'recomendacion', 'fuera_de_tema']

const RESPUESTA_FUERA_DE_TEMA = 'Solo puedo ayudarte con el uso de PoliRent y a encontrar recursos para tus proyectos o actividades. '
    + 'Prueba, por ejemplo, con "¿Cómo reservo un recurso?" o "¿Qué me recomiendas para una exposición?".'

const RESPUESTA_SALUDO = '¡Hola! Soy el asistente de PoliRent. Puedo resolver tus dudas sobre el sistema (registro, inicio de sesión, reservas, '
    + 'cancelaciones…) y recomendarte recursos para tus proyectos o actividades. Cuéntame qué necesitas.'

// Base de conocimiento. `claves`: cada clave es una o varias palabras; cada palabra se compara como prefijo de las
// palabras del mensaje (sin tildes ni mayusculas) y la clave cuenta solo si aparecen todas.
// Una palabra terminada en $ debe coincidir completa (o en plural).
// El puntaje de una pregunta es la suma de las palabras de sus claves encontradas, multiplicada por `peso`.
const PREGUNTAS_FRECUENTES = [
    {
        id: 'que_es',
        titulo: '¿Qué es PoliRent?',
        // solo palabras del sistema: "que es un osciloscopio" no debe responder esto
        claves: ['polirent', 'sistema', 'plataforma', 'pagina', 'aplicac', 'quien pued us'],
        peso: 0.5,
        respuesta: 'PoliRent es el sistema de préstamo de recursos de las asociaciones de estudiantes de la Escuela Politécnica Nacional. '
            + 'Puedes explorar el catálogo (recursos técnicos, académicos y recreativos), reservar lo que necesitas, seguir el estado de tus '
            + 'solicitudes y recibir recomendaciones de recursos según tu proyecto. Para reservar necesitas una cuenta de estudiante con tu correo @epn.edu.ec.',
        enlaces: [{texto: 'Ver recursos', ruta: '/#recursos'}, {texto: 'Crear cuenta', ruta: '/registro'}]
    },
    {
        id: 'registro',
        titulo: '¿Cómo me registro?',
        claves: ['registr', 'crea cuent', 'cre cuent', 'cuenta nuev', 'nueva cuent', 'inscrib', 'abrir cuent'],
        respuesta: 'Pulsa "Registrarse" y completa el formulario con tus nombres, apellidos, cédula ecuatoriana, correo institucional (@epn.edu.ec), '
            + 'teléfono (09XXXXXXXX), tu facultad (elígela de la lista) y una contraseña de al menos 8 caracteres con mayúscula, minúscula y número. '
            + 'Después inicia sesión con tu correo y contraseña. Todas las cuentas nuevas son de estudiante.',
        enlaces: [{texto: 'Registrarse', ruta: '/registro'}]
    },
    {
        id: 'iniciar_sesion',
        titulo: '¿Cómo inicio sesión?',
        claves: ['inici sesion', 'iniciar', 'ingres', 'login', 'logue', 'loge', 'entrar', 'acced', 'acceso'],
        respuesta: 'Pulsa "Iniciar sesión" y escribe tu correo institucional (@epn.edu.ec) y tu contraseña. '
            + 'Al entrar llegas a tu panel, donde ves tus solicitudes y recomendaciones. Si aún no tienes cuenta, primero regístrate.',
        enlaces: [{texto: 'Iniciar sesión', ruta: '/login'}]
    },
    {
        id: 'cerrar_sesion',
        titulo: '¿Cómo cierro sesión?',
        claves: ['cerr sesion', 'cierr sesion', 'cerrar', 'cierro', 'salir', 'logout', 'deslogue', 'desconect'],
        respuesta: 'Abre el menú de tu usuario (tu avatar, arriba a la derecha) y elige "Cerrar sesión". '
            + 'Por seguridad, la sesión también se cierra sola cuando expira o si cambias tu contraseña.',
        enlaces: []
    },
    {
        id: 'olvide_clave',
        titulo: 'Olvidé mi contraseña',
        claves: ['olvid', 'recuper', 'restablec', 'no recuerd', 'perdi contrasen', 'perdi clave'],
        respuesta: 'En la pantalla de inicio de sesión pulsa "¿Olvidaste tu contraseña?" y escribe tu correo institucional. '
            + 'Te llegará un enlace para crear una contraseña nueva; ábrelo antes de que expire.',
        enlaces: [{texto: 'Recuperar contraseña', ruta: '/recuperar-clave'}]
    },
    {
        id: 'cambiar_clave',
        titulo: '¿Cómo cambio mi contraseña?',
        claves: ['cambi contrasen', 'cambi clave', 'nueva contrasen', 'actualiz contrasen', 'modific contrasen', 'segurid'],
        respuesta: 'Con tu sesión iniciada entra a "Mi cuenta", pestaña "Seguridad", y escribe tu contraseña actual y la nueva. '
            + 'Al cambiarla se cierran tus otras sesiones.',
        enlaces: [{texto: 'Seguridad de la cuenta', ruta: '/perfil?seccion=seguridad'}]
    },
    {
        id: 'perfil',
        titulo: '¿Cómo actualizo mis datos?',
        claves: ['perfil', 'mis dato', 'actualiz dato', 'cambi dato', 'edit dato', 'telefono', 'mi cuent', 'facultad'],
        respuesta: 'Entra a "Mi cuenta" desde el menú de tu usuario. En la pestaña "Perfil" puedes actualizar tus datos personales '
            + 'y cambiar tu facultad, que eliges de la lista oficial de la EPN (ESFOT, Sistemas, Eléctrica y Electrónica, Mecánica, Civil y Ambiental, '
            + 'Química y Agroindustria, Geología y Petróleos, Ciencias o Ciencias Administrativas).',
        enlaces: [{texto: 'Mi cuenta', ruta: '/perfil?seccion=perfil'}]
    },
    {
        id: 'eliminar_cuenta',
        titulo: '¿Cómo elimino mi cuenta?',
        claves: ['elimin cuent', 'borr cuent', 'dar de baj', 'eliminar mi'],
        respuesta: 'Puedes eliminar tu cuenta desde "Mi cuenta" confirmando tu contraseña. '
            + 'No es posible si tienes recursos entregados sin devolver: devuélvelos primero.',
        enlaces: [{texto: 'Mi cuenta', ruta: '/perfil'}]
    },
    {
        id: 'reservar',
        titulo: '¿Cómo reservo un recurso?',
        claves: ['reserv', 'solicit', 'pedir', 'pido', 'prest', 'alquil', 'rent', 'apart'],
        // verbos muy generales: en un empate gana la pregunta mas especifica (p. ej. "cancelo mi solicitud")
        peso: 0.9,
        get respuesta() {
            return 'Inicia sesión con tu cuenta de estudiante, busca el recurso en la sección Recursos y abre su ficha. '
                + `Elige cuántas unidades necesitas (si el recurso tiene varias; hasta ${maxCantidadPorSolicitud()} por solicitud), cuándo lo retiras `
                + '(fecha y hora de retiro, puede ser hoy) y la fecha y hora de devolución '
                + `(máximo ${DIAS_MAX_PRESTAMO} días), de lunes a viernes; escribe opcionalmente el motivo, indica un docente de referencia `
                + '(nombre y correo), acepta los términos y condiciones y envía la solicitud. '
                + 'No puedes pedir un recurso que ya está ocupado en ese horario. Quedará "En revisión" hasta que la asociación la apruebe o la rechace.'
        },
        enlaces: [{texto: 'Ver recursos', ruta: '/#recursos'}]
    },
    {
        id: 'plazo',
        titulo: '¿Por cuánto tiempo me prestan un recurso?',
        claves: ['cuant dia', 'cuanto tiempo', 'plazo', 'fecha devoluc', 'maxim', 'durac', 'hasta cuand', 'quedarm', 'quedar con'],
        get respuesta() {
            const {fin} = horario()
            return `Al reservar eliges la fecha de devolución: debe ser posterior al retiro y como máximo ${DIAS_MAX_PRESTAMO} días calendario después de él `
                + `(si eliges solo el día, la devolución vence a las ${fin} de ese día). `
                + `Devuelve el recurso a tiempo: cada día de atraso genera una penalización del ${tarifas().atrasoPorDia} % de su precio `
                + `(si el préstamo es de un solo día, ${tarifas().atrasoPorHora} % por cada hora de atraso).`
        },
        enlaces: [{texto: 'Mis solicitudes', ruta: '/solicitudes'}]
    },
    {
        id: 'maximo_solicitudes',
        titulo: '¿Cuántos recursos puedo pedir a la vez?',
        claves: ['otro recurs', 'mas de un', 'varios', 'dos recurs', 'a la vez', 'al mismo tiempo', 'no pued solicit', 'no pued reserv', 'no me dej',
            'por que solo', 'solo un prest', 'cuant solicitud', 'cuant recurs', 'maxim solicitud', 'limit solicitud', 'solicitudes activ', 'cuant pued ped', 'cuant pued solicit'],
        get respuesta() {
            const maximo = maxSolicitudesActivas()
            return `Puedes tener como máximo ${maximo} solicitudes activas al mismo tiempo (en revisión, aprobadas o en préstamo), `
                + 'para que los recursos de la asociación alcancen para todos. No importa para qué día sea cada una: puedes pedir varias para hoy y otras para otro día, '
                + `siempre que en total no pases de ${maximo}. Al llegar al máximo, cancela una solicitud pendiente, espera la respuesta o devuelve un recurso. `
                + 'Tampoco puedes solicitar recursos mientras tengas saldos pendientes, en revisión o parcialmente pagados.'
        },
        enlaces: [{texto: 'Mis solicitudes', ruta: '/solicitudes'}]
    },
    {
        id: 'pedir_hoy',
        titulo: '¿Puedo pedir un recurso para hoy y elegir la hora?',
        claves: ['para hoy', 'hoy mismo', 'ped hoy', 'reserv hoy', 'solicit hoy', 'hora entreg', 'hora retir', 'hora devoluc', 'hora devolv', 'indic hora', 'elij hora', 'escoj hora', 'pongo hora', 'que hora recib'],
        get respuesta() {
            const {inicio, fin} = horario()
            return 'Sí. Al reservar eliges la fecha y la hora de retiro (si no indicas nada, es hoy, desde este momento) y la fecha y la hora de devolución '
                + `(si eliges solo el día, a las ${fin}). Ambas horas deben estar entre las ${inicio} y las ${fin} (hora de Ecuador), de lunes a viernes, y la devolución debe ser `
                + 'posterior al retiro; puede ser el mismo día. Puedes enviar la solicitud a cualquier hora, por ejemplo en la noche o el sábado para el lunes a las 10:00. '
                + 'La asociación no te entrega el recurso antes de la hora de retiro que pediste.'
        },
        enlaces: [{texto: 'Ver recursos', ruta: '/#recursos'}]
    },
    {
        id: 'recordatorios',
        titulo: '¿Me avisan antes de que venza mi préstamo?',
        claves: ['recordatori', 'me avis', 'avisan', 'avisar', 'antes venc', 'antes de que venz', 'olvid devolv', 'olvid devuelv', 'record devolv'],
        get respuesta() {
            const horas = horasRecordatorio()
            const lista = horas.length === 1 ? `${horas[0]}` : `${horas.slice(0, -1).join(', ')} y ${horas.at(-1)}`
            return `Sí. PoliRent te envía un recordatorio automático ${lista} ${horas.length === 1 && horas[0] === 1 ? 'hora' : 'horas'} antes de la hora de devolución `
                + 'de cada recurso que tienes en préstamo, con el nombre del recurso, el día y la hora, y un aviso único si el préstamo vence sin devolverse '
                + '(desde ese momento se genera penalización). Lo ves en la campana de notificaciones y, si la asociación '
                + `configuró el correo, también en tu correo. Cada día o fracción de atraso genera una penalización del ${tarifas().atrasoPorDia} % del precio.`
        },
        enlaces: [{texto: 'Notificaciones', ruta: '/perfil?seccion=notificaciones'}]
    },
    {
        id: 'cancelar',
        titulo: '¿Cómo cancelo una solicitud?',
        claves: ['cancel', 'anul', 'ya no necesit', 'desist'],
        get respuesta() {
            const {min, max} = limitesMotivoCancelacion()
            return 'Entra a "Mis solicitudes", abre la solicitud y pulsa "Cancelar". Solo se puede cancelar una solicitud pendiente (en revisión) '
                + `y debes escribir el motivo de la cancelación (de ${min} a ${max} caracteres); la asociación recibe un aviso y el horario queda libre para otros. `
                + 'Si ya fue aprobada, avisa a la asociación, y un recurso que ya te entregaron se devuelve en el punto de retiro.'
        },
        enlaces: [{texto: 'Mis solicitudes', ruta: '/solicitudes'}]
    },
    {
        id: 'estado_solicitud',
        titulo: '¿Cómo veo el estado de mis solicitudes?',
        claves: ['mis solicitud', 'estado', 'seguimient', 'aprob', 'rechaz', 'respuest'],
        respuesta: 'En "Mis solicitudes" ves cada solicitud con su estado: En revisión, Aprobada, En préstamo, Devuelta, Rechazada o Cancelada. '
            + 'Cuando la asociación aprueba o rechaza tu solicitud recibes una notificación (la campana de la barra superior).',
        enlaces: [{texto: 'Mis solicitudes', ruta: '/solicitudes'}]
    },
    {
        id: 'retiro_devolucion',
        titulo: '¿Dónde retiro y devuelvo los recursos?',
        claves: ['retir', 'recog', 'devolv', 'devuelv', 'devoluc', 'entreg', 'ubicac', 'carn'],
        get respuesta() {
            const {inicio, fin} = horario()
            return `Con la solicitud aprobada acércate al punto de retiro de la asociación el día y la hora de retiro que elegiste (de lunes a viernes, entre las ${inicio} y las ${fin}, hora de Ecuador) y presenta tu carné estudiantil; `
                + 'el detalle de tu solicitud indica el lugar. La devolución se hace en el mismo punto y horario, con el recurso limpio y completo. '
                + 'El responsable registra la entrega y la devolución en el sistema, con una foto de evidencia si hace falta.'
        },
        enlaces: [{texto: 'Mis solicitudes', ruta: '/solicitudes'}]
    },
    {
        id: 'horario',
        titulo: '¿En qué días y horario se retiran y devuelven los recursos?',
        claves: ['horario', 'que hora', 'hasta que hora', 'desde que hora', 'a partir de que hora', '7 am', '6 pm', 'entreg', 'devoluc',
            'sabado', 'doming', 'fin de seman', 'fines de seman', 'que dias atiend', 'atiend',
            'devolv sabado', 'devolv doming', 'retir sabado', 'retir doming', 'entreg sabado', 'entreg doming'],
        get respuesta() {
            const {inicio, fin} = horario()
            return `El retiro y la devolución de los recursos solo se realizan de lunes a viernes, entre las ${inicio} y las ${fin} (hora de Ecuador): `
                + 'no se atiende los sábados ni los domingos. '
                + `Las horas de retiro y devolución que eliges al reservar deben estar en ese horario y en un día hábil; si eliges solo el día de devolución, se fija a las ${fin}. `
                + 'Fuera de ese horario el responsable no puede registrar la entrega ni la devolución. Sí puedes enviar la solicitud un fin de semana para el lunes.'
        },
        enlaces: [{texto: 'Mis solicitudes', ruta: '/solicitudes'}]
    },
    {
        id: 'penalizaciones',
        titulo: '¿Qué pasa si devuelvo tarde, dañado o pierdo un recurso?',
        claves: ['penaliz', 'multa', 'sancion', 'dano', 'dana', 'danad', 'dane', 'devuelv tard', 'devolv tard', 'entreg tard', 'rompi', 'perdi', 'pierd', 'atras', 'retras', 'cuanto cuest perd', 'termin condicion'],
        get respuesta() {
            const t = tarifas()
            return `Las penalizaciones son un porcentaje del precio del recurso (por unidad: se multiplican por la cantidad que pediste): ${t.atrasoPorDia} % por cada día o fracción de atraso `
                + `(si retiras y devuelves el mismo día, ${t.atrasoPorHora} % por cada hora o fracción, hasta ${t.atrasoPorDia} % el primer día), `
                + `${t.danio} % si lo devuelves dañado o incompleto y ${t.perdida} % si lo pierdes (o puedes reponerlo completo y la asociación anula la penalización). `
                + `Si coinciden el atraso y el daño, incompleto o pérdida, sus montos se suman; el tope del ${t.tope} % aplica solo al atraso. Mientras tengas saldos pendientes, en revisión o parcialmente pagados no podrás solicitar otro recurso; `
                + 'las aceptas en los términos y condiciones al reservar.'
        },
        enlaces: [{texto: 'Mis solicitudes', ruta: '/solicitudes'}]
    },
    {
        id: 'cantidad_disponibilidad',
        titulo: '¿Puedo pedir varias unidades y por qué un recurso no está disponible en mi horario?',
        claves: ['cantidad', 'unidad', 'cuantas unidad', 'varias unidad', 'ocupad', 'ocupad horario', 'ocupad recurs', 'no disponibl', 'mismo horario', 'misma hora', 'otra persona', 'quien lo tien'],
        get respuesta() {
            return 'Cada recurso tiene una cantidad de unidades. Al reservar indicas cuántas necesitas '
                + `(hasta ${maxCantidadPorSolicitud()} por solicitud y nunca más de las que tiene el recurso). Un recurso no se puede pedir si ya está ocupado en ese horario: `
                + 'las solicitudes pendientes, aprobadas y entregadas del mismo día y hora ocupan sus unidades, y una cancelación o un rechazo las libera. '
                + 'Si no hay unidades, el sistema te indica cuántas quedan o desde cuándo vuelve a estar libre; elige otro horario. '
                + 'En el catálogo ves cuántas unidades hay libres en este momento. Un recurso en mantenimiento no se puede solicitar.'
        },
        enlaces: [{texto: 'Ver recursos', ruta: '/#recursos'}]
    },
    {
        id: 'historial_notificaciones',
        titulo: '¿Dónde veo mi historial y mis notificaciones?',
        claves: ['historial', 'notific', 'aviso', 'campana', 'prestamos anterior', 'solicitudes anterior', 'mis prestamo'],
        respuesta: 'En "Mis solicitudes" está tu historial completo: cada solicitud con su estado y sus fechas, y puedes filtrar por estado o por fechas. '
            + 'Las notificaciones (aprobaciones, rechazos, recordatorios y vencimientos de devolución, devoluciones registradas y penalizaciones) aparecen en la campana de la barra superior '
            + 'y las importantes, si la asociación configuró el correo, también llegan a tu correo.',
        enlaces: [{texto: 'Mis solicitudes', ruta: '/solicitudes'}, {texto: 'Notificaciones', ruta: '/perfil?seccion=notificaciones'}]
    },
    {
        id: 'pagar_penalizacion',
        titulo: '¿Cómo pago una penalización y subo el comprobante?',
        claves: ['comprobant', 'pag penaliz', 'pag multa', 'pag sancion', 'como pag', 'donde pag', 'transferenc', 'deposit', 'penaliz en revision', 'rechaz comprobant', 'subi comprobant'],
        respuesta: 'Paga el monto a la asociación estudiantil (por transferencia, depósito o en efectivo). Si pagaste por transferencia o depósito, entra a "Mis penalizaciones" '
            + 'y sube la foto del comprobante (JPG, PNG o WEBP de hasta 2 MB) con el número de referencia. La penalización pasa de "Pendiente" a "En revisión" '
            + 'y, cuando el administrador verifica el comprobante, queda "Pagada". Si lo rechaza, vuelve a "Pendiente" con el motivo y puedes subir otro. '
            + 'Mientras esté pendiente o en revisión sigue contando como deuda y no puedes solicitar otro recurso.',
        enlaces: [{texto: 'Mis penalizaciones', ruta: '/penalizaciones'}]
    },
    {
        id: 'perdida_dano',
        titulo: '¿Qué hago si pierdo o daño un recurso?',
        // mas especifica que "penalizaciones": pide la palabra "recurso" junto a perder/danar/romper
        claves: ['pierd recurs', 'perdi recurs', 'dan recurs', 'danad recurs', 'romp recurs', 'rompi recurs', 'que hag si pierd', 'que hag si romp', 'repon', 'robaron', 'extravi'],
        get respuesta() {
            const t = tarifas()
            return 'Avisa cuanto antes a la asociación. Al recibirlo, el responsable registra la condición (dañado, incompleto o perdido) con una foto de evidencia '
                + `y el recurso queda en mantenimiento. Se genera una penalización del ${t.danio} % del precio si está dañado o incompleto, o del ${t.perdida} % si lo pierdes `
                + 'y se suma la penalización por atraso si también se devuelve fuera de plazo. Si repones el artículo completo, la asociación puede anular la penalización; si no, págala y sube el comprobante en "Mis penalizaciones".'
        },
        enlaces: [{texto: 'Mis penalizaciones', ruta: '/penalizaciones'}]
    },
    {
        id: 'docente_referencia',
        titulo: '¿Para qué sirve el docente de referencia?',
        claves: ['docent', 'profesor', 'referencia'],
        respuesta: 'Al solicitar un recurso indicas un docente de referencia (nombre y correo; el teléfono es opcional). Solo lo ve la asociación '
            + 'y únicamente lo contacta si no devuelves el recurso: no se le envía ningún correo al reservar. Elige un docente que te conozca, por ejemplo el de la materia del proyecto.',
        enlaces: [{texto: 'Ver recursos', ruta: '/#recursos'}]
    },
    {
        id: 'evidencia',
        titulo: '¿Para qué sirve la foto de evidencia en la entrega y la devolución?',
        claves: ['evidenci', 'evidenci entreg', 'evidenci devoluc', 'sirv evidenci', 'foto entreg', 'foto devoluc', 'foto devolv', 'para que la foto', 'por que la foto', 'por que me tom foto'],
        respuesta: 'Al entregarte y al recibir el recurso, el responsable puede tomar una foto de evidencia de su estado. Es un respaldo para ti y para la asociación: '
            + 'muestra cómo salió y cómo volvió el recurso. Si se devuelve dañado o incompleto la foto es obligatoria y respalda la penalización. '
            + 'Revisa el recurso cuando te lo entreguen y avisa si ya tiene algún daño.',
        enlaces: [{texto: 'Mis solicitudes', ruta: '/solicitudes'}]
    },
    {
        id: 'recomendaciones',
        titulo: '¿Qué puede hacer el asistente?',
        claves: ['que pued hac', 'que sab', 'en que me ayud', 'como me ayud', 'como funcion recomend', 'quien eres', 'que eres'],
        respuesta: 'Puedo responder tus dudas sobre PoliRent y recomendarte recursos del catálogo. Para recomendaciones, cuéntame tu proyecto '
            + 'o actividad, por ejemplo: "vamos a armar un robot seguidor de línea" o "organizamos un torneo de vóley". '
            + 'Solo te sugiero recursos que están disponibles en este momento.',
        enlaces: [{texto: 'Ver recursos', ruta: '/#recursos'}]
    },
    {
        id: 'administrador',
        titulo: '¿Quién administra los recursos?',
        claves: ['administr', 'admin', 'directiv', 'quien aprueb', 'responsabl'],
        respuesta: 'Los recursos los administra la directiva de la asociación estudiantil: registra el inventario, revisa y aprueba o rechaza las solicitudes '
            + 'y registra la entrega y la devolución. Los administradores los asigna la asociación; no hay registro público de administradores.',
        enlaces: []
    }
]

// palabras que indican que el usuario busca recursos para algo
const SENALES_RECOMENDACION = ['recomend', 'recomiend', 'necesit', 'sugier', 'sugeri', 'sirv', 'ocup', 'requier', 'proyecto$', 'actividad',
    'organiz', 'arm', 'constru', 'hacer un', 'hacer una', 'voy a', 'vamos a', 'tengo que', 'tenemos que', 'quiero', 'que llev', 'que us', 'para mi', 'para una', 'para un']

// pedidos genericos que el asistente no atiende aunque mencionen algo parecido a un recurso
const SENALES_FUERA_DE_TEMA = ['chiste', 'resuelv', 'resolv', 'traduc', 'redact', 'cuanto es', 'quien gan', 'clima', 'noticia', 'receta',
    'poema', 'cancion', 'deber de', 'tarea de', 'hazme', 'escribem', 'opinas']

const SALUDOS = ['hola', 'buen', 'hey', 'saludo', 'gracias', 'ok', 'vale', 'que tal']

const normalizarTexto = (texto) => String(texto ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const palabras = (texto) => normalizarTexto(texto).split(/[^a-z0-9]+/).filter(Boolean)

// una parte terminada en $ debe ser la palabra completa (o su plural): "proyecto$" no coincide con "proyector"
const coincideParte = (parte, palabra) => parte.endsWith('$')
    ? [parte.slice(0, -1), `${parte.slice(0, -1)}s`].includes(palabra)
    : palabra.startsWith(parte)
// la clave cuenta si cada una de sus palabras coincide con alguna palabra del mensaje
const coincide = (clave, palabrasMensaje) => clave.split(' ').every(parte => palabrasMensaje.some(p => coincideParte(parte, p)))
const contarCoincidencias = (claves, palabrasMensaje) => claves
    .filter(clave => coincide(clave, palabrasMensaje))
    .reduce((total, clave) => total + clave.split(' ').length, 0)

/** Pregunta frecuente que mejor coincide con el mensaje: {pregunta, puntaje} o null */
const buscarPreguntaFrecuente = (mensaje) => {
    const p = palabras(mensaje)
    let mejor = null
    for (const pregunta of PREGUNTAS_FRECUENTES) {
        const puntaje = contarCoincidencias(pregunta.claves, p) * (pregunta.peso ?? 1)
        if (puntaje > 0 && (!mejor || puntaje > mejor.puntaje)) mejor = {pregunta, puntaje}
    }
    return mejor
}

const tieneSenal = (senales, mensaje) => contarCoincidencias(senales, palabras(mensaje)) > 0
const esSaludo = (mensaje) => {
    const p = palabras(mensaje)
    return p.length > 0 && p.length <= 4 && contarCoincidencias(SALUDOS, p) > 0
}

const listarNombres = (nombres) => nombres.length <= 1 ? nombres.join('') : `${nombres.slice(0, -1).join(', ')} y ${nombres.at(-1)}`

// seguro: el motor local esta seguro de la respuesta (el controlador no consulta a Gemini)
const fueraDeTema = (seguro = false) => ({tipo: 'fuera_de_tema', respuesta: RESPUESTA_FUERA_DE_TEMA, enlaces: [], recomendaciones: [], preguntaFrecuente: null, seguro})

/**
 * Respuesta local del asistente.
 * @param {string} mensaje
 * @param {Array}  recomendaciones  resultado de recomendarRecursos para el mensaje (solo recursos disponibles)
 * @returns {{tipo, respuesta, enlaces, recomendaciones, preguntaFrecuente, seguro}}
 */
const responderLocal = (mensaje, recomendaciones = []) => {
    const frecuente = buscarPreguntaFrecuente(mensaje)
    // "directas": recursos que comparten alguna palabra con el mensaje (no solo por terminos relacionados)
    const directas = recomendaciones.filter(r => r.terminosCoincidentes?.length)
    const senal = tieneSenal(SENALES_RECOMENDACION, mensaje)

    const ayuda = (pregunta, extras = [], seguro = false) => ({
        tipo: 'ayuda',
        respuesta: pregunta.respuesta,
        enlaces: pregunta.enlaces,
        recomendaciones: extras,
        preguntaFrecuente: pregunta.id,
        seguro
    })

    // una coincidencia fuerte con la base de conocimiento gana (p. ej. "como cierro sesion")
    if (frecuente && frecuente.puntaje >= 2) return ayuda(frecuente.pregunta, directas.slice(0, 3), true)

    if (!senal && tieneSenal(SENALES_FUERA_DE_TEMA, mensaje)) return fueraDeTema(true)

    if (recomendaciones.length && (senal || !frecuente)) {
        const nombres = recomendaciones.slice(0, 3).map(r => r.recurso.nombre)
        return {
            tipo: 'recomendacion',
            respuesta: `Te pueden servir estos recursos disponibles: ${listarNombres(nombres)}${recomendaciones.length > 3 ? ', entre otros' : ''}. `
                + 'Abre cualquiera para ver su ficha y reservarlo.',
            enlaces: [],
            recomendaciones,
            preguntaFrecuente: null,
            seguro: false
        }
    }
    // pregunta de uso que menciona un recurso (p. ej. "como reservo un proyector"): ayuda + el recurso mencionado
    if (frecuente) return ayuda(frecuente.pregunta, directas.slice(0, 3))

    if (esSaludo(mensaje)) {
        return {tipo: 'ayuda', respuesta: RESPUESTA_SALUDO, enlaces: [{texto: 'Ver recursos', ruta: '/#recursos'}], recomendaciones: [], preguntaFrecuente: null, seguro: true}
    }
    if (senal) {
        return {
            tipo: 'recomendacion',
            respuesta: 'No encontré recursos disponibles relacionados con lo que describes. Cuéntame un poco más de tu proyecto o actividad '
                + '(por ejemplo, qué vas a construir, presentar u organizar) o revisa el catálogo completo.',
            enlaces: [{texto: 'Ver recursos', ruta: '/#recursos'}],
            recomendaciones: [],
            preguntaFrecuente: null,
            seguro: false
        }
    }
    return fueraDeTema()
}

// el usuario pregunta cuanto debe en penalizaciones
const SENALES_DEUDA = ['cuanto debo', 'cuanto adeudo', 'deuda', 'debo algo', 'tengo penaliz', 'tengo multa', 'tengo sancion',
    'mis penaliz', 'mis multa', 'cuanto tengo que pag', 'cuanto me toca pag', 'saldo', 'debo dinero', 'debo plata']

const esPreguntaDeuda = (mensaje) => tieneSenal(SENALES_DEUDA, mensaje)
const dolares = (monto) => `$${(Number(monto) || 0).toFixed(2)}`

/**
 * Respuesta a "¿cuánto debo?".
 * @param {string} mensaje
 * @param {{totalAdeudado, totalEnRevision, totalAtrasoEnCurso} | null} resumen  null si no hay sesion de estudiante
 *        (totalAdeudado incluye lo que esta en revision)
 * @returns {{tipo, respuesta, enlaces, recomendaciones, preguntaFrecuente, seguro} | null}  null si el mensaje no pregunta por la deuda
 */
const responderDeuda = (mensaje, resumen) => {
    if (!esPreguntaDeuda(mensaje)) return null
    const respuesta = (texto, enlaces) => ({tipo: 'ayuda', respuesta: texto, enlaces, recomendaciones: [], preguntaFrecuente: 'deuda', seguro: true})
    if (!resumen) {
        return respuesta('Para consultar tus penalizaciones inicia sesión con tu cuenta de estudiante. '
            + 'Las penalizaciones se generan por atraso, daño o pérdida de un recurso.', [{texto: 'Iniciar sesión', ruta: '/login'}])
    }
    const deuda = Number(resumen.totalAdeudado) || 0
    const enRevision = Math.min(Number(resumen.totalEnRevision) || 0, deuda)
    const pendiente = Math.round((deuda - enRevision) * 100) / 100
    const atraso = Number(resumen.totalAtrasoEnCurso) || 0
    const enlaces = [{texto: 'Mis penalizaciones', ruta: '/penalizaciones'}, {texto: 'Mis solicitudes', ruta: '/solicitudes'}]
    const notaAtraso = atraso > 0 ? `; además, tu atraso actual acumula ${dolares(atraso)}` : ''
    const notaRevision = `Tienes ${dolares(enRevision)} en revisión: el administrador está verificando tu comprobante`
    if (pendiente > 0) {
        return respuesta(`Tienes ${dolares(pendiente)} en penalizaciones pendientes${notaAtraso}. `
            + (enRevision > 0 ? `${notaRevision}. ` : '')
            + 'Regularízalas con la asociación o sube el comprobante de pago en "Mis penalizaciones": mientras tengas saldos pendientes, en revisión o parcialmente pagados no podrás solicitar otro recurso.', enlaces)
    }
    if (enRevision > 0) {
        return respuesta(`${notaRevision}${notaAtraso}. Podrás solicitar otro recurso cuando confirme el pago.`, enlaces)
    }
    return respuesta('No tienes penalizaciones pendientes'
        + (atraso > 0 ? `, pero tu atraso actual acumula ${dolares(atraso)}: devuelve el recurso cuanto antes para que no siga aumentando.` : '.'), enlaces)
}

// el usuario pregunta cuanto pagaria por devolver tarde (calculo con la formula), p. ej.
// "cuanto deberia pagar por un recurso que no entregue en la fecha establecida" o "si el 26 a las 11 tenia que entregar y lo entregue a las 13, cuanto pago"
const PATRON_PAGO = /\b(cuant\w*|calcul\w*|formula|monto)\b.*\b(pag\w*|cobr\w*|cuest\w*|multa\w*|penaliz\w*|deb\w*)\b|\b(pag\w*|cobr\w*|multa\w*|penaliz\w*)\b.*\bcuant\w*/
const PATRON_ATRASO = /\b(tard\w*|atras\w*|retras\w*|venc\w*|a tiempo|fecha establecida|fecha limite|fuera de (la )?fecha|despues de la hora)\b|\bno (lo |la )?(entreg|devol|devuel)\w*|\ba las \d{1,2}\b|\b\d{1,2}:\d{2}\b/

const esPreguntaCalculoPenalizacion = (mensaje) => {
    const texto = normalizarTexto(mensaje)
    return PATRON_PAGO.test(texto) && PATRON_ATRASO.test(texto)
}

// menciones de hora en orden: "el 26 a las 11", "a las 13", "13:00", "26 a las 11:30"
const PATRON_HORA = /(?:\b(?:el\s+|dia\s+)?(\d{1,2})\s+a\s+las\s+(\d{1,2})(?::(\d{2}))?)|(?:\ba\s+las\s+(\d{1,2})(?::(\d{2}))?)|(?:\b(\d{1,2}):(\d{2})\b)/g

/** Extrae la hora programada de devolucion y la real del mensaje ({programada, real, mismoDia} o null) */
const interpretarHoras = (mensaje, ahora = new Date()) => {
    const texto = normalizarTexto(mensaje)
    let desde = 0
    const menciones = [...texto.matchAll(PATRON_HORA)].map(m => {
        // texto entre la mencion anterior y esta: "era", "tenia", "debia"... indican la hora programada
        const antes = texto.slice(desde, m.index)
        desde = m.index + m[0].length
        return {
            dia: m[1] !== undefined ? Number(m[1]) : null,
            hora: Number(m[2] ?? m[4] ?? m[6]),
            minuto: Number(m[3] ?? m[5] ?? m[7] ?? 0),
            programada: /\b(era|tenia|debia|debi|program\w*|limite|plazo|vencia|hasta|establecid\w*)\b/.test(antes),
            real: /\b(devolvi|devolvio|devolvimos|entregue|entrego|entregamos|deje|llegue)\b/.test(antes)
        }
    }).filter(m => m.hora <= 23 && m.minuto <= 59 && (m.dia === null || (m.dia >= 1 && m.dia <= 31)))
    if (menciones.length < 2) return null
    // por defecto la primera es la programada; "lo devolvi a las 13 y era a las 11" las invierte
    const invertidas = menciones[0].real && menciones[1].programada
    const [primera, segunda] = invertidas ? [menciones[1], menciones[0]] : menciones
    const [anio, mes, diaHoy] = fechaEcuador(ahora).split('-')
    const diaProgramado = primera.dia ?? segunda.dia ?? Number(diaHoy)
    const diaReal = segunda.dia ?? diaProgramado
    const fecha = (dia, m) => {
        const iso = `${anio}-${mes}-${String(dia).padStart(2, '0')}`
        const valida = !Number.isNaN(Date.parse(iso)) && new Date(iso).toISOString().slice(0, 10) === iso
        return valida ? combinarFechaHora(iso, `${String(m.hora).padStart(2, '0')}:${String(m.minuto).padStart(2, '0')}`) : null
    }
    const programada = fecha(diaProgramado, primera)
    let real = fecha(diaReal, segunda)
    if (!programada || !real) return null
    // "el 30 a las 17 ... el 2 a las 9": el dia real es del mes siguiente
    if (segunda.dia !== null && real < programada && segunda.dia < diaProgramado) {
        const siguiente = new Date(programada.getTime())
        siguiente.setUTCMonth(siguiente.getUTCMonth() + 1, 1)
        const [a2, m2] = fechaEcuador(siguiente).split('-')
        real = combinarFechaHora(`${a2}-${m2}-${String(diaReal).padStart(2, '0')}`, `${String(segunda.hora).padStart(2, '0')}:${String(segunda.minuto).padStart(2, '0')}`)
    }
    return {programada, real, mismoDia: diaProgramado === diaReal, dia: diaProgramado}
}

// recurso del catalogo mencionado por su nombre en el mensaje (el nombre mas largo que aparece completo)
const recursoMencionado = (mensaje, recursos = []) => {
    const texto = ` ${palabras(mensaje).join(' ')} `
    return recursos
        .filter(r => r?.nombre && palabras(r.nombre).length && texto.includes(` ${palabras(r.nombre).join(' ')} `))
        .sort((a, b) => b.nombre.length - a.nombre.length)[0] ?? null
}

const reglaPenalizaciones = () => {
    const t = tarifas()
    return `Por atraso: ${t.atrasoPorDia} % del precio x días de atraso (cada día o fracción, tope ${t.tope} %). `
        + `Si el préstamo es del mismo día (retiro y devolución el mismo día): ${t.atrasoPorHora} % del precio x horas de atraso (cada hora o fracción, tope ${t.atrasoPorDia} % el primer día; desde 24 horas se cobra por día). `
        + `Daño o incompleto: ${t.danio} % del precio. Pérdida: ${t.perdida} %. Si coinciden con atraso, sus penalizaciones se suman y no tienen un tope conjunto. El precio es por unidad: se multiplica por la cantidad que pediste.`
}

/**
 * Respuesta a "¿cuánto pagaría si devuelvo tarde?" con la fórmula paso a paso (valores de tarifas(), nunca escritos a mano).
 * @param {string} mensaje
 * @param {{recursos?: Array<{nombre, precio}>, vencidos?: Array<{recurso: {nombre, precio}, fechaRetiro, fechaDevolucion, cantidad}>, ahora?: Date}} datos
 *        vencidos: prestamos entregados y vencidos del estudiante con sesion (lo que lleva acumulado hoy)
 * @returns {{tipo, respuesta, enlaces, recomendaciones, preguntaFrecuente, seguro} | null}
 */
const responderCalculoPenalizacion = (mensaje, {recursos = [], vencidos = [], ahora = new Date()} = {}) => {
    if (!esPreguntaCalculoPenalizacion(mensaje)) return null
    const t = tarifas()
    const recurso = recursoMencionado(mensaje, recursos)
    const precio = Number(recurso?.precio) > 0 ? Number(recurso.precio) : null
    const precioEjemplo = precio ?? 100
    const nombreEjemplo = precio ? `${recurso.nombre} ($${precio.toFixed(2)})` : 'un recurso de $100.00'
    const partes = []
    const horas = interpretarHoras(mensaje, ahora)
    if (horas) {
        const porHora = calcularPenalizacionAtraso({fechaRetiro: horas.mismoDia ? horas.programada : null, fechaDevolucion: horas.programada, fechaReal: horas.real, precio: precioEjemplo})
        if (porHora.unidades === 0) {
            partes.push('Según esas horas lo devolviste a tiempo: no hay penalización por atraso.')
        } else if (horas.mismoDia && porHora.tipoCalculo === 'hora') {
            const porDia = calcularPenalizacionAtraso({fechaDevolucion: horas.programada, fechaReal: horas.real, precio: precioEjemplo})
            partes.push(`Si el préstamo era del mismo día (retiro y devolución el ${horas.dia}), el atraso es de ${porHora.horas} hora(s) y se cobra por hora: `
                + `${porHora.formula} (${nombreEjemplo}). `
                + `Si el préstamo era de varios días, se cobra por día: ${porDia.formula}.`)
        } else {
            partes.push(`El atraso es de ${porHora.dias} día(s) y se cobra por día (${nombreEjemplo}): ${porHora.formula}.`)
        }
        if (!precio) partes.push('Con el precio real del recurso el monto cambia: lo ves en su ficha.')
    } else {
        const ejemploDia = calcularPenalizacionAtraso({fechaDevolucion: combinarFechaHora('2026-01-06', '11:00'), fechaReal: combinarFechaHora('2026-01-08', '11:00'), precio: precioEjemplo})
        const ejemploHora = calcularPenalizacionAtraso({fechaRetiro: combinarFechaHora('2026-01-06', '08:00'), fechaDevolucion: combinarFechaHora('2026-01-06', '11:00'), fechaReal: combinarFechaHora('2026-01-06', '13:00'), precio: precioEjemplo})
        partes.push(`Ejemplo con ${nombreEjemplo}: 2 días tarde -> ${ejemploDia.formula}; en un préstamo del mismo día, 2 horas tarde -> ${ejemploHora.formula}.`)
        if (!horas && /\d/.test(mensaje)) partes.push('No pude interpretar las fechas: escríbeme, por ejemplo, "debía devolverlo el 26 a las 11:00 y lo devolví el 26 a las 13:00".')
    }
    const acumulados = vencidos.map(v => {
        const r = calcularPenalizacionAtraso({fechaRetiro: v.fechaRetiro, fechaDevolucion: v.fechaDevolucion, fechaReal: ahora, precio: v.recurso?.precio, cantidad: v.cantidad})
        const tiempo = r.tipoCalculo === 'hora' ? `${r.horas} hora(s)` : `${r.dias} día(s)`
        return Number(v.recurso?.precio) > 0
            ? `${v.recurso?.nombre ?? 'Tu recurso'} lleva ${tiempo} de atraso: hoy acumulas ${r.formula.split('= ').at(-1)} (${r.formula})`
            : `${v.recurso?.nombre ?? 'Tu recurso'} lleva ${tiempo} de atraso (el recurso no tiene precio registrado)`
    })
    if (acumulados.length) partes.push(`Tus préstamos vencidos: ${acumulados.join('; ')}. Devuélvelos cuanto antes para que no siga aumentando.`)
    return {
        tipo: 'ayuda',
        respuesta: `${reglaPenalizaciones()} ${partes.join(' ')}`.replace(/\s+/g, ' ').trim(),
        enlaces: [{texto: 'Mis penalizaciones', ruta: '/penalizaciones'}, {texto: 'Mis solicitudes', ruta: '/solicitudes'}],
        recomendaciones: [],
        preguntaFrecuente: 'calculo_penalizacion',
        seguro: true,
        // tarifas usadas (para pruebas y para Gemini)
        tarifas: t
    }
}

// el usuario pregunta cuantas solicitudes o recursos puede pedir (p. ej. "puedo pedir 4 recursos para hoy y otro para manana")
const SENALES_SOLICITUDES = ['cuant solicitud', 'cuant recurs pued', 'cuant prest pued', 'cuant pued ped', 'cuant pued solicit', 'cuant pued reserv',
    'cuant mas pued', 'maxim solicitud', 'limit solicitud', 'solicitudes activ', 'pued ped recursos$', 'pued solicit recursos$', 'pued reserv recursos$',
    'varios recurs', 'mas de un recurs', 'a la vez', 'al mismo tiempo']

const esPreguntaSolicitudes = (mensaje) => tieneSenal(SENALES_SOLICITUDES, mensaje)

/**
 * Respuesta a "¿cuántas solicitudes puedo hacer?".
 * @param {string} mensaje
 * @param {number | null} activas  solicitudes pendientes, aprobadas o entregadas del estudiante; null sin sesion de estudiante
 * @returns {{tipo, respuesta, enlaces, recomendaciones, preguntaFrecuente, seguro} | null}  null si el mensaje no pregunta por esto
 */
const responderSolicitudesActivas = (mensaje, activas) => {
    if (!esPreguntaSolicitudes(mensaje)) return null
    const general = PREGUNTAS_FRECUENTES.find(p => p.id === 'maximo_solicitudes')
    const respuesta = (texto, enlaces) => ({tipo: 'ayuda', respuesta: texto, enlaces, recomendaciones: [], preguntaFrecuente: 'maximo_solicitudes', seguro: true})
    if (activas === null || activas === undefined) {
        return respuesta(`${general.respuesta} Inicia sesión para ver cuántas te quedan.`, [{texto: 'Iniciar sesión', ruta: '/login'}])
    }
    const maximo = maxSolicitudesActivas()
    const usadas = Math.max(0, Number(activas) || 0)
    const quedan = Math.max(0, maximo - usadas)
    const detalle = quedan > 0
        ? ' Cada solicitud puede ser para hoy o para otro día: lo que cuenta es cuántas tienes activas al mismo tiempo (en revisión, aprobadas o en préstamo). '
            + 'Recuerda que con saldos pendientes, en revisión o parcialmente pagados no puedes solicitar.'
        : ' Llegaste al máximo: cancela una solicitud pendiente, espera la respuesta de la asociación o devuelve un recurso antes de pedir otro.'
    return respuesta(`Tienes ${usadas} de ${maximo} solicitudes activas; puedes pedir ${quedan} recurso(s) mas.${detalle}`,
        [{texto: 'Mis solicitudes', ruta: '/solicitudes'}, {texto: 'Ver recursos', ruta: '/#recursos'}])
}

export {TIPOS_RESPUESTA, PREGUNTAS_FRECUENTES, RESPUESTA_FUERA_DE_TEMA, buscarPreguntaFrecuente, responderLocal, esPreguntaDeuda, responderDeuda,
    esPreguntaSolicitudes, responderSolicitudesActivas, esPreguntaCalculoPenalizacion, responderCalculoPenalizacion, interpretarHoras, reglaPenalizaciones}
