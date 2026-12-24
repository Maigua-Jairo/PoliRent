import { useCallback, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import ImagenRecurso from '../components/recursos/ImagenRecurso.jsx'
import EtiquetaPrestamo from '../components/prestamos/EtiquetaPrestamo.jsx'
import DialogoCancelarPrestamo from '../components/prestamos/DialogoCancelarPrestamo.jsx'
import {
  botonPanel,
  Esqueleto,
  subtituloPaginaPanel,
  tarjetaPanel,
  tituloPaginaPanel,
  tituloSeccionPanel,
} from '../components/dashboard/comunes.jsx'
import { iconos } from '../components/layout/iconos.jsx'
import useMisPrestamos from '../hooks/useMisPrestamos.js'
import {
  codigoRecurso,
  diasRestantes,
  formatearFecha,
  formatearFechaHora,
  enCurso,
  INFO_ENTREGA,
  INSTRUCCIONES_DEVOLUCION,
  INSTRUCCIONES_RETIRO,
  puedeCancelar,
} from '../utils/prestamos.js'

const btnCancelar =
  'inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-300 px-6 py-3 font-semibold text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:border-red-500/40 dark:text-red-400 dark:hover:bg-red-500/10'

const ETIQUETAS_CONDICION = {
  bueno: 'Bueno',
  danado: 'Dañado',
  incompleto: 'Incompleto',
  perdido: 'Perdido',
}

const etiquetaCondicion = (condicion) => ETIQUETAS_CONDICION[condicion] ?? 'Pendiente de registro'
const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

function Fila({ etiqueta, children }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 text-sm">
      <dt className="text-slate-500 dark:text-slate-400">{etiqueta}</dt>
      <dd className="text-right font-medium text-slate-800 dark:text-slate-100">{children}</dd>
    </div>
  )
}

function DatoEntrega({ icono, etiqueta, valor }) {
  return (
    <li className="flex items-start gap-4">
      <Icon size={22} className="mt-0.5 shrink-0 text-polirent-cyan">{icono}</Icon>
      <span className="text-sm">
        {etiqueta && <span className="block text-slate-500 dark:text-slate-400">{etiqueta}</span>}
        <span className="font-medium text-slate-800 dark:text-slate-100">{valor}</span>
      </span>
    </li>
  )
}

const textoDias = (dias) => {
  if (dias > 1) return `${dias} días`
  if (dias === 1) return '1 día'
  if (dias === 0) return 'Vence hoy'
  return `Vencido hace ${Math.abs(dias)} ${Math.abs(dias) === 1 ? 'día' : 'días'}`
}

/* ---------- Pasos para retirar (aprobada) o devolver (en préstamo) el recurso ---------- */
function Instrucciones({ prestamo }) {
  const devolucion = prestamo.estado === 'entregado'
  return (
    <section aria-labelledby="titulo-instrucciones" className="rounded-xl bg-polirent-cyan/5 p-5 ring-1 ring-polirent-cyan/20">
      <h2 id="titulo-instrucciones" className={tituloSeccionPanel}>
        Instrucciones de {devolucion ? 'devolución' : 'retiro'}
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
        {(devolucion ? INSTRUCCIONES_DEVOLUCION : INSTRUCCIONES_RETIRO).map((paso) => (
          <li key={paso}>{paso}</li>
        ))}
      </ol>
    </section>
  )
}

/* ---------- Detalle de una solicitud del estudiante (HU-007) ---------- */
export default function DetallePrestamo() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { cargando, error, prestamos, ahora, recargar } = useMisPrestamos()
  const [verInstrucciones, setVerInstrucciones] = useState(false)
  const [aCancelar, setACancelar] = useState(null)
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: '' })
  const cerrarDialogo = useCallback(() => setACancelar(null), [])

  const prestamo = prestamos.find((p) => p._id === id)
  const migas = (
    <nav aria-label="Ruta de navegación" className="flex items-center gap-2 text-sm">
      <Link to="/solicitudes" className="font-semibold text-polirent-deep hover:text-polirent-cyan hover:underline dark:text-slate-400">
        Mis solicitudes
      </Link>
      <Icon size={14} className="text-slate-400">{iconos.derecha}</Icon>
      <span className="font-semibold text-polirent-cyan" aria-current="page">
        Detalle
      </span>
    </nav>
  )

  if (cargando) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        {migas}
        <Esqueleto className="h-96" />
      </div>
    )
  }

  if (!prestamo) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        {migas}
        <Alerta>{error || 'No encontramos esta solicitud.'}</Alerta>
        <button type="button" onClick={() => navigate('/solicitudes')} className="text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
          Volver a mis solicitudes
        </button>
      </div>
    )
  }

  const recurso = prestamo.recurso ?? { nombre: 'Recurso eliminado' }

  return (
    <div className="mx-auto max-w-3xl space-y-4 motion-safe:animate-aparecer">
      {migas}
      <header>
        <h1 className={tituloPaginaPanel}>Detalle del préstamo</h1>
        <p className={subtituloPaginaPanel}>Este módulo te permite consultar la programación, estado y movimientos de tu solicitud.</p>
      </header>
      <Alerta tipo={aviso.tipo}>{aviso.texto}</Alerta>

      <article className={`${tarjetaPanel} space-y-6 p-5 sm:p-6`}>
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <ImagenRecurso recurso={recurso} tamanoIcono={36} className="h-28 w-36 shrink-0 rounded-xl" />
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-polirent-cyan">{recurso.nombre}</h2>
            {recurso._id && <p className="text-sm text-slate-500 dark:text-slate-400">Código: {codigoRecurso(recurso)}</p>}
            <EtiquetaPrestamo estado={prestamo.estado} className="mt-2" />
          </div>
        </header>

        <section aria-labelledby="titulo-info-prestamo" className="border-t border-slate-100 pt-5 dark:border-slate-800">
          <h3 id="titulo-info-prestamo" className={tituloSeccionPanel}>
            Información del préstamo
          </h3>
          <dl className="mt-2">
            <Fila etiqueta="Fecha de solicitud">{formatearFecha(prestamo.createdAt)}</Fila>
            <Fila etiqueta="Precio de reposición">
              {Number(recurso.precio) > 0 ? formatearMoneda(recurso.precio) : 'Sin precio registrado'}
            </Fila>
            {(prestamo.fechaEntregaReal || prestamo.fechaEntrega) && (
              <Fila etiqueta="Fecha de préstamo">{formatearFecha(prestamo.fechaEntregaReal ?? prestamo.fechaEntrega)}</Fila>
            )}
            {(prestamo.fechaRetiroProgramada ?? prestamo.fechaEntregaProgramada) && (
              <Fila etiqueta="Retiro programado">
                {formatearFechaHora(prestamo.fechaRetiroProgramada ?? prestamo.fechaEntregaProgramada)}
              </Fila>
            )}
            <Fila etiqueta="Fecha de devolución">{formatearFecha(prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion)}</Fila>
            {prestamo.fechaDevolucionReal && <Fila etiqueta="Devuelto el">{formatearFecha(prestamo.fechaDevolucionReal)}</Fila>}
            {enCurso(prestamo) && (
              <Fila etiqueta="Días restantes">
                {textoDias(diasRestantes(prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion, ahora))}
              </Fila>
            )}
            {(prestamo.motivoPrestamo ?? prestamo.motivo) && (
              <Fila etiqueta="Motivo">{prestamo.motivoPrestamo ?? prestamo.motivo}</Fila>
            )}
            {prestamo.estado === 'rechazado' && <Fila etiqueta="Motivo del rechazo">{prestamo.motivoRechazo || 'Sin detalle'}</Fila>}
          </dl>
        </section>

        <section aria-labelledby="titulo-info-entrega" className="border-t border-slate-100 pt-5 dark:border-slate-800">
          <h3 id="titulo-info-entrega" className={tituloSeccionPanel}>
            Información de entrega y devolución
          </h3>
          <ul className="mt-4 space-y-4">
            <DatoEntrega icono={iconos.ubicacion} valor={`Retiro en ${INFO_ENTREGA.ubicacion}`} />
            <DatoEntrega icono={iconos.reloj} etiqueta="Horario de atención" valor={INFO_ENTREGA.horario} />
            <DatoEntrega
              icono={iconos.cuenta}
              etiqueta="Entregado por"
              valor={prestamo.entrega?.entregadoPor ?? prestamo.entrega?.responsableNombre ?? 'Se registrará al momento de retirar el recurso.'}
            />
            <DatoEntrega
              icono={iconos.recursos}
              etiqueta="Condición al recibir"
              valor={etiquetaCondicion(prestamo.entrega?.condicion)}
            />
            {prestamo.entrega?.observaciones && (
              <DatoEntrega icono={iconos.historial} etiqueta="Observaciones de entrega" valor={prestamo.entrega.observaciones} />
            )}
            {prestamo.entrega?.evidencia?.url && (
              <DatoEntrega
                icono={iconos.ojo}
                etiqueta="Evidencia de entrega"
                valor={<a href={prestamo.entrega.evidencia.url} target="_blank" rel="noreferrer" className="text-polirent-deep underline dark:text-polirent-cyan">Ver foto</a>}
              />
            )}
            {prestamo.devolucion && (
              <>
                <DatoEntrega
                  icono={iconos.cuenta}
                  etiqueta="Recibido por"
                  valor={prestamo.devolucion.recibidoPor ?? prestamo.devolucion.responsableNombre}
                />
                <DatoEntrega icono={iconos.recursos} etiqueta="Condición al devolver" valor={etiquetaCondicion(prestamo.devolucion.condicion)} />
                {prestamo.devolucion.observaciones && (
                  <DatoEntrega icono={iconos.historial} etiqueta="Observaciones de devolución" valor={prestamo.devolucion.observaciones} />
                )}
                {prestamo.devolucion.evidencia?.url && (
                  <DatoEntrega
                    icono={iconos.ojo}
                    etiqueta="Evidencia de devolución"
                    valor={<a href={prestamo.devolucion.evidencia.url} target="_blank" rel="noreferrer" className="text-polirent-deep underline dark:text-polirent-cyan">Ver foto</a>}
                  />
                )}
              </>
            )}
          </ul>
        </section>

        {verInstrucciones && enCurso(prestamo) && <Instrucciones prestamo={prestamo} />}

        {(enCurso(prestamo) || puedeCancelar(prestamo)) && (
          <div className="grid gap-3 sm:grid-cols-2">
            {enCurso(prestamo) && (
              <button type="button" onClick={() => setVerInstrucciones((v) => !v)} aria-expanded={verInstrucciones} className={`${botonPanel} w-full`}>
                {verInstrucciones ? 'Ocultar instrucciones' : 'Ver instrucciones'}
              </button>
            )}
            {puedeCancelar(prestamo) && (
              <button type="button" onClick={() => setACancelar(prestamo)} className={`${btnCancelar} sm:col-start-2`}>
                Cancelar préstamo
              </button>
            )}
          </div>
        )}

        {recurso._id && (
          <Link to={`/recursos/${recurso._id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
            Ver ficha del recurso <Icon size={14}>{iconos.flecha}</Icon>
          </Link>
        )}
      </article>

      <DialogoCancelarPrestamo
        prestamo={aCancelar}
        onCerrar={cerrarDialogo}
        onResultado={({ tipo, texto }) => {
          setAviso({ tipo, texto })
          if (tipo === 'exito') {
            setVerInstrucciones(false)
            recargar()
          }
        }}
      />
    </div>
  )
}
