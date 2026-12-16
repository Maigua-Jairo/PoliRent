# Pruebas manuales en Swagger

Guía para probar a mano la revisión de pérdidas, avisos de pago y verificación de correo. Las pruebas automáticas (`npm test`) ya cubren lo mismo con datos simulados; esta guía es para verlo funcionar con la base de datos real.

## Preparación

1. `npm run dev` en `backend/` y abre `http://localhost:4000/api-docs`.
2. En `backend/.env` (local, no se sube):
   - Para recibir correos: `BREVO_API_KEY` y `CORREO_REMITENTE` (remitente verificado en Brevo > Senders) o las variables `SMTP_*`.
   - `BACKEND_PUBLIC_URL=http://localhost:4000` para que el enlace de verificación apunte a tu backend.
   - Para no esperar horas reales en las pruebas de atraso puedes poner `VALIDAR_HORARIO=false`. Los fines de semana se prueban con `VALIDAR_FINES_DE_SEMANA=true` (valor por defecto).
3. Usa fechas de **lunes a viernes** posteriores a hoy. En los ejemplos, `2026-12-14` es un lunes; cámbialo por el próximo día hábil.
4. Para las rutas con candado: `POST /api/login`, copia el `token` y pégalo en **Authorize** (`Bearer` lo agrega Swagger).

## 1. Registro y verificación del correo

1. `POST /api/registro`:
   ```json
   {
     "nombres": "Ana",
     "apellidos": "Mora",
     "cedula": "1710034065",
     "correo": "ana.mora@epn.edu.ec",
     "telefono": "0991234567",
     "facultad": "ESFOT",
     "password": "Clave1234"
   }
   ```
   Esperado con proveedor de correo: 201 `Cuenta creada. Revisa tu correo institucional para verificarla`. Sin proveedor (o con `VERIFICAR_CORREO=false`) la cuenta nace verificada y el mensaje es el de siempre.
2. `POST /api/login` con ese correo y contraseña → **403** `Verifica tu correo: te enviamos un enlace de verificacion`.
3. Abre el enlace del correo (`/api/auth/verificar-correo?token=...`) en el navegador: se ve la página `Cuenta verificada. Ya puedes iniciar sesion` con un botón para ir al login. Abrirlo otra vez muestra `El enlace no es valido o ya expiro...` (es de un solo uso).
4. `POST /api/login` otra vez → 200 con `token` y `emailVerificado: true`.
5. Reenvío: `POST /api/auth/reenviar-verificacion` con `{"correo": "ana.mora@epn.edu.ec"}` siempre responde 200 `Si el correo esta registrado y sin verificar, enviaremos un nuevo enlace`. Si lo pides dos veces en menos de 60 s, solo se envía un correo.

## 2. Escenario del revisor: esfero de $5.00

Como administrador, crea el recurso (`POST /api/recursos`, multipart):

| Campo | Valor |
|---|---|
| `nombre` | `Esfero de prueba` |
| `categoria` | `academico` |
| `descripcion` | `Esfero azul para las pruebas` |
| `precio` | `5` |
| `cantidad` | `1` |

Como estudiante, solicita un préstamo de hoy para hoy (`POST /api/prestamos`), por ejemplo de 13:00 a 14:00:

```json
{
  "recursoId": "<_id del esfero>",
  "fechaRetiro": "2026-12-14",
  "horaRetiro": "13:00",
  "fechaDevolucion": "2026-12-14",
  "horaDevolucion": "14:00",
  "motivoPrestamo": "Firmar actas de la asociacion",
  "aceptaTerminos": true,
  "docenteReferencia": {"nombre": "Carlos Vega", "correo": "carlos.vega@epn.edu.ec"}
}
```

Como administrador: `PUT /api/prestamos/{id}/aprobar`, luego `PUT /api/prestamos/{id}/entregar` (multipart: `responsable`, `observaciones` y la foto `evidencia`) y por último `PUT /api/prestamos/{id}/devolver` (multipart: `responsable`, `observaciones`, `evidencia` y `condicion`). Repite el préstamo para cada caso:

| Caso | Devolución | `condicion` | Penalización esperada |
|---|---|---|---|
| 1 | 15:00 (1 hora tarde) | `bueno` | atraso 2 % x 1 h = **$0.10** |
| 2 | 14:00 | `danado` | daño 20 % = **$1.00** |
| 3 | 14:00 | `incompleto` | 20 % = **$1.00** |
| 4 | 14:00 | `perdido` | pérdida 100 % = **$5.00** |

Si la devolución es tarde y además hay daño o pérdida, los dos montos se suman (el tope del 100 % es solo del atraso).

Después de cada caso:

- El estudiante recibe la notificación con el total y no puede solicitar otro recurso: `POST /api/prestamos` → 400 `Tienes penalizaciones pendientes por $X. Debes realizar el pago antes de solicitar otro recurso`.
- Al pagar (`PUT /api/penalizaciones/{id}/pagar`) o anular la penalización, vuelve a poder solicitar.
- En el caso 4 el esfero queda con `cantidad: 0`, `cantidadPerdida: 1` y en `mantenimiento`.

## 3. Pérdida de una unidad de un recurso con varias

1. Crea un recurso con `precio` `5` y `cantidad` `3`.
2. Presta 1 unidad (`"cantidad": 1` en la solicitud), apruébala, entrégala y devuélvela con `condicion` `perdido`.
3. Esperado:
   - penalización de $5.00;
   - en la respuesta, `recurso.cantidad: 2`, `recurso.cantidadPerdida: 1` y `devolucion.cantidadPerdida: 1`;
   - el recurso sigue `disponible`, porque quedan unidades.
4. `GET /api/recursos/{id}` → `cantidad: 2`. `GET /api/metricas` → `recursos.perdidos` incluye la unidad y `recursosParaReponer` muestra el recurso con la razón `perdido` y `unidadesPerdidas: 1`.
5. `GET /api/reportes/recursos?formato=csv` → columnas `Unidades` y `Unidades perdidas` al final.

## 4. Comprobante de pago y aviso al administrador

1. Como estudiante con una penalización pendiente: `PUT /api/penalizaciones/{id}/comprobante` (multipart):
   - `comprobante`: foto JPG/PNG/WEBP ≤ 2 MB;
   - `referencia`: `TRX-004512`;
   - `metodoPago`: `transferencia`.
2. Esperado:
   - la penalización pasa a `en_revision`;
   - cada administrador recibe la notificación (`GET /api/notificaciones`) y, con proveedor de correo, un correo con monto, recurso y referencia: `Ana Mora envio el comprobante de pago de $5.00 (Esfero de prueba). Revisalo para habilitar sus prestamos`.
3. Mientras está en revisión, el estudiante sigue bloqueado para solicitar.
4. Rechazo: `PUT /api/penalizaciones/{id}/rechazar-comprobante` con `{"motivoRechazoComprobante": "La imagen no se lee"}`. Vuelve a `pendiente` y el estudiante recibe el motivo en el sistema y por correo.

## 5. Pago confirmado y solicitudes habilitadas

1. Como administrador: `PUT /api/penalizaciones/{id}/pagar`.
2. El estudiante recibe uno de estos avisos (sistema y correo):
   - si ya no debe nada: `Tu pago de $5.00 fue confirmado. Ya puedes solicitar nuevos prestamos`;
   - si aún debe: `Tu pago fue confirmado. Aun tienes $Y pendientes`.
3. Sin deuda, `POST /api/prestamos` vuelve a aceptar solicitudes.

## 6. Asistente

Envía `POST /api/asistente` con `{"mensaje": "..."}`. Las preguntas sobre la cuenta del estudiante necesitan su token.

| Mensaje | Sesión | Respuesta esperada (resumen) |
|---|---|---|
| `cuanto deberia pagar si devuelvo 2 horas tarde` | cualquiera | `Son 2 horas de atraso: 2 % x 2 = 4 % del precio...` con un ejemplo, en pocas líneas |
| `como se calculan las penalizaciones` | cualquiera | Tarifas (atraso 5 %/día, 2 %/hora en préstamos de hoy para hoy, daño 20 %, pérdida 100 %) y un ejemplo |
| `cuantas penalizaciones tengo` | estudiante | Cantidad, total y detalle por recurso y tipo; lo que está en revisión; si puede solicitar otro recurso |
| `cuanto debo` | estudiante sin deuda | `No tienes penalizaciones pendientes.` |
| `cuantas penalizaciones tengo` | sin sesión | `Para consultar tus penalizaciones inicia sesión con tu cuenta de estudiante.` |

## 7. Fines de semana

Con `VALIDAR_FINES_DE_SEMANA=true`, solicita un préstamo con `fechaRetiro` o `fechaDevolucion` en sábado o domingo (por ejemplo `2026-12-12`). En los dos casos el mensaje es el mismo: 400 `No se atiende los fines de semana; elige un dia de lunes a viernes`.

Registrar una entrega o devolución en fin de semana responde 400 `No se atiende los fines de semana`, salvo una devolución con `perdido`.
