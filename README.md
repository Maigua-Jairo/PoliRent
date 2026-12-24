# PoliRent

Sistema web para la gestión y recomendación inteligente de recursos (técnicos, académicos y recreativos) de las asociaciones de estudiantes de la Escuela Politécnica Nacional.

| Carpeta | Componente | Stack | Despliegue |
|---|---|---|---|
| [`backend/`](backend) | API REST | Node.js, Express, MongoDB (Mongoose), JWT, Cloudinary | Render (Web Service) |
| [`frontend/`](frontend) | SPA | React, Vite, Tailwind CSS, Zustand, React Hook Form, Axios | Render (Static Site) |

## Puesta en marcha local

Requisitos: Node.js 20 o superior y una base de MongoDB (Atlas o local).

```sh
# Backend (http://localhost:4000)
cd backend
cp .env.example .env    # completar MONGODB_URI y JWT_SECRET
npm install
npm run dev

# Frontend (http://localhost:5173), en otra terminal
cd frontend
cp .env.example .env    # VITE_API_URL=http://localhost:4000
npm install
npm run dev
```

## Pruebas

```sh
cd backend && npm test     # Jest + Supertest (no requiere base de datos)
cd frontend && npm test    # Vitest + Testing Library
```

## Variables de entorno

Las variables del **backend** son secretas y solo se configuran en el servicio del backend (ver [`backend/.env.example`](backend/.env.example)). El **frontend** solo usa `VITE_API_URL`; todo lo que empieza con `VITE_` queda incrustado en el JavaScript público, así que nunca debe contener secretos.

| Variable | Backend | Frontend |
|---|---|---|
| `NODE_ENV` (`production` en Render) | ✅ | — |
| `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN` | ✅ | — |
| `FRONTEND_URL` (origen permitido por CORS) | ✅ | — |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | ✅ | — |
| `GEMINI_API_KEY` (opcional; sin ella se usa el asistente local) | ✅ | — |
| `GEMINI_MODEL`, `GEMINI_TIMEOUT_MS` (opcionales) | ✅ | — |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` (correo de recuperación y de notificaciones) | ✅ | — |
| `NOTIFICAR_POR_CORREO` (true): las notificaciones importantes también se envían por correo (requiere un proveedor de correo) | ✅ | — |
| `CORREO_PROVIDER` (auto): `auto` (Brevo si hay `BREVO_API_KEY`, si no SMTP), `brevo` o `smtp` | ✅ | — |
| `BREVO_API_KEY`, `CORREO_REMITENTE`, `CORREO_REMITENTE_NOMBRE` (PoliRent): correo por la API HTTP de Brevo (funciona en Render gratuito) | ✅ | — |
| `CORREO_LOGO_URL` (opcional): imagen http(s) del logo en la cabecera de los correos; sin ella se escribe "PoliRent" | ✅ | — |
| `VERIFICAR_CORREO` (true): exige verificar el correo al registrarse (solo si hay proveedor de correo) | ✅ | — |
| `BACKEND_PUBLIC_URL` (en desarrollo `http://localhost:4000`): URL pública del backend para el enlace de verificación | ✅ | — |
| `VERIFICACION_HORAS` (24), `VERIFICACION_ESPERA_SEG` (60): validez del enlace y espera mínima entre reenvíos | ✅ | — |
| `INSTITUTIONAL_EMAIL_DOMAIN` | ✅ | — |
| `PENALIZACION_ATRASO_DIA` (5), `PENALIZACION_DANIO` (20), `PENALIZACION_PERDIDA` (100): penalizaciones en % del precio del recurso (por unidad) | ✅ | — |
| `PENALIZACION_ATRASO_HORA` (2): % del precio por hora de atraso en préstamos del mismo día (tope: `PENALIZACION_ATRASO_DIA`) | ✅ | — |
| `HORARIO_INICIO` (07:00), `HORARIO_FIN` (18:00), `VALIDAR_HORARIO` (true): horario de retiro y devolución, hora de Ecuador | ✅ | — |
| `VALIDAR_FINES_DE_SEMANA` (true): no se programa, entrega ni recibe en sábado o domingo | ✅ | — |
| `MAX_CANTIDAD_POR_SOLICITUD` (10), `MAX_CANTIDAD_RECURSO` (1000): unidades por solicitud y por recurso | ✅ | — |
| `MOTIVO_CANCELACION_MIN` (10), `MOTIVO_CANCELACION_MAX` (200): longitud del motivo al cancelar una solicitud | ✅ | — |
| `MAX_SOLICITUDES_ACTIVAS` (5): solicitudes pendientes, aprobadas o entregadas que un estudiante puede tener a la vez | ✅ | — |
| `MOTIVO_RECHAZO_MIN` (30), `MOTIVO_RECHAZO_MAX` (200): longitud del motivo al rechazar una solicitud | ✅ | — |
| `ENTREGA_TOLERANCIA_MIN` (30): minutos antes de la hora de retiro en los que ya se puede entregar | ✅ | — |
| `RESERVA_MAX_DIAS_ANTICIPACION` (30): días máximos de anticipación del retiro | ✅ | — |
| `RECORDATORIO_HORAS_ANTES` (24,1), `RECORDATORIO_INTERVALO_MIN` (15): recordatorios automáticos de devolución | ✅ | — |
| `VITE_API_URL` | — | ✅ |

## Despliegue en Render

- **Backend** (Web Service): raíz `backend`, build `npm install`, start `npm start`.
- **Correo**: el plan gratuito de Render bloquea los puertos SMTP salientes (25, 465 y 587), así que con `SMTP_*` el correo puede no salir en producción (se registra el error en consola y la acción sigue normalmente). En producción usa **Brevo** (API HTTP):
  1. Crea la clave en Brevo > **SMTP & API** > **API Keys** > *Generate a new API key* y guárdala en `BREVO_API_KEY` (solo en Render, nunca en el repositorio).
  2. Verifica el remitente en Brevo > **Senders** (*Add a sender* y confirma el correo que llega) y pon ese correo en `CORREO_REMITENTE`; Brevo rechaza remitentes sin verificar.
  3. Pon `BACKEND_PUBLIC_URL` con la URL pública del backend para que el enlace de verificación funcione.
- **Frontend** (Static Site): raíz `frontend`, build `npm install && npm run build`, carpeta publicada `dist`. Agregar la regla *Rewrite* `/*` → `/index.html` para que las rutas de React (`/perfil`, `/login`, …) funcionen al recargar la página.

## Administradores

El registro público siempre crea cuentas con rol `estudiante` (ningún endpoint crea administradores). El sistema trabaja con un único administrador, que también elige su facultad desde su perfil (`GET /api/facultades`). Para convertir una cuenta en administrador, cambia su campo `rol` a `administrador` directamente en la colección `usuarios` de MongoDB. En **Recursos y usuarios**, el administrador puede consultar las cuentas (`GET /api/usuarios`, con filtro opcional por rol) y eliminar estudiantes (`DELETE /api/usuarios/:id`); no existe una acción de bloqueo reversible y no se puede eliminar a un administrador ni a un estudiante con un recurso sin devolver.
