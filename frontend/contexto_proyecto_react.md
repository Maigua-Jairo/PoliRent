# Contexto Completo del Proyecto React + Vite + Tailwind CSS


================================================

ARCHIVO: .gitignore
================================================

# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
.env


================================================

ARCHIVO: .oxlintrc.json
================================================

{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "oxc"],
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}


================================================

ARCHIVO: index.html
================================================

<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PoliRent – Préstamo de Recursos EPN</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>


================================================

ARCHIVO: package.json
================================================

{
  "name": "frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.3.3",
    "axios": "^1.20.0",
    "border-beam": "^1.4.1",
    "bot-avatars": "^0.2.2",
    "jspdf": "^4.2.1",
    "jspdf-autotable": "^5.0.9",
    "react": "^19.2.8",
    "react-dom": "^19.2.8",
    "react-hook-form": "^7.90.0",
    "react-router-dom": "^7.18.4",
    "tailwindcss": "^4.3.3",
    "thinking-orbs": "^0.3.2",
    "zustand": "^5.0.15"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^7.0.1",
    "@testing-library/react": "^16.3.3",
    "@testing-library/user-event": "^14.6.8",
    "@types/react": "^19.2.18",
    "@types/react-dom": "^19.2.7",
    "@vitejs/plugin-react": "^6.1.1",
    "jsdom": "^30.1.3",
    "oxlint": "^1.81.0",
    "vite": "^8.3.0",
    "vitest": "^5.0.5"
  }
}


================================================

ARCHIVO: public\favicon.svg
================================================

<svg xmlns="http://www.w3.org/2000/svg" width="48" height="46" fill="none" viewBox="0 0 48 46"><path fill="#863bff" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z" style="fill:#863bff;fill:color(display-p3 .5252 .23 1);fill-opacity:1"/><mask id="a" width="48" height="46" x="0" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#000" d="M25.842 44.938c-.664.844-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.183c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.498 0-3.579-1.842-3.579H1.133c-.92 0-1.456-1.04-.92-1.787L9.91.473c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.578 1.842 3.578h11.377c.943 0 1.473 1.088.89 1.832L25.843 44.94z" style="fill:#000;fill-opacity:1"/></mask><g mask="url(#a)"><g filter="url(#b)"><ellipse cx="5.508" cy="14.704" fill="#ede6ff" rx="5.508" ry="14.704" style="fill:#ede6ff;fill:color(display-p3 .9275 .9033 1);fill-opacity:1" transform="matrix(.00324 1 1 -.00324 -4.47 31.516)"/></g><g filter="url(#c)"><ellipse cx="10.399" cy="29.851" fill="#ede6ff" rx="10.399" ry="29.851" style="fill:#ede6ff;fill:color(display-p3 .9275 .9033 1);fill-opacity:1" transform="matrix(.00324 1 1 -.00324 -39.328 7.883)"/></g><g filter="url(#d)"><ellipse cx="5.508" cy="30.487" fill="#7e14ff" rx="5.508" ry="30.487" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.814 -25.913 -14.639)scale(1 -1)"/></g><g filter="url(#e)"><ellipse cx="5.508" cy="30.599" fill="#7e14ff" rx="5.508" ry="30.599" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.814 -32.644 -3.334)scale(1 -1)"/></g><g filter="url(#f)"><ellipse cx="5.508" cy="30.599" fill="#7e14ff" rx="5.508" ry="30.599" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="matrix(.00324 1 1 -.00324 -34.34 30.47)"/></g><g filter="url(#g)"><ellipse cx="14.072" cy="22.078" fill="#ede6ff" rx="14.072" ry="22.078" style="fill:#ede6ff;fill:color(display-p3 .9275 .9033 1);fill-opacity:1" transform="rotate(93.35 24.506 48.493)scale(-1 1)"/></g><g filter="url(#h)"><ellipse cx="3.47" cy="21.501" fill="#7e14ff" rx="3.47" ry="21.501" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.009 28.708 47.59)scale(-1 1)"/></g><g filter="url(#i)"><ellipse cx="3.47" cy="21.501" fill="#7e14ff" rx="3.47" ry="21.501" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.009 28.708 47.59)scale(-1 1)"/></g><g filter="url(#j)"><ellipse cx=".387" cy="8.972" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(39.51 .387 8.972)"/></g><g filter="url(#k)"><ellipse cx="47.523" cy="-6.092" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 47.523 -6.092)"/></g><g filter="url(#l)"><ellipse cx="41.412" cy="6.333" fill="#47bfff" rx="5.971" ry="9.665" style="fill:#47bfff;fill:color(display-p3 .2799 .748 1);fill-opacity:1" transform="rotate(37.892 41.412 6.333)"/></g><g filter="url(#m)"><ellipse cx="-1.879" cy="38.332" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 -1.88 38.332)"/></g><g filter="url(#n)"><ellipse cx="-1.879" cy="38.332" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 -1.88 38.332)"/></g><g filter="url(#o)"><ellipse cx="35.651" cy="29.907" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 35.651 29.907)"/></g><g filter="url(#p)"><ellipse cx="38.418" cy="32.4" fill="#47bfff" rx="5.971" ry="15.297" style="fill:#47bfff;fill:color(display-p3 .2799 .748 1);fill-opacity:1" transform="rotate(37.892 38.418 32.4)"/></g></g><defs><filter id="b" width="60.045" height="41.654" x="-19.77" y="16.149" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="7.659"/></filter><filter id="c" width="90.34" height="51.437" x="-54.613" y="-7.533" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="7.659"/></filter><filter id="d" width="79.355" height="29.4" x="-49.64" y="2.03" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="e" width="79.579" height="29.4" x="-45.045" y="20.029" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="f" width="79.579" height="29.4" x="-43.513" y="21.178" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="g" width="74.749" height="58.852" x="15.756" y="-17.901" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="7.659"/></filter><filter id="h" width="61.377" height="25.362" x="23.548" y="2.284" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="i" width="61.377" height="25.362" x="23.548" y="2.284" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="j" width="56.045" height="63.649" x="-27.636" y="-22.853" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="k" width="54.814" height="64.646" x="20.116" y="-38.415" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="l" width="33.541" height="35.313" x="24.641" y="-11.323" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="m" width="54.814" height="64.646" x="-29.286" y="6.009" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="n" width="54.814" height="64.646" x="-29.286" y="6.009" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="o" width="54.814" height="64.646" x="8.244" y="-2.416" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="p" width="39.409" height="43.623" x="18.713" y="10.588" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter></defs></svg>

================================================

ARCHIVO: src\api\axiosCliente.js
================================================

import axios from 'axios'
import { useAuthStore } from '../store/authStore.js'

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
})

axiosClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Un 401 en una petición autenticada significa que la sesión expiró o se cerró en otro dispositivo
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const conToken = Boolean(error.config?.headers?.Authorization)
    const ruta = error.config?.url?.split('?')[0]?.replace(/\/+$/, '')
    const esLogin = ruta?.endsWith('/api/login')
    if (error.response?.status === 401 && conToken && !esLogin) useAuthStore.getState().cerrarSesion()
    return Promise.reject(error)
  },
)

export default axiosClient


================================================

ARCHIVO: src\api\axiosCliente.test.js
================================================

import { beforeEach, describe, expect, test } from 'vitest'
import axiosClient from './axiosCliente.js'
import { useAuthStore } from '../store/authStore.js'

const rechazarRespuesta = axiosClient.interceptors.response.handlers[0].rejected

beforeEach(() => {
  useAuthStore.getState().cerrarSesion()
})

describe('interceptor de sesión', () => {
  test('no cierra la sesión por un 401 del login', async () => {
    useAuthStore.getState().iniciarSesion({
      token: 'token-anterior',
      usuario: { id: '1', rol: 'estudiante' },
    })
    const error = {
      config: { url: '/api/login', headers: { Authorization: 'Bearer token-anterior' } },
      response: { status: 401 },
    }

    await expect(rechazarRespuesta(error)).rejects.toBe(error)

    expect(useAuthStore.getState().token).toBe('token-anterior')
  })

  test('cierra la sesión por un 401 de una ruta autenticada', async () => {
    useAuthStore.getState().iniciarSesion({
      token: 'token-anterior',
      usuario: { id: '1', rol: 'estudiante' },
    })
    const error = {
      config: { url: '/api/perfil', headers: { Authorization: 'Bearer token-anterior' } },
      response: { status: 401 },
    }

    await expect(rechazarRespuesta(error)).rejects.toBe(error)

    expect(useAuthStore.getState().token).toBeNull()
  })
})


================================================

ARCHIVO: src\App.jsx
================================================

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import RecuperarClave from './pages/RecuperarClave.jsx'
import RestablecerClave from './pages/RestablecerClave.jsx'
import Perfil from './pages/Perfil.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Recomendaciones from './pages/Recomendaciones.jsx'
import MisSolicitudes from './pages/MisSolicitudes.jsx'
import MisPenalizaciones from './pages/MisPenalizaciones.jsx'
import DetallePenalizacionEstudiante from './pages/DetallePenalizacionEstudiante.jsx'
import DetallePrestamo from './pages/DetallePrestamo.jsx'
import Catalogo from './pages/Catalogo.jsx'
import DetalleRecurso from './pages/DetalleRecurso.jsx'
import DashboardAdmin from './pages/admin/DashboardAdmin.jsx'
import GestionRecursos from './pages/admin/GestionRecursos.jsx'
import FormularioRecurso from './pages/admin/FormularioRecurso.jsx'
import AdminSolicitudes from './pages/admin/AdminSolicitudes.jsx'
import AdminSolicitudDetalle from './pages/admin/AdminSolicitudDetalle.jsx'
import AdminEntrega from './pages/admin/AdminEntrega.jsx'
import AdminEntregaDetalle from './pages/admin/AdminEntregaDetalle.jsx'
import AdminHistorial from './pages/admin/AdminHistorial.jsx'
import AdminMetricas from './pages/admin/AdminMetricas.jsx'
import AdminPenalizaciones from './pages/admin/AdminPenalizaciones.jsx'
import AdminPenalizacionDetalle from './pages/admin/AdminPenalizacionDetalle.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import PublicLayout from './components/layout/PublicLayout.jsx'
import RutaProtegida from './components/routes/RutaProtegida.jsx'
import SoloInvitados from './components/routes/SoloInvitados.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Solo sin sesión activa */}
        <Route element={<SoloInvitados />}>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          <Route path="/recuperar-clave" element={<RecuperarClave />} />
          <Route path="/recuperar-clave/:token" element={<RestablecerClave />} />
        </Route>

        {/* Catálogo público: se explora y se reserva aquí, fuera del panel (HU-006/007/008) */}
        <Route element={<PublicLayout />}>
          <Route path="/recursos" element={<Catalogo />} />
          <Route path="/recursos/:id" element={<DetalleRecurso />} />
        </Route>

        <Route element={<AppLayout />}>
          {/* Panel del estudiante (el administrador tiene el suyo en /admin) */}
          <Route element={<RutaProtegida roles={['estudiante']} />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/recomendaciones" element={<Recomendaciones />} />
            <Route path="/solicitudes" element={<MisSolicitudes />} />
            <Route path="/solicitudes/:id" element={<DetallePrestamo />} />
            <Route path="/penalizaciones" element={<MisPenalizaciones />} />
            <Route path="/penalizaciones/:id" element={<DetallePenalizacionEstudiante />} />
          </Route>

          {/* Requieren sesión (cualquier rol) */}
          <Route element={<RutaProtegida />}>
            <Route path="/perfil" element={<Perfil />} />
          </Route>

          {/* Solo administradores (HU-003) */}
          <Route element={<RutaProtegida roles={['administrador']} />}>
            <Route path="/admin" element={<DashboardAdmin />} />
            <Route path="/admin/recursos" element={<GestionRecursos />} />
            <Route path="/admin/recursos/nuevo" element={<FormularioRecurso />} />
            <Route path="/admin/recursos/:id/editar" element={<FormularioRecurso />} />
            <Route path="/admin/solicitudes" element={<AdminSolicitudes />} />
            <Route path="/admin/solicitudes/:id" element={<AdminSolicitudDetalle />} />
            <Route path="/admin/entrega" element={<AdminEntrega />} />
            <Route path="/admin/entrega/:id" element={<AdminEntregaDetalle />} />
            <Route path="/admin/historial" element={<AdminHistorial />} />
            <Route path="/admin/penalizaciones" element={<AdminPenalizaciones />} />
            <Route path="/admin/penalizaciones/:id" element={<AdminPenalizacionDetalle />} />
            <Route path="/admin/metricas" element={<AdminMetricas />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App


================================================

ARCHIVO: src\components\admin\AccesosRapidos.jsx
================================================

import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { tarjetaAdmin } from '../dashboard/comunes.jsx'

const acceso =
  'flex min-w-0 flex-col items-start gap-2 rounded-xl p-3 text-left text-sm leading-snug font-semibold break-words text-polirent-deep ring-1 ring-polirent-cyan/25 transition-colors hover:bg-polirent-cyan/10 hover:ring-polirent-cyan/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:text-white dark:hover:bg-slate-800/60'

function Contenido({ icono, tono, texto }) {
  return (
    <>
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tono}`}>
        <Icon size={20}>{icono}</Icon>
      </span>
      {texto}
    </>
  )
}

/* ---------- Atajos a las tareas frecuentes del administrador ---------- */
export default function AccesosRapidos() {
  return (
    <section aria-labelledby="titulo-accesos" className={`${tarjetaAdmin} h-full p-5`}>
      <h2 id="titulo-accesos" className="text-lg font-bold text-polirent-cyan dark:text-polirent-cyan">
        Accesos rápidos
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Link to="/admin/recursos" className={`${acceso} items-center text-center`}>
          <Contenido icono={iconos.lapiz} tono="bg-polirent-deep text-white" texto="Recursos" />
        </Link>
        <a href="#solicitudes-recientes" className={acceso}>
          <Contenido icono={iconos.solicitudes} tono="bg-polirent-cyan/20 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan" texto="Aprobar solicitudes" />
        </a>
        <a href="#inventario" className={acceso}>
          <Contenido icono={iconos.recursos} tono="bg-polirent-pink/20 text-polirent-deep dark:bg-polirent-pink/15 dark:text-polirent-pink" texto="Ver inventario" />
        </a>
        <Link to="/admin/metricas" className={acceso}>
          <Contenido icono={iconos.descargar} tono="bg-polirent-lime text-polirent-deep" texto="Generar reporte" />
        </Link>
      </div>
    </section>
  )
}


================================================

ARCHIVO: src\components\admin\BienvenidaAdmin.jsx
================================================

import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'

/* ---------- Banner del panel de administración (degradado institucional, sin fotografía) ---------- */
export default function BienvenidaAdmin({ usuario }) {
  const nombre = usuario?.nombres?.split(' ')[0] ?? 'administrador'
  return (
    <section
      aria-labelledby="titulo-bienvenida-admin"
      className="relative h-full overflow-hidden rounded-2xl bg-linear-to-br from-polirent-deep via-[#01384f] to-[#012b3a] px-6 py-7 text-white shadow-lg shadow-polirent-deep/20 ring-1 ring-polirent-cyan/20 sm:px-8 dark:from-[#012b3a] dark:via-[#012434] dark:to-[#011c29] dark:ring-polirent-cyan/25"
    >
      <svg
        className="pointer-events-none absolute right-0 bottom-0 h-3/4 w-full text-white/5 sm:w-3/4"
        viewBox="0 0 320 100"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0 100 70 55l30 12 60-52 25 15 20-12 55 40 60 15v27z" />
        <path d="M60 100 140 48l40 20 50-30 90 62z" opacity="0.6" />
      </svg>
      <div className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-polirent-cyan/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-12 bottom-0 h-36 w-36 rounded-full bg-polirent-pink/15 blur-3xl" aria-hidden="true" />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-bold tracking-widest text-polirent-cyan uppercase">Panel de administración</p>
          <h1 id="titulo-bienvenida-admin" className="mt-2 text-3xl font-extrabold tracking-tight text-polirent-cyan sm:text-4xl">
            ¡Hola, {nombre}!
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Aquí puedes gestionar los recursos, las solicitudes y el uso de la plataforma de forma eficiente y segura.
          </p>
          <a
            href="#solicitudes-recientes"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white/20"
          >
            Ver solicitudes recientes <Icon size={16}>{iconos.flecha}</Icon>
          </a>
        </div>
        <p className="hidden max-w-60 shrink-0 -rotate-6 text-right font-script text-3xl leading-tight font-bold md:block">
          Juntos impulsamos proyectos
          <svg className="mt-1 ml-auto h-3 w-36 text-amber-300" viewBox="0 0 160 12" fill="none" aria-hidden="true">
            <path d="M2 10C40 3 100 1 158 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </p>
      </div>
    </section>
  )
}


================================================

ARCHIVO: src\components\admin\DialogoDevolucion.jsx
================================================

import { useCallback, useState } from 'react'
import Alerta from '../Alerta.jsx'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import IndicadorPasos from '../IndicadorPasos.jsx'
import { registrarDevolucion } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import { buscarEstado, TAMANO_MAXIMO_IMAGEN, TIPOS_IMAGEN } from '../../utils/recursos.jsx'

const LIMITE_OBSERVACIONES = 300
const CONDICIONES = [
  { valor: 'bueno', etiqueta: 'Bueno' },
  { valor: 'danado', etiqueta: 'Dañado' },
  { valor: 'incompleto', etiqueta: 'Incompleto' },
  { valor: 'perdido', etiqueta: 'Perdido' },
]
const PASOS_MOVIMIENTO = ['Condición', 'Responsable', 'Observaciones', 'Evidencia']

export default function DialogoDevolucion({ prestamo, onCerrar, onResultado, onRecargar }) {
  const [responsable, setResponsable] = useState('')
  const [observaciones, setObservaciones] = useState('')
  const [condicion, setCondicion] = useState('bueno')
  const [evidencia, setEvidencia] = useState(null)
  const [error, setError] = useState('')
  const [procesando, setProcesando] = useState(false)
  const [paso, setPaso] = useState(1)

  const cerrar = useCallback(() => {
    setResponsable('')
    setObservaciones('')
    setCondicion('bueno')
    setEvidencia(null)
    setError('')
    setPaso(1)
    onCerrar()
  }, [onCerrar])

  const elegirEvidencia = (event) => {
    const archivo = event.target.files?.[0]
    if (!archivo) {
      setEvidencia(null)
      return
    }
    if (!TIPOS_IMAGEN.includes(archivo.type)) {
      setEvidencia(null)
      setError('La evidencia debe ser una imagen JPG, PNG o WEBP.')
      event.target.value = ''
      return
    }
    if (archivo.size > TAMANO_MAXIMO_IMAGEN) {
      setEvidencia(null)
      setError('La evidencia no debe superar los 2 MB.')
      event.target.value = ''
      return
    }
    setEvidencia(archivo)
    setError('')
  }

  const avanzarPaso = () => {
    if (paso === 2) {
      const nombreResponsable = responsable.trim()
      if (!nombreResponsable) {
        setError('El responsable es obligatorio.')
        return
      }
      if (nombreResponsable.length < 3 || nombreResponsable.length > 100) {
        setError('El responsable debe tener entre 3 y 100 caracteres.')
        return
      }
    }
    if (paso === 3) {
      const detalle = observaciones.trim()
      if (!detalle) {
        setError('Las observaciones son obligatorias.')
        return
      }
      if (detalle.length > LIMITE_OBSERVACIONES) {
        setError(`Las observaciones no deben superar los ${LIMITE_OBSERVACIONES} caracteres.`)
        return
      }
    }
    setError('')
    setPaso((actual) => actual + 1)
  }

  const confirmar = async () => {
    if (paso < PASOS_MOVIMIENTO.length) {
      avanzarPaso()
      return
    }

    const nombreResponsable = responsable.trim()
    const detalle = observaciones.trim()
    if (!evidencia) {
      setError('Adjunta una foto de evidencia de la devolución.')
      return
    }

    setError('')
    setProcesando(true)
    try {
      const respuesta = await registrarDevolucion(prestamo._id, {
        responsable: nombreResponsable,
        observaciones: detalle,
        condicion,
        evidencia,
      })
      const detalles = []
      if (respuesta.recurso?.estado) {
        detalles.push(`Estado del recurso: ${buscarEstado(respuesta.recurso.estado).etiqueta}.`)
      }
      if (respuesta.totalPenalizado > 0) {
        detalles.push(`Total penalizado: ${new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(respuesta.totalPenalizado)}.`)
      }
      if (respuesta.penalizaciones?.length) {
        for (const penalizacion of respuesta.penalizaciones) {
          const monto = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(penalizacion.monto)
          detalles.push(`${penalizacion.descripcion ?? penalizacion.tipo}: ${monto}.`)
        }
      }
      if (respuesta.advertencias?.length) detalles.push(...respuesta.advertencias)
      onResultado({ tipo: 'exito', texto: [respuesta.msg, ...detalles].join(' ') })
      onRecargar()
      cerrar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setProcesando(false)
    }
  }

  return (
    <DialogoConfirmacion
      abierto={Boolean(prestamo)}
      titulo="Registrar devolución"
      rol="dialog"
      excluirBarraLateral
      textoConfirmar={paso === PASOS_MOVIMIENTO.length ? 'Registrar devolución' : 'Siguiente'}
      textoCancelar="Cancelar"
      textoAnterior="Anterior"
      procesando={procesando}
      tonoConfirmar="principal"
      onConfirmar={confirmar}
      onAnterior={paso > 1 ? () => {
        setError('')
        setPaso((actual) => actual - 1)
      } : undefined}
      onCancelar={cerrar}
    >
      <div className="space-y-4">
        <p>
          Registrar la devolución de <strong className="text-slate-800 dark:text-slate-100">{prestamo?.recurso?.nombre ?? 'este recurso'}</strong>
          {' '}por {prestamo?.usuario?.nombres ?? 'el estudiante'}.
        </p>
        <IndicadorPasos pasos={PASOS_MOVIMIENTO} actual={paso} />
        <Alerta>{error}</Alerta>
        <div hidden={paso !== 1} className="space-y-4">
          <label htmlFor="condicion-devolucion" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Condición del recurso <span className="text-red-600">*</span>
          </label>
          <select
            id="condicion-devolucion"
            value={condicion}
            onChange={(event) => {
              setCondicion(event.target.value)
              setError('')
            }}
            className="w-full rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
          >
            {CONDICIONES.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>{opcion.etiqueta}</option>
            ))}
          </select>
        </div>
        <div hidden={paso !== 2} className="space-y-4">
          <label htmlFor="responsable-devolucion" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Responsable <span className="text-red-600">*</span>
          </label>
          <input
            id="responsable-devolucion"
            type="text"
            value={responsable}
            maxLength={100}
            required
            onChange={(event) => {
              setResponsable(event.target.value)
              setError('')
            }}
            placeholder="Por defecto, tu nombre de administrador"
            className="w-full rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <div hidden={paso !== 3} className="space-y-4">
          <label htmlFor="observaciones-devolucion" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Observaciones <span className="text-red-600">*</span>
          </label>
          <textarea
            id="observaciones-devolucion"
            rows={3}
            value={observaciones}
            maxLength={LIMITE_OBSERVACIONES}
            required
            onChange={(event) => {
              setObservaciones(event.target.value)
              setError('')
            }}
            className="w-full resize-y rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
          />
          <p className="mt-1 text-right text-xs text-slate-400">{observaciones.length}/{LIMITE_OBSERVACIONES}</p>
        </div>
        <div hidden={paso !== 4} className="space-y-4">
          <label htmlFor="evidencia-devolucion" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Foto de evidencia <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="evidencia-devolucion"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={elegirEvidencia}
            required
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-polirent-cyan/10 file:px-3 file:py-2 file:font-semibold file:text-polirent-deep hover:file:bg-polirent-cyan/20 dark:text-slate-300 dark:file:text-polirent-cyan"
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Formatos JPG, PNG o WEBP; máximo 2 MB. {evidencia?.name}
          </p>
        </div>
      </div>
    </DialogoConfirmacion>
  )
}


================================================

ARCHIVO: src\components\admin\DialogoEntrega.jsx
================================================

import { useCallback, useState } from 'react'
import Alerta from '../Alerta.jsx'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import IndicadorPasos from '../IndicadorPasos.jsx'
import { registrarEntrega } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import { TAMANO_MAXIMO_IMAGEN, TIPOS_IMAGEN } from '../../utils/recursos.jsx'

const LIMITE_OBSERVACIONES = 300
const CONDICIONES_ENTREGA = [
  { valor: 'bueno', etiqueta: 'Bueno' },
  { valor: 'danado', etiqueta: 'Dañado' },
  { valor: 'incompleto', etiqueta: 'Incompleto' },
]
const PASOS_MOVIMIENTO = ['Condición', 'Responsable', 'Observaciones', 'Evidencia']

export default function DialogoEntrega({ prestamo, onCerrar, onResultado, onRecargar }) {
  const [responsable, setResponsable] = useState('')
  const [observaciones, setObservaciones] = useState('')
  const [condicion, setCondicion] = useState('bueno')
  const [evidencia, setEvidencia] = useState(null)
  const [error, setError] = useState('')
  const [procesando, setProcesando] = useState(false)
  const [paso, setPaso] = useState(1)

  const cerrar = useCallback(() => {
    setResponsable('')
    setObservaciones('')
    setCondicion('bueno')
    setEvidencia(null)
    setError('')
    setPaso(1)
    onCerrar()
  }, [onCerrar])

  const elegirEvidencia = (event) => {
    const archivo = event.target.files?.[0]
    if (!archivo) {
      setEvidencia(null)
      return
    }
    if (!TIPOS_IMAGEN.includes(archivo.type)) {
      setEvidencia(null)
      setError('La evidencia debe ser una imagen JPG, PNG o WEBP.')
      event.target.value = ''
      return
    }
    if (archivo.size > TAMANO_MAXIMO_IMAGEN) {
      setEvidencia(null)
      setError('La evidencia no debe superar los 2 MB.')
      event.target.value = ''
      return
    }
    setEvidencia(archivo)
    setError('')
  }

  const avanzarPaso = () => {
    if (paso === 2) {
      const nombreResponsable = responsable.trim()
      if (!nombreResponsable) {
        setError('El responsable es obligatorio.')
        return
      }
      if (nombreResponsable.length < 3 || nombreResponsable.length > 100) {
        setError('El responsable debe tener entre 3 y 100 caracteres.')
        return
      }
    }
    if (paso === 3) {
      const detalle = observaciones.trim()
      if (!detalle) {
        setError('Las observaciones son obligatorias.')
        return
      }
      if (detalle.length > LIMITE_OBSERVACIONES) {
        setError(`Las observaciones no deben superar los ${LIMITE_OBSERVACIONES} caracteres.`)
        return
      }
    }
    setError('')
    setPaso((actual) => actual + 1)
  }

  const confirmar = async () => {
    if (paso < PASOS_MOVIMIENTO.length) {
      avanzarPaso()
      return
    }

    const nombreResponsable = responsable.trim()
    const detalle = observaciones.trim()
    if (!evidencia) {
      setError('Adjunta una foto de evidencia de la entrega.')
      return
    }

    setError('')
    setProcesando(true)
    try {
      const respuesta = await registrarEntrega(prestamo._id, {
        responsable: nombreResponsable,
        observaciones: detalle,
        condicion,
        evidencia,
      })
      onResultado({ tipo: 'exito', texto: respuesta.msg })
      onRecargar()
      cerrar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setProcesando(false)
    }
  }

  return (
    <DialogoConfirmacion
      abierto={Boolean(prestamo)}
      titulo="Registrar entrega"
      rol="dialog"
      excluirBarraLateral
      textoConfirmar={paso === PASOS_MOVIMIENTO.length ? 'Registrar entrega' : 'Siguiente'}
      textoCancelar="Cancelar"
      textoAnterior="Anterior"
      procesando={procesando}
      tonoConfirmar="principal"
      onConfirmar={confirmar}
      onAnterior={paso > 1 ? () => {
        setError('')
        setPaso((actual) => actual - 1)
      } : undefined}
      onCancelar={cerrar}
    >
      <div className="space-y-4">
        <p>
          Registrar la entrega de <strong className="text-slate-800 dark:text-slate-100">{prestamo?.recurso?.nombre ?? 'este recurso'}</strong>
          {' '}a {prestamo?.usuario?.nombres ?? 'el estudiante'}.
        </p>
        <IndicadorPasos pasos={PASOS_MOVIMIENTO} actual={paso} />
        <Alerta>{error}</Alerta>
        <div hidden={paso !== 1} className="space-y-4">
          <label htmlFor="condicion-entrega" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Condición del recurso al entregarlo <span className="text-red-600">*</span>
          </label>
          <select
            id="condicion-entrega"
            value={condicion}
            onChange={(event) => {
              setCondicion(event.target.value)
              setError('')
            }}
            className="w-full rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
          >
            {CONDICIONES_ENTREGA.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>{opcion.etiqueta}</option>
            ))}
          </select>
        </div>
        <div hidden={paso !== 2} className="space-y-4">
          <label htmlFor="responsable-entrega" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Responsable <span className="text-red-600">*</span>
          </label>
          <input
            id="responsable-entrega"
            type="text"
            value={responsable}
            maxLength={100}
            required
            onChange={(event) => {
              setResponsable(event.target.value)
              setError('')
            }}
            placeholder="Por defecto, tu nombre de administrador"
            className="w-full rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <div hidden={paso !== 3} className="space-y-4">
          <label htmlFor="observaciones-entrega" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Observaciones <span className="text-red-600">*</span>
          </label>
          <textarea
            id="observaciones-entrega"
            rows={3}
            value={observaciones}
            maxLength={LIMITE_OBSERVACIONES}
            required
            onChange={(event) => {
              setObservaciones(event.target.value)
              setError('')
            }}
            className="w-full resize-y rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
          />
          <p className="mt-1 text-right text-xs text-slate-400">{observaciones.length}/{LIMITE_OBSERVACIONES}</p>
        </div>
        <div hidden={paso !== 4} className="space-y-4">
          <label htmlFor="evidencia-entrega" className="mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
            Foto de evidencia <span className="text-red-600">*</span>
          </label>
          <input
            id="evidencia-entrega"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            required
            onChange={elegirEvidencia}
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-polirent-cyan/10 file:px-3 file:py-2 file:font-semibold file:text-polirent-deep hover:file:bg-polirent-cyan/20 dark:text-slate-300 dark:file:text-polirent-cyan"
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Formatos JPG, PNG o WEBP; máximo 2 MB. {evidencia?.name}
          </p>
        </div>
      </div>
    </DialogoConfirmacion>
  )
}


================================================

ARCHIVO: src\components\admin\DialogoRechazo.jsx
================================================

import { useCallback, useState } from 'react'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import { rechazarPrestamo } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'

// Igual que validarRechazo en backend/src/middlewares/validationMiddleware.js
const MOTIVO_RECHAZO_MIN = 30
const MOTIVO_RECHAZO_MAX = 200
const normalizarMotivo = (valor) => valor.trim().replace(/\s+/g, ' ')
const validarMotivoRechazo = (valor) => {
  const texto = normalizarMotivo(valor)
  if (!texto) return 'El motivo de rechazo es obligatorio'
  if (texto.length < MOTIVO_RECHAZO_MIN || texto.length > MOTIVO_RECHAZO_MAX) {
    return `El motivo de rechazo debe tener entre ${MOTIVO_RECHAZO_MIN} y ${MOTIVO_RECHAZO_MAX} caracteres`
  }
  return ''
}

/* ---------- Rechaza una solicitud con motivo obligatorio; avisa con onResultado({ tipo, texto }) ---------- */
export default function DialogoRechazo({ prestamo, onCerrar, onResultado }) {
  const [motivo, setMotivo] = useState('')
  const [procesando, setProcesando] = useState(false)
  const [intentoConfirmar, setIntentoConfirmar] = useState(false)
  const errorMotivo = intentoConfirmar ? validarMotivoRechazo(motivo) : ''

  // estable: DialogoConfirmacion vuelve a enfocar su botón si cambia onCancelar
  const cerrar = useCallback(() => {
    setMotivo('')
    setIntentoConfirmar(false)
    onCerrar()
  }, [onCerrar])

  const confirmar = async () => {
    setIntentoConfirmar(true)
    if (validarMotivoRechazo(motivo)) return

    setProcesando(true)
    try {
      const respuesta = await rechazarPrestamo(prestamo._id, normalizarMotivo(motivo))
      onResultado({ tipo: 'exito', texto: respuesta.msg })
    } catch (e) {
      onResultado({ tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setProcesando(false)
      cerrar()
    }
  }

  return (
    <DialogoConfirmacion
      abierto={Boolean(prestamo)}
      titulo="Rechazar solicitud"
      textoConfirmar="Sí, rechazar"
      textoCancelar="Volver"
      procesando={procesando}
      onConfirmar={confirmar}
      onCancelar={cerrar}
    >
      <p>
        Vas a rechazar la solicitud de <strong className="text-slate-800 dark:text-slate-100">{prestamo?.recurso?.nombre ?? 'este recurso'}</strong>.
      </p>
      <label htmlFor="motivo-rechazo" className="mt-4 mb-1.5 block font-semibold text-polirent-deep dark:text-slate-100">
        Motivo de rechazo <span className="font-normal text-slate-400">(obligatorio, lo verá el estudiante)</span>
      </label>
      <textarea
        id="motivo-rechazo"
        rows={3}
        value={motivo}
        maxLength={MOTIVO_RECHAZO_MAX}
        onChange={(e) => setMotivo(e.target.value)}
        aria-invalid={Boolean(errorMotivo)}
        aria-describedby={errorMotivo ? 'motivo-rechazo-error' : 'motivo-rechazo-ayuda'}
        className="w-full resize-y rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
      />
      {errorMotivo ? (
        <p id="motivo-rechazo-error" role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
          {errorMotivo}
        </p>
      ) : (
        <p id="motivo-rechazo-ayuda" className="mt-1 text-right text-xs text-slate-400">
          {normalizarMotivo(motivo).length}/{MOTIVO_RECHAZO_MAX} caracteres (mínimo {MOTIVO_RECHAZO_MIN})
        </p>
      )}
      {!errorMotivo && (
        <p className="sr-only" aria-live="polite">
          {normalizarMotivo(motivo).length} de {MOTIVO_RECHAZO_MAX} caracteres
        </p>
      )}
    </DialogoConfirmacion>
  )
}


================================================

ARCHIVO: src\components\admin\DialogoRechazo.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DialogoRechazo from './DialogoRechazo.jsx'
import { rechazarPrestamo } from '../../services/prestamoService.js'

vi.mock('../../services/prestamoService.js', () => ({ rechazarPrestamo: vi.fn() }))

const prestamo = { _id: 'p1', recurso: { nombre: 'Microscopio' } }
const renderDialogo = () =>
  render(<DialogoRechazo prestamo={prestamo} onCerrar={vi.fn()} onResultado={vi.fn()} />)

beforeEach(() => {
  vi.clearAllMocks()
  rechazarPrestamo.mockResolvedValue({ msg: 'Solicitud rechazada correctamente' })
})

describe('DialogoRechazo', () => {
  test('exige un motivo y muestra el mensaje de campo obligatorio', async () => {
    renderDialogo()
    const dialogo = within(screen.getByRole('alertdialog'))

    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, rechazar' }))

    expect(await dialogo.findByRole('alert')).toHaveTextContent('El motivo de rechazo es obligatorio')
    expect(rechazarPrestamo).not.toHaveBeenCalled()
    expect(screen.getByRole('alertdialog')).toBeInTheDocument()
  })

  test.each([
    ['menos de 30 caracteres', 'x'.repeat(29)],
    ['más de 200 caracteres', 'x'.repeat(201)],
  ])('rechaza motivos con %s', async (_caso, motivo) => {
    renderDialogo()
    const dialogo = within(screen.getByRole('alertdialog'))
    fireEvent.change(dialogo.getByLabelText(/Motivo de rechazo/), { target: { value: motivo } })

    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, rechazar' }))

    expect(await dialogo.findByRole('alert')).toHaveTextContent('El motivo de rechazo debe tener entre 30 y 200 caracteres')
    expect(rechazarPrestamo).not.toHaveBeenCalled()
  })

  test.each([
    ['límite mínimo', 'x'.repeat(30)],
    ['límite máximo', 'x'.repeat(200)],
  ])('acepta el %s', async (_caso, motivo) => {
    renderDialogo()
    const dialogo = within(screen.getByRole('alertdialog'))
    fireEvent.change(dialogo.getByLabelText(/Motivo de rechazo/), { target: { value: motivo } })

    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, rechazar' }))

    expect(rechazarPrestamo).toHaveBeenCalledWith(prestamo._id, motivo)
  })

  test('normaliza espacios antes de enviar el motivo', async () => {
    renderDialogo()
    const dialogo = within(screen.getByRole('alertdialog'))
    fireEvent.change(dialogo.getByLabelText(/Motivo de rechazo/), {
      target: { value: '  Recurso   requerido para una actividad académica  ' },
    })

    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, rechazar' }))

    expect(rechazarPrestamo).toHaveBeenCalledWith(prestamo._id, 'Recurso requerido para una actividad académica')
  })
})


================================================

ARCHIVO: src\components\admin\FiltrosTablaAdmin.jsx
================================================

import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { icons } from '../auth/authStyles.jsx'

export default function FiltrosTablaAdmin({ busqueda, onBusqueda, estado, onEstado, estados, etiquetaBusqueda }) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-1 sm:flex-row sm:items-center">
      <div className="relative w-full min-w-0 flex-1 sm:max-w-xl">
        <Icon size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
          {iconos.buscar}
        </Icon>
        <input
          type="search"
          value={busqueda}
          onChange={(event) => onBusqueda(event.target.value)}
          placeholder={etiquetaBusqueda}
          aria-label={etiquetaBusqueda}
          className="w-full rounded-xl border border-polirent-cyan/35 bg-white py-2.5 pr-4 pl-10 text-sm text-polirent-deep placeholder:text-slate-400 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-900 dark:text-slate-100"
        />
      </div>
      <div className="relative">
        <select
          value={estado}
          onChange={(event) => onEstado(event.target.value)}
          aria-label="Filtrar por estado"
          className="w-full appearance-none rounded-xl border border-polirent-cyan/35 bg-white py-2.5 pr-10 pl-3 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none sm:w-44 dark:border-polirent-cyan/25 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="">Todos los estados</option>
          {estados.map((opcion) => (
            <option key={opcion.valor} value={opcion.valor}>
              {opcion.etiqueta}
            </option>
          ))}
        </select>
        <Icon size={16} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-slate-400">
          {icons.chevron}
        </Icon>
      </div>
    </div>
  )
}


================================================

ARCHIVO: src\components\admin\GestionUsuarios.jsx
================================================

import { useCallback, useEffect, useMemo, useState } from 'react'
import Alerta from '../Alerta.jsx'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import Icon from '../Icon.jsx'
import {
  cabeceraTablaAdmin,
  Esqueleto,
  tarjetaAdmin,
  tituloSeccionAdmin,
} from '../dashboard/comunes.jsx'
import { iconos } from '../layout/iconos.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import { eliminarUsuario, listarUsuarios } from '../../services/usuarioService.js'

const btnIcono =
  'grid h-9 w-9 place-items-center rounded-lg text-polirent-deep/75 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-500 dark:text-polirent-cyan dark:hover:bg-red-500/10 dark:hover:text-red-400'

const normalizar = (valor) =>
  String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')

const nombreCompleto = (usuario) =>
  [usuario.nombres, usuario.apellidos].filter(Boolean).join(' ') || 'Usuario sin nombre'

export default function GestionUsuarios({ buscar, rol }) {
  const [resultado, setResultado] = useState({ usuarios: [], cargando: true, error: '' })
  const [version, setVersion] = useState(0)
  const [seleccionado, setSeleccionado] = useState(null)
  const [eliminando, setEliminando] = useState(false)
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: '' })

  useEffect(() => {
    const controlador = new AbortController()
    setResultado((actual) => ({ ...actual, cargando: true, error: '' }))
    listarUsuarios(rol ? { rol } : {}, { signal: controlador.signal })
      .then(({ usuarios }) => {
        if (!controlador.signal.aborted) setResultado({ usuarios, cargando: false, error: '' })
      })
      .catch((error) => {
        if (!controlador.signal.aborted) {
          setResultado({ usuarios: [], cargando: false, error: obtenerMensajeError(error) })
        }
      })
    return () => controlador.abort()
  }, [rol, version])

  const cancelarEliminacion = useCallback(() => setSeleccionado(null), [])
  const recargar = () => setVersion((actual) => actual + 1)

  const confirmarEliminacion = async () => {
    if (!seleccionado) return
    setEliminando(true)
    try {
      const respuesta = await eliminarUsuario(seleccionado.id)
      setResultado((actual) => ({
        ...actual,
        usuarios: actual.usuarios.filter((usuario) => usuario.id !== seleccionado.id),
      }))
      setAviso({ tipo: 'exito', texto: respuesta.msg })
    } catch (error) {
      setAviso({ tipo: 'error', texto: obtenerMensajeError(error) })
    } finally {
      setEliminando(false)
      setSeleccionado(null)
    }
  }

  const usuariosVisibles = useMemo(() => {
    const consulta = normalizar(buscar.trim())
    if (!consulta) return resultado.usuarios
    return resultado.usuarios.filter((usuario) =>
      [usuario.nombres, usuario.apellidos, usuario.correo, usuario.cedula, usuario.telefono, usuario.facultad]
        .some((valor) => normalizar(valor).includes(consulta)),
    )
  }, [buscar, resultado.usuarios])

  return (
    <>
      <section aria-labelledby="titulo-usuarios" className={`${tarjetaAdmin} overflow-hidden`}>
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-polirent-cyan/20 p-5 dark:border-polirent-cyan/15">
          <div>
            <h2 id="titulo-usuarios" className={tituloSeccionAdmin}>Usuarios registrados</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Consulta las cuentas y elimina estudiantes. No se pueden eliminar administradores ni cuentas con préstamos sin devolver.
            </p>
          </div>
          <span className="rounded-full bg-polirent-cyan/10 px-3 py-1 text-xs font-semibold text-polirent-deep dark:text-polirent-cyan">
            {usuariosVisibles.length} {usuariosVisibles.length === 1 ? 'usuario' : 'usuarios'}
          </span>
        </div>

        <Alerta tipo={aviso.tipo} className="m-5 mb-0">{aviso.texto}</Alerta>

        {resultado.cargando ? (
          <div className="space-y-3 p-5" role="status" aria-label="Cargando usuarios">
            {[0, 1, 2].map((indice) => <Esqueleto key={indice} className="h-16" />)}
          </div>
        ) : resultado.error ? (
          <div className="space-y-3 p-5">
            <Alerta>{resultado.error}</Alerta>
            <button type="button" onClick={recargar} className="text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
              Reintentar carga
            </button>
          </div>
        ) : usuariosVisibles.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            {buscar || rol ? 'No hay usuarios que coincidan con los filtros.' : 'No hay usuarios registrados.'}
          </p>
        ) : (
          <div className="scroll-tabla overflow-x-auto" role="region" aria-label="Lista de usuarios" tabIndex={0}>
            <table className="w-full min-w-[940px] text-left text-sm" aria-label="Usuarios registrados">
              <thead className={`${cabeceraTablaAdmin} text-xs font-bold tracking-wide uppercase`}>
                <tr>
                  <th scope="col" className="px-5 py-3">N.º</th>
                  <th scope="col" className="px-5 py-3">Nombre</th>
                  <th scope="col" className="px-5 py-3">Correo</th>
                  <th scope="col" className="px-5 py-3">Cédula</th>
                  <th scope="col" className="px-5 py-3">Teléfono</th>
                  <th scope="col" className="px-5 py-3">Facultad</th>
                  <th scope="col" className="px-5 py-3">Rol</th>
                  <th scope="col" className="px-5 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {usuariosVisibles.map((usuario, indice) => {
                  const nombre = nombreCompleto(usuario)
                  const administrador = usuario.rol === 'administrador'
                  const estudiante = usuario.rol === 'estudiante'
                  return (
                    <tr key={usuario.id} className="text-slate-600 transition-colors hover:bg-polirent-cyan/5 dark:text-slate-300 dark:hover:bg-white/[0.03]">
                      <td className="px-5 py-4 font-mono text-xs text-slate-500 dark:text-slate-400">{indice + 1}</td>
                      <td className="px-5 py-4 font-semibold text-polirent-deep dark:text-white">{nombre}</td>
                      <td className="px-5 py-4">{usuario.correo}</td>
                      <td className="px-5 py-4 font-mono text-xs">{usuario.cedula}</td>
                      <td className="px-5 py-4">{usuario.telefono}</td>
                      <td className="max-w-52 truncate px-5 py-4" title={usuario.facultad || 'Sin facultad'}>
                        {usuario.facultad || 'Sin facultad'}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          administrador
                            ? 'bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300'
                            : estudiante
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                        }`}>
                          {administrador ? 'Administrador' : estudiante ? 'Estudiante' : 'Sin rol'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        {estudiante ? (
                          <button
                            type="button"
                            onClick={() => setSeleccionado(usuario)}
                            aria-label={`Eliminar usuario ${nombre}`}
                            title="Eliminar estudiante"
                            className={btnIcono}
                          >
                            <Icon size={18}>{iconos.papelera}</Icon>
                          </button>
                        ) : (
                          <span className="text-slate-400" aria-label="Sin acciones disponibles">—</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <DialogoConfirmacion
        abierto={Boolean(seleccionado)}
        titulo="Eliminar estudiante"
        textoConfirmar="Sí, eliminar usuario"
        textoCancelar="Conservar usuario"
        procesando={eliminando}
        onConfirmar={confirmarEliminacion}
        onCancelar={cancelarEliminacion}
      >
        Se eliminará la cuenta de <strong className="text-slate-800 dark:text-slate-100">{seleccionado ? nombreCompleto(seleccionado) : ''}</strong>,
        junto con su historial de préstamos y notificaciones. No se puede deshacer y el backend rechazará la operación si tiene un recurso sin devolver.
      </DialogoConfirmacion>
    </>
  )
}


================================================

ARCHIVO: src\components\admin\GraficoCategorias.jsx
================================================

import { useState } from 'react'
import { CabeceraSeccion, Esqueleto, tarjetaAdmin } from '../dashboard/comunes.jsx'

const RADIO = 46
const CIRCUNFERENCIA = 2 * Math.PI * RADIO
const SEPARACION = 2 // espacio de superficie entre segmentos
const COLORES_CATEGORIA = {
  tecnico: 'var(--color-polirent-deep)',
  academico: 'var(--color-polirent-cyan)',
  recreativo: 'var(--color-polirent-pink)',
}

const porcentaje = (parte, total) => (total ? Math.round((parte / total) * 100) : 0)

/* ---------- Anillo con la cantidad de recursos por categoría ---------- */
export default function GraficoCategorias({ inventario, cargando }) {
  const [activa, setActiva] = useState(null)
  const total = inventario.reduce((suma, fila) => suma + fila.total, 0)
  const conRecursos = inventario.filter((fila) => fila.total > 0)
  const enfocada = inventario.find((fila) => fila.categoria.valor === activa)

  // cada segmento empieza donde terminó el anterior (desde las 12 en punto)
  const largos = conRecursos.map((fila) => (fila.total / total) * CIRCUNFERENCIA)
  const segmentos = conRecursos.map((fila, i) => ({
    fila,
    inicio: largos.slice(0, i).reduce((suma, l) => suma + l, 0),
    largo: conRecursos.length > 1 ? Math.max(largos[i] - SEPARACION, 1) : largos[i],
  }))

  return (
    <section aria-labelledby="titulo-grafico-categorias" className={`${tarjetaAdmin} @container p-5`}>
      <CabeceraSeccion id="titulo-grafico-categorias" titulo="Recursos por categoría" tema="admin" />
      {cargando ? (
        <Esqueleto className="mt-5 h-44" />
      ) : (
        <div className="mt-5 flex flex-col items-center gap-6 @sm:flex-row">
          <div className="relative h-44 w-44 shrink-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" role="img" aria-label={`${total} recursos en total`}>
              <circle cx="60" cy="60" r={RADIO} fill="none" strokeWidth="18" className="stroke-slate-100 dark:stroke-slate-800" />
              {segmentos.map(({ fila, inicio, largo }) => (
                <circle
                  key={fila.categoria.valor}
                  cx="60"
                  cy="60"
                  r={RADIO}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={activa === fila.categoria.valor ? 22 : 18}
                  strokeDasharray={`${largo} ${CIRCUNFERENCIA - largo}`}
                  strokeDashoffset={-inicio}
                  style={{ stroke: COLORES_CATEGORIA[fila.categoria.valor] ?? 'var(--color-polirent-deep)' }}
                  className="cursor-pointer transition-[stroke-width]"
                  onMouseEnter={() => setActiva(fila.categoria.valor)}
                  onMouseLeave={() => setActiva(null)}
                >
                  <title>{`${fila.categoria.plural}: ${fila.total} (${porcentaje(fila.total, total)} %)`}</title>
                </circle>
              ))}
            </svg>
            {/* al pasar el cursor el centro muestra la categoría; si no, el total */}
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-center" aria-hidden="true">
              <div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{enfocada ? enfocada.categoria.plural : 'Total'}</p>
                <p className="text-2xl font-extrabold tabular-nums text-polirent-deep dark:text-polirent-lime">{enfocada ? enfocada.total : total}</p>
              </div>
            </div>
          </div>

          <ul className="w-full space-y-3 text-sm">
            {inventario.map((fila) => (
              <li
                key={fila.categoria.valor}
                className="flex items-center justify-between gap-3"
                onMouseEnter={() => setActiva(fila.categoria.valor)}
                onMouseLeave={() => setActiva(null)}
              >
                <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                  <svg className="h-3 w-3" viewBox="0 0 12 12" aria-hidden="true">
                    <circle cx="6" cy="6" r="6" fill={COLORES_CATEGORIA[fila.categoria.valor] ?? 'var(--color-polirent-deep)'} />
                  </svg>
                  {fila.categoria.plural}
                </span>
                <span className="whitespace-nowrap font-semibold tabular-nums text-polirent-deep dark:text-polirent-cyan">
                  {porcentaje(fila.total, total)} %{' '}
                  <span className="font-normal text-slate-600 dark:text-slate-300">({fila.total})</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}


================================================

ARCHIVO: src\components\admin\GraficoSolicitudes.jsx
================================================

import { useCallback, useState } from 'react'
import Icon from '../Icon.jsx'
import { icons } from '../auth/authStyles.jsx'
import { CabeceraSeccion, Esqueleto, tarjetaAdmin } from '../dashboard/comunes.jsx'
import { solicitudesPorDia } from '../../utils/estadisticas.js'

const RANGOS = [7, 14, 30]
const ALTO = 220
const MARGEN = { arriba: 12, derecha: 12, abajo: 28, izquierda: 32 }

const etiquetaDia = (fecha) => fecha.toLocaleDateString('es-EC', { day: 'numeric', month: 'short' })

// Máximo "redondo" del eje Y (al menos 4 para que la escala tenga 4 divisiones)
const maximoEje = (valor) => {
  if (valor <= 4) return 4
  const paso = 10 ** Math.floor(Math.log10(valor))
  return Math.ceil(valor / paso) * paso
}

/* ---------- Solicitudes de préstamo creadas por día ---------- */
export default function GraficoSolicitudes({ prestamos, ahora, cargando }) {
  const [dias, setDias] = useState(7)
  const [activo, setActivo] = useState(null)
  // se dibuja al ancho real del contenedor para que los textos mantengan su tamaño en cualquier pantalla
  const [ancho, setAncho] = useState(360)
  const medir = useCallback((nodo) => {
    if (!nodo || typeof ResizeObserver === 'undefined') return
    const observador = new ResizeObserver(([entrada]) => setAncho(Math.max(240, Math.round(entrada.contentRect.width))))
    observador.observe(nodo)
    return () => observador.disconnect()
  }, [])

  const serie = cargando ? [] : solicitudesPorDia(prestamos, dias, ahora)
  const maximo = maximoEje(Math.max(0, ...serie.map((p) => p.total)))
  const anchoUtil = ancho - MARGEN.izquierda - MARGEN.derecha
  const altoUtil = ALTO - MARGEN.arriba - MARGEN.abajo
  const x = (i) => MARGEN.izquierda + (serie.length > 1 ? (i / (serie.length - 1)) * anchoUtil : anchoUtil / 2)
  const y = (valor) => MARGEN.arriba + altoUtil - (valor / maximo) * altoUtil
  // una etiqueta del eje X cada ~48 px como mínimo para que no se encimen
  const cadaCuanto = Math.max(1, Math.ceil(dias / Math.max(2, Math.floor(anchoUtil / 48))))
  const puntoActivo = activo !== null ? serie[activo] : null
  const totalPeriodo = serie.reduce((suma, p) => suma + p.total, 0)

  return (
    <section aria-labelledby="titulo-grafico-solicitudes" className={`${tarjetaAdmin} p-5`}>
      <CabeceraSeccion
        id="titulo-grafico-solicitudes"
        titulo="Solicitudes por día"
        subtitulo={cargando ? undefined : `${totalPeriodo} en los últimos ${dias} días`}
        tema="admin"
        enlace={
          <div className="relative">
            <select
              value={dias}
              onChange={(e) => setDias(Number(e.target.value))}
              aria-label="Rango de días"
              className="appearance-none rounded-lg border border-polirent-cyan/30 bg-white py-1.5 pr-8 pl-3 text-xs font-semibold text-polirent-deep focus:border-polirent-cyan focus:outline-none dark:border-polirent-cyan/30 dark:bg-slate-800 dark:text-slate-100"
            >
              {RANGOS.map((r) => (
                <option key={r} value={r}>
                  Últimos {r} días
                </option>
              ))}
            </select>
            <Icon size={14} className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-polirent-deep dark:text-polirent-cyan">
              {icons.chevron}
            </Icon>
          </div>
        }
      />

      {cargando ? (
        <Esqueleto className="mt-5 h-52" />
      ) : (
        <div ref={medir} className="relative mt-4">
          <svg viewBox={`0 0 ${ancho} ${ALTO}`} className="h-auto w-full" role="img" aria-label={`Solicitudes por día en los últimos ${dias} días`}>
            {/* cuadrícula y eje Y */}
            {[0, 0.25, 0.5, 0.75, 1].map((f) => (
              <g key={f}>
                <line x1={MARGEN.izquierda} x2={ancho - MARGEN.derecha} y1={y(maximo * f)} y2={y(maximo * f)} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
                <text x={MARGEN.izquierda - 8} y={y(maximo * f)} textAnchor="end" dominantBaseline="middle" className="fill-slate-500 text-[11px] dark:fill-slate-400">
                  {Math.round(maximo * f)}
                </text>
              </g>
            ))}
            {/* eje X */}
            {serie.map((p, i) =>
              i % cadaCuanto === 0 || i === serie.length - 1 ? (
                <text key={p.dia.toISOString()} x={x(i)} y={ALTO - 8} textAnchor={i === 0 ? 'start' : i === serie.length - 1 ? 'end' : 'middle'} className="fill-slate-500 text-[11px] dark:fill-slate-400">
                  {etiquetaDia(p.dia)}
                </text>
              ) : null,
            )}
            {/* área suave y línea */}
            <path
              d={`M${x(0)},${y(0)} ${serie.map((p, i) => `L${x(i)},${y(p.total)}`).join(' ')} L${x(serie.length - 1)},${y(0)} Z`}
              className="fill-polirent-cyan/15"
            />
            <polyline
              points={serie.map((p, i) => `${x(i)},${y(p.total)}`).join(' ')}
              fill="none"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="stroke-polirent-cyan"
            />
            {puntoActivo && (
              <line x1={x(activo)} x2={x(activo)} y1={MARGEN.arriba} y2={y(0)} className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1" strokeDasharray="4 4" />
            )}
            {serie.map((p, i) => (
              <circle
                key={p.dia.toISOString()}
                cx={x(i)}
                cy={y(p.total)}
                r={activo === i ? 6 : 4}
                strokeWidth="2"
                className="fill-polirent-cyan stroke-white dark:stroke-slate-900"
              />
            ))}
            {/* zonas de contacto más grandes que los puntos */}
            {serie.map((p, i) => (
              <rect
                key={p.dia.toISOString()}
                x={x(i) - anchoUtil / serie.length / 2}
                y={MARGEN.arriba}
                width={anchoUtil / serie.length}
                height={altoUtil}
                fill="transparent"
                onMouseEnter={() => setActivo(i)}
                onMouseLeave={() => setActivo(null)}
              />
            ))}
          </svg>
          {puntoActivo && (
            <div
              className="pointer-events-none absolute top-0 -translate-x-1/2 rounded-lg bg-epn-950 px-3 py-1.5 text-xs whitespace-nowrap text-white shadow-lg dark:bg-slate-700"
              style={{ left: `${(x(activo) / ancho) * 100}%` }}
              role="status"
            >
              <span className="font-semibold">{etiquetaDia(puntoActivo.dia)}</span> · {puntoActivo.total}{' '}
              {puntoActivo.total === 1 ? 'solicitud' : 'solicitudes'}
            </div>
          )}
        </div>
      )}
    </section>
  )
}


================================================

ARCHIVO: src\components\admin\PenalizacionesAdmin.jsx
================================================

import { useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Alerta from '../Alerta.jsx'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import {
  CabeceraSeccion,
  Esqueleto,
  tarjetaAdmin,
  cabeceraTablaAdmin,
  tituloSeccionAdmin,
} from '../dashboard/comunes.jsx'
import { CATEGORIAS } from '../../utils/recursos.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import {
  pagarPenalizacion,
  rechazarComprobante as rechazarComprobanteService,
} from '../../services/penalizacionService.js'
import { etiquetaTipoPenalizacion, tieneEstadoPenalizacion } from '../../utils/penalizaciones.js'

const ESTADOS = [
  { valor: 'pendiente', etiqueta: 'Pendiente' },
  { valor: 'en_revision', etiqueta: 'En revisión' },
  { valor: 'pagada', etiqueta: 'Pagada' },
  { valor: 'anulada', etiqueta: 'Anulada' },
  { valor: 'parcial', etiqueta: 'Parcial' },
]

const TONOS_ESTADO = {
  pendiente: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  en_revision: 'bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300',
  pagada: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  anulada: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
  parcial: 'bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300',
}

const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

const fechaUTC = (fecha) => {
  if (!fecha) return ''
  const valor = new Date(fecha)
  return Number.isNaN(valor.getTime()) ? '' : valor.toISOString().slice(0, 10)
}

const textoBusqueda = (valor) =>
  String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')

const nombreUsuario = (usuario) =>
  [usuario?.nombres, usuario?.apellidos].filter(Boolean).join(' ') || 'Estudiante no disponible'
const controlFiltroAdmin =
  'mt-1.5 w-full rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm font-normal text-polirent-deep placeholder:text-slate-400 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100'

export default function PenalizacionesAdmin({
  penalizaciones,
  total,
  totalPendiente,
  totalEnRevision,
  cargando,
  error,
  onActualizar,
  onCambiarEstado,
}) {
  const [filtros, setFiltros] = useState({ estudiante: '', estado: '', categoria: '', desde: '', hasta: '' })
  const [accion, setAccion] = useState(null)
  const [motivo, setMotivo] = useState('')
  const [procesando, setProcesando] = useState(false)
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: '' })

  const rangoInvalido = Boolean(filtros.desde && filtros.hasta && filtros.desde > filtros.hasta)
  const visibles = useMemo(() => {
    const consulta = textoBusqueda(filtros.estudiante.trim())
    if (rangoInvalido) return []

    return penalizaciones.filter((penalizacion) => {
      if (filtros.estado && !tieneEstadoPenalizacion(penalizacion, [filtros.estado])) return false
      if (filtros.categoria && penalizacion.recurso?.categoria !== filtros.categoria) return false
      const fecha = fechaUTC(penalizacion.createdAt)
      if (filtros.desde && (!fecha || fecha < filtros.desde)) return false
      if (filtros.hasta && (!fecha || fecha > filtros.hasta)) return false
      if (!consulta) return true

      const usuario = penalizacion.usuario ?? {}
      const datosEstudiante = [
        usuario.nombres,
        usuario.apellidos,
        usuario.correo,
        usuario.cedula,
      ].map(textoBusqueda).join(' ')
      return datosEstudiante.includes(consulta)
    })
  }, [filtros, penalizaciones, rangoInvalido])

  const actualizarFiltro = (campo) => (evento) => {
    setFiltros((actuales) => ({ ...actuales, [campo]: evento.target.value }))
  }

  const limpiarFiltros = () => {
    setFiltros({ estudiante: '', estado: '', categoria: '', desde: '', hasta: '' })
    onCambiarEstado?.('')
  }

  const cerrarAccion = useCallback(() => {
    if (procesando) return
    setAccion(null)
    setMotivo('')
  }, [procesando])

  const confirmarAccion = async () => {
    if (!accion) return
    const motivoLimpio = motivo.trim()
    if (accion.tipo === 'rechazarComprobante' && (motivoLimpio.length < 3 || motivoLimpio.length > 200)) return

    setProcesando(true)
    try {
      const respuesta = accion.tipo === 'pagar'
        ? await pagarPenalizacion(accion.penalizacion._id)
        : await rechazarComprobanteService(accion.penalizacion._id, motivoLimpio)
      setAviso({ tipo: 'exito', texto: respuesta.msg })
      onActualizar()
    } catch (e) {
      setAviso({ tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setProcesando(false)
      setAccion(null)
      setMotivo('')
    }
  }

  const motivoValido = motivo.trim().length >= 3 && motivo.trim().length <= 200
  const requiereMotivo = accion?.tipo === 'rechazarComprobante'
  const estudianteAccion = nombreUsuario(accion?.penalizacion?.usuario)
  const recursoAccion = accion?.penalizacion?.recurso?.nombre ?? 'el recurso'

  return (
    <section aria-labelledby="titulo-penalizaciones-admin" className={`${tarjetaAdmin} overflow-hidden`}>
      <div className="p-5 pb-4">
        <CabeceraSeccion id="titulo-penalizaciones-admin" titulo="Penalizaciones" tema="admin" />
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
          <span>{total} {total === 1 ? 'registro' : 'registros'}</span>
          <span>
            Pendiente de pago:{' '}
            <strong className="font-semibold text-polirent-deep dark:text-polirent-lime">{formatearMoneda(totalPendiente)}</strong>
          </span>
          <span>
            En revisión:{' '}
            <strong className="font-semibold text-polirent-deep dark:text-polirent-lime">{formatearMoneda(totalEnRevision)}</strong>
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Puedes registrar el pago o rechazar comprobantes mientras están en revisión.
        </p>
      </div>

      <div className="grid gap-3 px-5 pb-5 sm:grid-cols-2 xl:grid-cols-5">
        <label className="text-xs font-semibold text-polirent-deep dark:text-slate-200">
          Buscar estudiante
          <input
            type="search"
            value={filtros.estudiante}
            onChange={actualizarFiltro('estudiante')}
            placeholder="Nombre, correo o cédula"
            aria-label="Buscar por estudiante"
            className={controlFiltroAdmin}
          />
        </label>
        <label className="text-xs font-semibold text-polirent-deep dark:text-slate-200">
          Estado
          <select
            value={filtros.estado}
            onChange={(evento) => {
              const { value } = evento.target
              setFiltros((actuales) => ({ ...actuales, estado: value }))
              onCambiarEstado?.(value)
            }}
            aria-label="Filtrar por estado"
            className={controlFiltroAdmin}
          >
            <option value="">Todos los estados</option>
            {ESTADOS.map((estado) => <option key={estado.valor} value={estado.valor}>{estado.etiqueta}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold text-polirent-deep dark:text-slate-200">
          Tipo de recurso
          <select
            value={filtros.categoria}
            onChange={actualizarFiltro('categoria')}
            aria-label="Filtrar por tipo de recurso"
            className={controlFiltroAdmin}
          >
            <option value="">Todos los tipos</option>
            {CATEGORIAS.map((categoria) => <option key={categoria.valor} value={categoria.valor}>{categoria.etiqueta}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold text-polirent-deep dark:text-slate-200">
          Fecha desde
          <input
            type="date"
            value={filtros.desde}
            onChange={actualizarFiltro('desde')}
            aria-label="Fecha desde"
            className={controlFiltroAdmin}
          />
        </label>
        <label className="text-xs font-semibold text-polirent-deep dark:text-slate-200">
          Fecha hasta
          <input
            type="date"
            value={filtros.hasta}
            onChange={actualizarFiltro('hasta')}
            aria-label="Fecha hasta"
            className={controlFiltroAdmin}
          />
        </label>
        <div className="flex items-center justify-between gap-3 sm:col-span-2 xl:col-span-5">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Mostrando {visibles.length} de {total} penalizaciones
          </p>
          <button
            type="button"
            onClick={limpiarFiltros}
            disabled={!filtros.estudiante && !filtros.estado && !filtros.categoria && !filtros.desde && !filtros.hasta}
            className="text-xs font-semibold text-polirent-deep hover:underline disabled:cursor-not-allowed disabled:opacity-50 dark:text-polirent-cyan"
          >
            Limpiar filtros
          </button>
        </div>
      </div>

      {rangoInvalido && (
        <Alerta className="mx-5 mb-4">La fecha desde no puede ser posterior a la fecha hasta.</Alerta>
      )}
      <Alerta tipo={aviso.tipo} className="mx-5 mb-4">{aviso.texto}</Alerta>
      {error ? (
        <p role="alert" className="px-5 pb-5 text-sm text-red-700 dark:text-red-300">{error}</p>
      ) : cargando ? (
        <div className="space-y-2 px-5 pb-5" role="status" aria-label="Cargando penalizaciones">
          {[0, 1, 2].map((fila) => <Esqueleto key={fila} className="h-12" />)}
        </div>
      ) : !penalizaciones.length ? (
        <p className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400">Aún no hay penalizaciones registradas.</p>
      ) : !visibles.length ? (
        <p className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400">No hay penalizaciones que coincidan con los filtros.</p>
      ) : (
        <div className="max-h-[36rem] overflow-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <caption className="sr-only">Listado de penalizaciones registradas</caption>
            <thead className={`sticky top-0 text-xs font-bold ${cabeceraTablaAdmin}`}>
              <tr>
                {['ID', 'Estudiante', 'Tipo', 'Monto', 'Precio del recurso', 'Estado', 'Acciones'].map((columna) => (
                  <th key={columna} scope="col" className="px-4 py-3">{columna}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-polirent-cyan/10 dark:divide-polirent-cyan/10">
              {visibles.map((penalizacion, indice) => {
                const usuario = penalizacion.usuario
                const recurso = penalizacion.recurso
                const enlaceDetalle = (
                  <Link
                    to={`/admin/penalizaciones/${penalizacion._id}`}
                    state={{ penalizacion }}
                    aria-label={`Ver detalle de penalización de ${nombreUsuario(usuario)}`}
                    title="Ver detalle"
                    className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-polirent-cyan/35 text-polirent-deep transition-colors hover:border-polirent-cyan hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:border-polirent-cyan/25 dark:text-polirent-cyan dark:hover:bg-polirent-cyan/10 dark:hover:text-white"
                  >
                    <Icon size={17}>{iconos.ojo}</Icon>
                  </Link>
                )
                return (
                  <tr key={penalizacion._id} className="align-top text-slate-700 dark:text-slate-200">
                    <td className="px-4 py-3">{indice + 1}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-polirent-deep dark:text-white">{nombreUsuario(usuario)}</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">{etiquetaTipoPenalizacion(penalizacion)}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold">{formatearMoneda(penalizacion.monto)}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {Number(recurso?.precio) > 0
                        ? formatearMoneda(recurso.precio)
                        : 'Sin precio registrado'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${TONOS_ESTADO[penalizacion.estado] ?? TONOS_ESTADO.anulada}`}>
                        {ESTADOS.find((estado) => estado.valor === penalizacion.estado)?.etiqueta ?? penalizacion.estado}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {tieneEstadoPenalizacion(penalizacion, ['pendiente', 'en_revision']) ? (
                        <div className="flex min-w-56 flex-wrap items-center gap-2">
                          {enlaceDetalle}
                          <button
                            type="button"
                            onClick={() => setAccion({ tipo: 'pagar', penalizacion })}
                            disabled={procesando || cargando}
                            aria-label={`Registrar pago de ${nombreUsuario(usuario)} por ${recurso?.nombre ?? 'el recurso'}`}
                            className="rounded-lg bg-polirent-deep px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-polirent-cyan disabled:opacity-50 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
                          >
                           Registrar
                          </button>
                          {tieneEstadoPenalizacion(penalizacion, ['en_revision']) && (
                            <button
                              type="button"
                              onClick={() => setAccion({ tipo: 'rechazarComprobante', penalizacion })}
                              disabled={procesando || cargando}
                              aria-label={`Rechazar comprobante de ${nombreUsuario(usuario)} por ${recurso?.nombre ?? 'el recurso'}`}
                              className="rounded-lg border border-amber-200 px-2.5 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-amber-600 disabled:opacity-50 dark:border-amber-500/40 dark:text-amber-300 dark:hover:bg-amber-500/10"
                            >
                             Rechazar
                            </button>
                          )}
                        </div>
                      ) : (
                        enlaceDetalle
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <DialogoConfirmacion
        abierto={Boolean(accion)}
        titulo={
          accion?.tipo === 'pagar'
            ? 'Registrar pago'
            : 'Rechazar comprobante'
        }
        textoConfirmar={
          accion?.tipo === 'pagar'
            ? 'Sí, registrar pago'
            : 'Sí, rechazar comprobante'
        }
        textoCancelar="Volver"
        procesando={procesando}
        confirmarDeshabilitado={requiereMotivo && !motivoValido}
        tonoConfirmar={accion?.tipo === 'pagar' ? 'principal' : 'destructivo'}
        onConfirmar={confirmarAccion}
        onCancelar={cerrarAccion}
      >
        {accion?.tipo === 'pagar' ? (
          <p>
            ¿Confirmas el pago de <strong className="text-slate-800 dark:text-slate-100">{formatearMoneda(accion.penalizacion.montoPendiente ?? accion.penalizacion.monto)}</strong> de {estudianteAccion} por {recursoAccion}?
          </p>
        ) : (
          <>
            <p>
              Se rechazará el comprobante de <strong className="text-slate-800 dark:text-slate-100">{estudianteAccion}</strong> por {recursoAccion}.
              El estudiante podrá enviar uno nuevo.
            </p>
            <label htmlFor="motivo-rechazo-comprobante" className={`mt-4 mb-1.5 block font-semibold ${tituloSeccionAdmin}`}>
              Motivo del rechazo <span className="font-normal text-slate-400">(obligatorio, 3–200 caracteres)</span>
            </label>
            <textarea
              id="motivo-rechazo-comprobante"
              rows={3}
              value={motivo}
              maxLength={200}
              onChange={(evento) => setMotivo(evento.target.value)}
              className="w-full resize-y rounded-lg border border-polirent-cyan/35 bg-white px-3 py-2 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
            />
            <p className="mt-1 text-right text-xs text-slate-400">{motivo.length}/200 (mínimo 3 caracteres)</p>
          </>
        )}
      </DialogoConfirmacion>
    </section>
  )
}


================================================

ARCHIVO: src\components\admin\PenalizacionesAdmin.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import PenalizacionesAdmin from './PenalizacionesAdmin.jsx'
import * as penalizacionService from '../../services/penalizacionService.js'

vi.mock('../../services/penalizacionService.js', () => ({
  listarPenalizaciones: vi.fn(),
  pagarPenalizacion: vi.fn(),
  rechazarComprobante: vi.fn(),
}))

const PENALIZACIONES = [
  {
    _id: 'p1',
    tipo: 'atraso',
    monto: 4.5,
    dias: 2,
    descripcion: 'Atraso de 2 días',
    estado: 'pendiente',
    createdAt: '2026-09-12T10:24:00.000Z',
    usuario: { nombres: 'Carlos', apellidos: 'Méndez', correo: 'carlos@epn.edu.ec', cedula: '1723456789' },
    recurso: { nombre: 'Multímetro digital', categoria: 'tecnico', precio: 45 },
    prestamo: { _id: '64b0000000000000000000a1' },
  },
  {
    _id: 'p2',
    tipo: 'danio',
    monto: 9,
    descripcion: 'Daño reportado',
    estado: 'pagada',
    createdAt: '2026-09-10T09:00:00.000Z',
    fechaPago: '2026-09-11T09:00:00.000Z',
    usuario: { nombres: 'María', apellidos: 'López', correo: 'maria@epn.edu.ec', cedula: '1712345678' },
    recurso: { nombre: 'Libro de cálculo', categoria: 'academico', precio: 20 },
    prestamo: { _id: '64b0000000000000000000a2' },
  },
]
const PENALIZACION_EN_REVISION = {
  _id: 'p3',
  tipo: 'danio',
  monto: 7.25,
  descripcion: 'Daño reportado',
  estado: 'en_revision',
  createdAt: '2026-09-13T10:24:00.000Z',
  usuario: { nombres: 'Ana', apellidos: 'Paz', correo: 'ana@epn.edu.ec' },
  recurso: { nombre: 'Proyector' },
  comprobante: {
    url: 'https://ejemplo.test/comprobante.png',
    subidoEn: '2026-09-14T10:24:00.000Z',
    referencia: 'TRX-123',
    observaciones: 'Transferencia de reposición',
  },
}
const PENALIZACION_PARCIAL = {
  _id: 'p4',
  tipo: 'compuesta',
  monto: 10,
  montoPendiente: 4,
  estado: 'parcial',
  createdAt: '2026-09-15T10:24:00.000Z',
  usuario: { nombres: 'Elena', apellidos: 'Paz', correo: 'elena@epn.edu.ec' },
  recurso: { nombre: 'Proyector' },
  componentes: [
    { tipo: 'danio', monto: 6, estado: 'pagada' },
    { tipo: 'atraso', monto: 4, estado: 'en_revision' },
  ],
}

const renderSeccion = (props = {}) =>
  render(
    <MemoryRouter>
      <PenalizacionesAdmin
        total={PENALIZACIONES.length}
        totalPendiente={4.5}
        totalEnRevision={0}
        cargando={false}
        error=""
        penalizaciones={PENALIZACIONES}
        onActualizar={vi.fn()}
        {...props}
      />
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  penalizacionService.pagarPenalizacion.mockResolvedValue({ msg: 'Pago registrado correctamente' })
  penalizacionService.rechazarComprobante.mockResolvedValue({ msg: 'Comprobante rechazado correctamente' })
})

describe('Penalizaciones del administrador', () => {
  test('mantiene acciones disponibles para componentes de grupos parciales y confirma el saldo abierto', async () => {
    const user = userEvent.setup()
    renderSeccion({ total: 1, totalPendiente: 0, totalEnRevision: 4, penalizaciones: [PENALIZACION_PARCIAL] })

    const tabla = within(screen.getByRole('table', { name: 'Listado de penalizaciones registradas' }))
    expect(tabla.getByText('Daño + Atraso')).toBeInTheDocument()
    expect(tabla.getByText('Parcial')).toBeInTheDocument()
    const botonRegistrar = screen.getByRole('button', { name: 'Registrar pago de Elena Paz por Proyector' })
    expect(botonRegistrar).toHaveTextContent(/^Registrar$/)
    await user.click(botonRegistrar)
    const dialogoPago = within(screen.getByRole('alertdialog'))
    expect(dialogoPago.getByText(/\$.*4,00/)).toBeInTheDocument()
    await user.click(dialogoPago.getByRole('button', { name: 'Volver' }))

    const botonRechazar = screen.getByRole('button', { name: 'Rechazar comprobante de Elena Paz por Proyector' })
    expect(botonRechazar).toHaveTextContent(/^Rechazar$/)
    await user.click(botonRechazar)
    expect(screen.getByRole('alertdialog')).toHaveTextContent('El estudiante podrá enviar uno nuevo.')
  })

  test('muestra solo las columnas solicitadas y permite abrir el detalle de cada registro', () => {
    renderSeccion()

    const seccion = within(screen.getByRole('region', { name: 'Penalizaciones' }))
    const tabla = within(screen.getByRole('table', { name: 'Listado de penalizaciones registradas' }))
    expect(seccion.getByText('2 registros')).toBeInTheDocument()
    expect(tabla.getAllByRole('columnheader').map((header) => header.textContent)).toEqual([
      'ID', 'Estudiante', 'Tipo', 'Monto', 'Precio del recurso', 'Estado', 'Acciones',
    ])
    expect(tabla.getByText('Carlos Méndez')).toBeInTheDocument()
    expect(tabla.getByText('Atraso')).toBeInTheDocument()
    expect(tabla.getByText('$4,50')).toBeInTheDocument()
    expect(tabla.getByText('$45,00')).toBeInTheDocument()
    expect(tabla.getByText('Pendiente')).toBeInTheDocument()
    expect(tabla.queryByText('carlos@epn.edu.ec')).not.toBeInTheDocument()
    expect(tabla.queryByText('Multímetro digital')).not.toBeInTheDocument()
    const filas = tabla.getAllByRole('row')
    expect(within(filas[1]).getAllByRole('cell')[0]).toHaveTextContent('1')
    expect(within(filas[1]).getByRole('link', { name: 'Ver detalle de penalización de Carlos Méndez' }))
      .toHaveAttribute('href', '/admin/penalizaciones/p1')
    expect(within(filas[1]).getByRole('button', { name: 'Registrar pago de Carlos Méndez por Multímetro digital' })).toBeInTheDocument()
    expect(within(filas[2]).getAllByRole('cell')[0]).toHaveTextContent('2')
    expect(within(filas[2]).getByRole('link', { name: 'Ver detalle de penalización de María López' }))
      .toHaveAttribute('href', '/admin/penalizaciones/p2')
  })

  test('filtra por estudiante, estado y rango de fechas', async () => {
    const user = userEvent.setup()
    renderSeccion()
    const tabla = screen.getByRole('table', { name: 'Listado de penalizaciones registradas' })

    await user.type(screen.getByRole('searchbox', { name: 'Buscar por estudiante' }), 'mendez')
    expect(within(tabla).getByText('Carlos Méndez')).toBeInTheDocument()
    expect(within(tabla).queryByText('María López')).not.toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox', { name: 'Buscar por estudiante' }))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'pagada')
    expect(within(tabla).getByText('María López')).toBeInTheDocument()
    expect(within(tabla).queryByText('Carlos Méndez')).not.toBeInTheDocument()

    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), '')
    await user.type(screen.getByLabelText('Fecha desde'), '2026-09-11')
    expect(within(tabla).getByText('Carlos Méndez')).toBeInTheDocument()
    expect(within(tabla).queryByText('María López')).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText('Fecha desde'))
    await user.type(screen.getByLabelText('Fecha hasta'), '2026-09-11')
    expect(within(tabla).getByText('María López')).toBeInTheDocument()
    expect(within(tabla).queryByText('Carlos Méndez')).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText('Fecha hasta'))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por tipo de recurso' }), 'academico')
    expect(within(tabla).getByText('María López')).toBeInTheDocument()
    expect(within(tabla).queryByText('Carlos Méndez')).not.toBeInTheDocument()
    const filasFiltradas = within(tabla).getAllByRole('row')
    expect(within(filasFiltradas[1]).getAllByRole('cell')[0]).toHaveTextContent('1')
  })

  test('solicita confirmación antes de registrar un pago y actualiza la lista', async () => {
    const user = userEvent.setup()
    const onActualizar = vi.fn()
    renderSeccion({ onActualizar })

    await user.click(screen.getByRole('button', { name: 'Registrar pago de Carlos Méndez por Multímetro digital' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    expect(dialogo.getByText(/¿Confirmas el pago de/)).toBeInTheDocument()
    await user.click(dialogo.getByRole('button', { name: 'Sí, registrar pago' }))

    expect(penalizacionService.pagarPenalizacion).toHaveBeenCalledWith('p1')
    expect(await screen.findByText('Pago registrado correctamente')).toBeInTheDocument()
    expect(onActualizar).toHaveBeenCalledOnce()
  })

  test('filtra la cola en revisión y muestra el comprobante y sus datos', async () => {
    const user = userEvent.setup()
    renderSeccion({
      total: 3,
      totalEnRevision: 7.25,
      penalizaciones: [...PENALIZACIONES, PENALIZACION_EN_REVISION],
    })
    const tabla = screen.getByRole('table', { name: 'Listado de penalizaciones registradas' })

    expect(screen.getByText(/En revisión:/)).toHaveTextContent('$7,25')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'en_revision')

    const fila = within(tabla).getAllByRole('row')[1]
    expect(within(fila).getByText('Ana Paz')).toBeInTheDocument()
    expect(within(fila).getByText('En revisión')).toBeInTheDocument()
    expect(within(fila).getByRole('link', { name: 'Ver detalle de penalización de Ana Paz' }))
      .toHaveAttribute('href', '/admin/penalizaciones/p3')
  })

  test('permite registrar el pago de una penalización en revisión', async () => {
    const user = userEvent.setup()
    const onActualizar = vi.fn()
    renderSeccion({
      total: 1,
      totalPendiente: 0,
      totalEnRevision: 7.25,
      penalizaciones: [PENALIZACION_EN_REVISION],
      onActualizar,
    })

    await user.click(screen.getByRole('button', { name: 'Registrar pago de Ana Paz por Proyector' }))
    await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Sí, registrar pago' }))

    expect(penalizacionService.pagarPenalizacion).toHaveBeenCalledWith('p3')
    expect(onActualizar).toHaveBeenCalledOnce()
  })

  test('no ofrece la acción de anular en penalizaciones pendientes ni en revisión', () => {
    renderSeccion({
      total: 2,
      penalizaciones: [PENALIZACIONES[0], PENALIZACION_EN_REVISION],
    })
    const filas = within(screen.getByRole('table', { name: 'Listado de penalizaciones registradas' })).getAllByRole('row')

    expect(within(filas[1]).queryByRole('button', { name: /Anular/ })).not.toBeInTheDocument()
    expect(within(filas[2]).queryByRole('button', { name: /Anular/ })).not.toBeInTheDocument()
  })

  test('rechaza un comprobante con motivo obligatorio de 3 a 200 caracteres', async () => {
    const user = userEvent.setup()
    const onActualizar = vi.fn()
    renderSeccion({
      total: 1,
      totalPendiente: 0,
      totalEnRevision: 7.25,
      penalizaciones: [PENALIZACION_EN_REVISION],
      onActualizar,
    })

    await user.click(screen.getByRole('button', { name: 'Rechazar comprobante de Ana Paz por Proyector' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    const motivo = dialogo.getByLabelText(/Motivo del rechazo/)
    const confirmar = dialogo.getByRole('button', { name: 'Sí, rechazar comprobante' })
    expect(confirmar).toBeDisabled()

    await user.type(motivo, 'No')
    expect(confirmar).toBeDisabled()
    await user.type(motivo, ' se lee')
    expect(confirmar).toBeEnabled()
    await user.click(confirmar)

    expect(penalizacionService.rechazarComprobante).toHaveBeenCalledWith('p3', 'No se lee')
    expect(await screen.findByText('Comprobante rechazado correctamente')).toBeInTheDocument()
    expect(onActualizar).toHaveBeenCalledOnce()
  })

  test('muestra un estado vacío cuando aún no hay registros', () => {
    renderSeccion({ total: 0, totalPendiente: 0, penalizaciones: [] })
    expect(screen.getByText('Aún no hay penalizaciones registradas.')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\components\admin\ReporteRapido.jsx
================================================

import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { tarjetaAdmin } from '../dashboard/comunes.jsx'

const btnReporte = 'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-polirent-lime px-5 py-2.5 text-sm font-bold text-polirent-deep shadow-md shadow-polirent-lime/20 transition-colors hover:bg-[#c7eb00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'

/* ---------- Descarga del reporte CSV (solicitudes + inventario) ---------- */
export default function ReporteRapido({ onReporte, deshabilitado }) {
  return (
    <section aria-labelledby="titulo-reporte" className={`${tarjetaAdmin} p-5`}>
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-polirent-cyan/20 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan">
          <Icon size={24}>{iconos.solicitudes}</Icon>
        </span>
        <div>
          <h2 id="titulo-reporte" className="font-bold text-polirent-cyan dark:text-polirent-cyan">
            Reporte rápido
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Descarga las solicitudes y el inventario en un archivo CSV que puedes abrir en Excel.
          </p>
        </div>
      </div>
      <button type="button" onClick={onReporte} disabled={deshabilitado} className={`${btnReporte} mt-4`}>
        <Icon size={16}>{iconos.descargar}</Icon> Generar reporte
      </button>
    </section>
  )
}


================================================

ARCHIVO: src\components\admin\ResumenInventario.jsx
================================================

import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { CabeceraSeccion, EnlaceVer, Esqueleto, tarjetaAdmin } from '../dashboard/comunes.jsx'

const pastilla = 'inline-block min-w-10 rounded-full px-2.5 py-0.5 text-center text-xs font-semibold tabular-nums'

/* ---------- Inventario por categoría (también sirve como vista en tabla del anillo) ---------- */
export default function ResumenInventario({ inventario, cargando }) {
  return (
    <section id="inventario" aria-labelledby="titulo-inventario" className={`${tarjetaAdmin} h-full scroll-mt-24 overflow-hidden`}>
      <div className="p-5 pb-4">
        <CabeceraSeccion
          id="titulo-inventario"
          titulo="Resumen de inventario"
          tema="admin"
          enlace={<EnlaceVer to="/admin/recursos" tema="admin">Ver inventario completo</EnlaceVer>}
        />
      </div>
      {cargando ? (
        <Esqueleto className="mx-5 mb-5 h-40" />
      ) : (
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="bg-white text-xs font-bold text-polirent-deep dark:bg-slate-800/80 dark:text-slate-100">
              <tr>
                <th scope="col" className="px-5 py-3">
                  Categoría
                </th>
                <th scope="col" className="px-3 py-3 text-center">
                  Total
                </th>
                <th scope="col" className="px-3 py-3 text-center">
                  Disponibles
                </th>
                <th scope="col" className="px-3 py-3 text-center">
                  En uso
                </th>
                <th scope="col" className="w-10 px-3 py-3">
                  <span className="sr-only">Ver</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {inventario.map(({ categoria, total, disponibles, enUso }) => (
                <tr key={categoria.valor} className="text-slate-700 dark:text-slate-200">
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-3 font-semibold text-polirent-deep dark:text-white">
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${categoria.tono}`}>
                        <Icon size={18}>{categoria.icono}</Icon>
                      </span>
                      {categoria.plural}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-center font-bold tabular-nums text-polirent-deep dark:text-polirent-lime">{total}</td>
                  <td className="px-3 py-3 text-center">
                    <span className={`${pastilla} bg-polirent-lime text-polirent-deep dark:bg-polirent-lime/15 dark:text-polirent-lime`}>{disponibles}</span>
                  </td>
                  <td className="px-3 py-3 text-center">
                    <span className={`${pastilla} bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan`}>{enUso}</span>
                  </td>
                  <td className="px-3 py-3">
                    <Link
                      to={`/admin/recursos?categoria=${categoria.valor}`}
                      aria-label={`Ver recursos ${categoria.plural.toLowerCase()}`}
                      className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-polirent-cyan"
                    >
                      <Icon size={16}>{iconos.derecha}</Icon>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}


================================================

ARCHIVO: src\components\admin\SolicitudesRecientes.jsx
================================================

import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import EtiquetaPrestamo from '../prestamos/EtiquetaPrestamo.jsx'
import { iconos } from '../layout/iconos.jsx'
import { CabeceraSeccion, Esqueleto, tarjetaAdmin } from '../dashboard/comunes.jsx'
import { buscarCategoria } from '../../utils/recursos.jsx'
import { formatearFechaHora } from '../../utils/prestamos.js'
import { codigoSolicitud } from '../../utils/reporte.js'

const accion =
  'grid h-9 w-9 place-items-center rounded-lg text-polirent-deep/80 transition-colors hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-40 dark:text-polirent-cyan/80 dark:hover:text-polirent-cyan'

/* ---------- Últimas solicitudes con acciones de aprobar / rechazar (HU-003) ---------- */
export default function SolicitudesRecientes({ prestamos, cargando, procesando, onAprobar, onRechazar, limite = 6 }) {
  const recientes = [...prestamos].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, limite)

  let contenido
  if (cargando) {
    contenido = (
      <div className="space-y-2 p-4">
        {[0, 1, 2, 3].map((i) => (
          <Esqueleto key={i} className="h-10" />
        ))}
      </div>
    )
  } else if (!recientes.length) {
    contenido = <p className="p-6 text-sm text-slate-600 dark:text-slate-300">Aún no hay solicitudes de préstamo.</p>
  } else {
    contenido = (
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="bg-white text-xs font-bold text-polirent-deep dark:bg-slate-800/80 dark:text-slate-100">
            <tr>
              {['ID', 'Usuario', 'Recurso', 'Tipo', 'Fecha solicitud', 'Estado'].map((columna) => (
                <th key={columna} scope="col" className={`px-3 py-3 whitespace-nowrap ${['Tipo', 'Estado'].includes(columna) ? 'text-center' : ''} ${['ID', 'Tipo'].includes(columna) ? 'hidden 2xl:table-cell' : ''}`}>
                  {columna}
                </th>
              ))}
              <th scope="col" className="px-3 py-3 text-center">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {recientes.map((p) => {
              const usuario = [p.usuario?.nombres?.split(' ')[0], p.usuario?.apellidos?.split(' ')[0]].filter(Boolean).join(' ') || '—'
              const recurso = p.recurso?.nombre ?? 'Recurso eliminado'
              const pendiente = p.estado === 'pendiente'
              return (
                <tr key={p._id} className="text-slate-700 dark:text-slate-200">
                  <td className="hidden px-3 py-3 font-mono text-xs whitespace-nowrap text-slate-600 2xl:table-cell dark:text-slate-300">{codigoSolicitud(p)}</td>
                  <td className="px-3 py-3 font-semibold whitespace-nowrap text-polirent-deep dark:text-white">{usuario}</td>
                  <td className="max-w-44 truncate px-3 py-3" title={recurso}>
                    {recurso}
                  </td>
                  <td className="hidden px-3 py-3 text-center 2xl:table-cell">{p.recurso ? buscarCategoria(p.recurso.categoria).etiqueta : '—'}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{formatearFechaHora(p.createdAt)}</td>
                  <td className="px-3 py-3 text-center">
                    <EtiquetaPrestamo estado={p.estado} />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex justify-center gap-1">
                      {pendiente && (
                        <>
                          <button
                            type="button"
                            onClick={() => onAprobar(p)}
                            disabled={procesando}
                            aria-label={`Aprobar solicitud de ${usuario} para ${recurso}`}
                            title="Aprobar"
                            className={accion}
                          >
                            <Icon size={18}>{iconos.check}</Icon>
                          </button>
                          <button
                            type="button"
                            onClick={() => onRechazar(p)}
                            disabled={procesando}
                            aria-label={`Rechazar solicitud de ${usuario} para ${recurso}`}
                            title="Rechazar"
                            className={accion}
                          >
                            <Icon size={18}>{iconos.cerrar}</Icon>
                          </button>
                        </>
                      )}
                      {p.recurso?._id && (
                        <Link
                          to={`/recursos/${p.recurso._id}`}
                          aria-label={`Ver ${recurso}`}
                          title="Ver recurso"
                          className={accion}
                        >
                          <Icon size={18}>{iconos.ojo}</Icon>
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <section id="solicitudes-recientes" aria-labelledby="titulo-solicitudes-recientes" className={`${tarjetaAdmin} scroll-mt-24 overflow-hidden`}>
      <div className="p-5 pb-4">
        <CabeceraSeccion id="titulo-solicitudes-recientes" titulo="Solicitudes recientes" tema="admin" />
      </div>
      {contenido}
    </section>
  )
}


================================================

ARCHIVO: src\components\admin\UltimasActividades.jsx
================================================

import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { CabeceraSeccion, Esqueleto, tarjetaAdmin } from '../dashboard/comunes.jsx'
import { haceCuanto } from '../../utils/estadisticas.js'

const ESTILO = {
  nueva: { icono: iconos.solicitudes, tono: 'bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan' },
  aprobada: { icono: iconos.check, tono: 'bg-polirent-lime text-polirent-deep dark:bg-polirent-lime/15 dark:text-polirent-lime' },
  entrega: { icono: iconos.bolsa, tono: 'bg-polirent-deep text-white dark:bg-polirent-cyan/15 dark:text-polirent-cyan' },
  devolucion: { icono: iconos.devolucion, tono: 'bg-polirent-pink/15 text-polirent-deep dark:bg-polirent-pink/15 dark:text-polirent-pink' },
  rechazada: { icono: iconos.equis, tono: 'bg-polirent-pink/15 text-polirent-deep dark:bg-polirent-pink/15 dark:text-polirent-pink' },
  cancelada: { icono: iconos.equis, tono: 'bg-slate-100 text-slate-500 dark:bg-slate-500/15 dark:text-slate-400' },
  recurso: { icono: iconos.mas, tono: 'bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/15 dark:text-polirent-cyan' },
}

/* ---------- Actividad reciente de solicitudes y recursos ---------- */
export default function UltimasActividades({ actividades, ahora, cargando }) {
  return (
    <section aria-labelledby="titulo-actividades" className={`${tarjetaAdmin} h-full p-5`}>
      <CabeceraSeccion id="titulo-actividades" titulo="Últimas actividades" tema="admin" />
      {cargando ? (
        <div className="mt-4 space-y-3">
          {[0, 1, 2].map((i) => (
            <Esqueleto key={i} className="h-12" />
          ))}
        </div>
      ) : actividades.length ? (
        <ul className="mt-3 divide-y divide-slate-200 dark:divide-slate-800">
          {actividades.map((a) => {
            const { icono, tono } = ESTILO[a.tipo] ?? ESTILO.nueva
            return (
              <li key={a.id} className="flex items-start gap-3 py-3">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${tono}`}>
                  <Icon size={16} stroke={2.4}>{icono}</Icon>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-polirent-deep dark:text-white">{a.titulo}</span>
                  <span className="block truncate text-xs text-slate-600 dark:text-slate-300">{a.detalle}</span>
                </span>
                <span className="shrink-0 text-xs text-slate-600 dark:text-slate-400">{haceCuanto(a.fecha, ahora)}</span>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Todavía no hay actividad registrada.</p>
      )}
    </section>
  )
}


================================================

ARCHIVO: src\components\Alerta.jsx
================================================

import Icon from './Icon.jsx'
import { icons } from './auth/authStyles.jsx'

const ESTILOS = {
  error: 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/30',
  exito: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30',
}

/* ---------- Mensaje de respuesta del backend (error o éxito) ---------- */
export default function Alerta({ tipo = 'error', children, className = '' }) {
  if (!children) return null
  return (
    <div
      role={tipo === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2 rounded-lg px-4 py-3 text-sm font-medium ring-1 ${ESTILOS[tipo]} ${className}`}
    >
      {tipo === 'exito' && <Icon size={18} className="mt-px shrink-0">{icons.check}</Icon>}
      <span>{children}</span>
    </div>
  )
}


================================================

ARCHIVO: src\components\auth\AuthLayout.jsx
================================================

import { Link } from 'react-router-dom'
import { icons } from './authStyles.jsx'
import emblem from '../../assets/images/EPN Tech Education Emblem.png'
import ThemeToggle from '../ThemeToggle.jsx'
import Icon from '../Icon.jsx'

/* ---------- Campo de formulario con icono y mensaje de error ---------- */
export function Field({ id, label, icon, error, hint, children, tema }) {
  return (
    <div>
      <label
        htmlFor={id}
        className={`mb-1.5 block text-sm font-semibold ${
          tema === 'panel' ? 'text-polirent-cyan' : 'text-epn-900 dark:text-slate-200'
        }`}
      >
        {label}
      </label>
      <div className="relative">
        <Icon
          size={18}
          className={`pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 ${
            error ? 'text-red-500' : 'text-slate-400'
          }`}
        >
          {icons[icon]}
        </Icon>
        {children}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{hint}</p>
      )}
    </div>
  )
}

/* ---------- Layout de pantalla dividida para login / registro ---------- */
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[1fr_1.15fr] dark:bg-slate-950">
      {/* Panel institucional */}
      <aside className="relative isolate hidden overflow-hidden bg-epn-900 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-epn-950 via-epn-900 to-epn-800" />
        <div className="absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl" />
        <svg
          className="pointer-events-none absolute right-0 bottom-0 -z-10 h-32 w-[28rem] text-brand-500/15"
          viewBox="0 0 320 100"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0 100 70 60l30 12 60-50 25 15 20-12 55 40 60 15v20z" />
        </svg>

        <Link to="/" className="flex items-center gap-2.5 text-white">
          <span className="text-2xl font-extrabold tracking-tight">PoliRent</span>
          <span className="ml-2 text-[11px] leading-tight text-slate-300">
            Escuela Politécnica
            <br />
            Nacional
          </span>
        </Link>

        <div className="max-w-md">
          <img src={emblem} alt="Emblema EPN" className="mb-8 h-28 w-auto drop-shadow-xl" />
          <h2 className="text-4xl leading-tight font-extrabold tracking-tight text-white">
            Tu proyecto, nuestras <span className="block text-brand-400">herramientas</span>
          </h2>
          <p className="mt-4 leading-relaxed text-slate-300">
            Accede al préstamo de recursos técnicos y manuales de la comunidad politécnica.
          </p>
          <p className="mt-8 -rotate-3 font-script text-3xl font-bold text-white">
            Más recursos, <span className="border-b-4 border-yellow-400">más aprendizaje</span>
          </p>
        </div>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} EPN. Todos los derechos reservados.
        </p>
      </aside>

      {/* Panel del formulario */}
      <main className="flex flex-col px-4 py-6 sm:px-8 lg:px-16">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-brand-400"
          >
            <Icon size={18}>{icons.back}</Icon> Volver al inicio
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/" className="text-xl font-extrabold tracking-tight text-epn-900 lg:hidden dark:text-white">
              PoliRent
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-epn-900 dark:text-white">{title}</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">{footer}</div>}
          </div>
        </div>
      </main>
    </div>
  )
}


================================================

ARCHIVO: src\components\auth\authStyles.jsx
================================================

export const icons = {
  back: <path d="M19 12H5M11 18l-6-6 6-6" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  id: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3" />
    </>
  ),
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  cap: (
    <>
      <path d="M2 9 12 4l10 5-10 5z" />
      <path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a10 10 0 0 0 5.4-1.6" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </>
  ),
  check: <path d="m5 12 5 5L20 7" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  recursos: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  logout: (
    <>
      <path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" />
      <path d="M16 17l5-5-5-5M21 12H9" />
    </>
  ),
}

export const btnSecondary =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'

/* ---------- Clases reutilizables ---------- */
export const btnPrimary =
  'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-500/25 transition-colors hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-60'

/* ---------- Select o textarea sin icono a la izquierda ---------- */
export const selectClass =
  'w-full appearance-none rounded-lg border border-slate-300 bg-white py-2.5 pr-10 pl-3 text-sm text-slate-800 transition-colors focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'

/* ---------- Clase para inputs según estado de error ---------- */
// conIcono: deja espacio para el icono de la izquierda; conFlecha: para la flecha de un <select>
export const inputClass = (error, conIcono = true, conFlecha = false) =>
  `w-full rounded-lg border bg-white py-2.5 ${conFlecha ? 'appearance-none pr-10' : 'pr-3'} ${conIcono ? 'pl-10' : 'pl-3'} text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:ring-4 focus:outline-none dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 ${
    error
      ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
      : 'border-slate-300 focus:border-polirent-cyan focus:ring-polirent-cyan/15 dark:border-slate-700'
  }`

/* ---------- Pestaña tipo píldora (filtros por estado, secciones de la cuenta) ---------- */
export const pestana = (activa) =>
  `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    activa
      ? 'bg-epn-900 text-white shadow-sm dark:bg-brand-500'
      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
  }`


================================================

ARCHIVO: src\components\auth\PasswordInput.jsx
================================================

import { useState } from 'react'
import Icon from '../Icon.jsx'
import { icons, inputClass } from './authStyles.jsx'

// En React 19 `ref` llega como prop, así que funciona directo con register() de react-hook-form
export default function PasswordInput({ error, ...props }) {
  const [visible, setVisible] = useState(false)

  return (
    <>
      <input
        {...props}
        type={visible ? 'text' : 'password'}
        aria-invalid={!!error}
        aria-describedby={error ? `${props.id}-error` : undefined}
        className={`${inputClass(error)} pr-11`}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition-colors hover:text-brand-600"
        aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
      >
        <Icon size={18}>{visible ? icons.eyeOff : icons.eye}</Icon>
      </button>
    </>
  )
}


================================================

ARCHIVO: src\components\Avatar.jsx
================================================

import { iniciales } from '../utils/usuario.js'

const tamanos = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-16 w-16 text-xl',
  xl: 'h-28 w-28 text-4xl',
}

/* ---------- Avatar del usuario con sus iniciales (aún no hay foto de perfil) ---------- */
export default function Avatar({ usuario, tamano = 'md', className = '' }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full bg-linear-to-br from-brand-500 to-epn-800 font-bold tracking-wide text-white ring-2 ring-white dark:ring-slate-800 ${tamanos[tamano]} ${className}`}
      aria-hidden="true"
    >
      {iniciales(usuario)}
    </span>
  )
}


================================================

ARCHIVO: src\components\dashboard\Bienvenida.jsx
================================================

/* ---------- Banner de bienvenida (degradado institucional, sin fotografía) ---------- */
export default function Bienvenida({ usuario }) {
  const nombre = usuario?.nombres?.split(' ')[0] ?? 'estudiante'
  return (
    <section
      aria-labelledby="titulo-bienvenida"
      className="relative overflow-hidden rounded-2xl bg-linear-to-br from-polirent-deep via-[#026580] to-[#014E6A] px-6 py-8 text-white shadow-lg shadow-polirent-deep/20 sm:px-8 dark:from-[#012434] dark:via-polirent-deep dark:to-[#026580] dark:ring-1 dark:ring-polirent-cyan/20"
    >
      {/* siluetas de montaña, el mismo motivo de la landing */}
      <svg
        className="pointer-events-none absolute right-0 bottom-0 h-3/4 w-full text-white/5 sm:w-3/4"
        viewBox="0 0 320 100"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0 100 70 55l30 12 60-52 25 15 20-12 55 40 60 15v27z" />
        <path d="M60 100 140 48l40 20 50-30 90 62z" opacity="0.6" />
      </svg>
      <div className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-polirent-pink/20 blur-3xl" aria-hidden="true" />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h1 id="titulo-bienvenida" className="text-3xl font-extrabold tracking-tight text-polirent-cyan sm:text-4xl">
            ¡Hola, {nombre}! <span aria-hidden="true">👋</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
            Aquí puedes gestionar tus préstamos, explorar recursos y descubrir recomendaciones que se adapten a tus
            necesidades.
          </p>
          <p className="mt-5 inline-flex max-w-full items-center rounded-lg bg-polirent-cyan/10 px-3 py-1.5 text-xs font-semibold text-slate-100 ring-1 ring-polirent-cyan/30 backdrop-blur">
            <span className="truncate">
              Escuela Politécnica Nacional{usuario?.facultad ? ` · ${usuario.facultad}` : ''}
            </span>
          </p>
        </div>
        <p className="hidden max-w-xs -rotate-6 text-right font-script text-3xl leading-tight font-bold text-white md:block">
          Grandes proyectos comienzan con los recursos adecuados
          <svg className="mt-1 ml-auto h-3 w-40 text-white/90" viewBox="0 0 160 12" fill="none" aria-hidden="true">
            <path d="M2 10C40 3 100 1 158 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </p>
      </div>
    </section>
  )
}


================================================

ARCHIVO: src\components\dashboard\comunes.jsx
================================================

import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'

export const tarjeta = 'rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800'
export const tarjetaPanel = 'rounded-2xl bg-polirent-surface shadow-sm ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:ring-polirent-cyan/20'
export const tituloPaginaPanel = 'text-3xl font-extrabold tracking-tight text-polirent-cyan dark:text-polirent-cyan'
export const subtituloPaginaPanel = 'mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400'
export const tituloSeccionPanel = 'text-lg font-bold text-polirent-cyan dark:text-polirent-cyan'
export const cabeceraTablaPanel = 'bg-[#e2f3f7] text-polirent-deep dark:bg-slate-800 dark:text-slate-100'
export const botonPanel =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-polirent-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-50 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]'
export const botonAccionPanel =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-polirent-deep px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-50 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]'

export const tarjetaAdmin = 'rounded-2xl bg-polirent-surface shadow-sm ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:ring-polirent-cyan/20'
export const tituloPaginaAdmin = 'text-3xl font-extrabold tracking-tight text-polirent-cyan dark:text-polirent-cyan'
export const subtituloPaginaAdmin = 'mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400'
export const tituloSeccionAdmin = 'text-lg font-bold text-polirent-cyan dark:text-polirent-cyan'
export const cabeceraTablaAdmin = 'bg-[#e2f3f7] text-polirent-deep dark:bg-slate-800 dark:text-slate-100'
export const botonAdmin =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-polirent-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-50 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]'

/* ---------- Enlace pequeño "Ver todos →" de las cabeceras ---------- */
export function EnlaceVer({ to, children, className = '' }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-1 text-xs font-semibold text-polirent-deep hover:text-[#01384f] hover:underline dark:text-polirent-cyan dark:hover:text-[#68d2e3] ${className}`}
    >
      {children}
      <Icon size={14}>{iconos.flecha}</Icon>
    </Link>
  )
}

/* ---------- Cabecera de una sección con título y enlace opcional ---------- */
export function CabeceraSeccion({ id, titulo, subtitulo, icono, enlace }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        {icono && (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-polirent-cyan text-[#012434] shadow-md shadow-polirent-cyan/20">
            <Icon size={20}>{icono}</Icon>
          </span>
        )}
        <div>
          <h2 id={id} className={tituloSeccionPanel}>
            {titulo}
          </h2>
          {subtitulo && <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{subtitulo}</p>}
        </div>
      </div>
      {enlace}
    </div>
  )
}

/* ---------- Bloque gris animado mientras llegan los datos ---------- */
export function Esqueleto({ className = '' }) {
  return <div className={`animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800 ${className}`} aria-hidden="true" />
}


================================================

ARCHIVO: src\components\dashboard\RecomendacionesParaTi.jsx
================================================

import TarjetaRecomendada from '../recomendaciones/TarjetaRecomendada.jsx'
import { iconos } from '../layout/iconos.jsx'
import { CabeceraSeccion, EnlaceVer, Esqueleto, tarjetaPanel } from './comunes.jsx'

/* ---------- Recomendaciones según la facultad y el historial (HU-009) ---------- */
export default function RecomendacionesParaTi({ cargando, error, lista }) {
  let contenido
  if (cargando) {
    contenido = (
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Esqueleto key={i} className="h-56" />
        ))}
      </div>
    )
  } else if (error) {
    contenido = <p className="text-sm text-slate-500 dark:text-slate-400">{error}</p>
  } else if (!lista.length) {
    contenido = (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Aún no tenemos sugerencias para ti. Cuéntale tu proyecto al asistente para recibir recomendaciones.
      </p>
    )
  } else {
    contenido = (
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {lista.map(({ recurso, razon }) => (
          <TarjetaRecomendada key={recurso._id} recurso={recurso} razon={razon} />
        ))}
      </div>
    )
  }

  return (
    <section
      id="recomendaciones"
      aria-labelledby="titulo-recomendaciones"
      className={`${tarjetaPanel} scroll-mt-24 space-y-5 bg-linear-to-b from-polirent-cyan/8 to-transparent p-5`}
    >
      <CabeceraSeccion
        id="titulo-recomendaciones"
        titulo="Recomendaciones para ti"
        subtitulo="Basadas en tu facultad y tu historial de préstamos."
        icono={iconos.check}
        enlace={<EnlaceVer to="/recomendaciones">Ver todas</EnlaceVer>}
      />
      {contenido}
    </section>
  )
}


================================================

ARCHIVO: src\components\dashboard\Resumen.jsx
================================================

import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { EnlaceVer, Esqueleto, tarjetaPanel } from './comunes.jsx'

/* ---------- Tarjeta con una cifra (dashboard del estudiante y del administrador) ---------- */
export function TarjetaResumen({ titulo, valor, detalle, icono, tono, enlace, cargando }) {
  return (
    <article className={`${tarjetaPanel} flex flex-col p-5`}>
      <div className="flex items-start gap-4">
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl shadow-md ${tono}`}>
          <Icon size={24}>{icono}</Icon>
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-polirent-cyan dark:text-polirent-cyan">{titulo}</h3>
          {cargando ? (
            <Esqueleto className="mt-2 h-7 w-10" />
          ) : (
            <p className="mt-1 text-2xl font-extrabold tabular-nums text-polirent-deep dark:text-polirent-lime">{valor}</p>
          )}
          <p className="text-xs text-slate-500 dark:text-slate-400">{detalle}</p>
        </div>
      </div>
      {enlace && (
        <EnlaceVer to={enlace.to} className="mt-4 self-end">
          {enlace.texto}
        </EnlaceVer>
      )}
    </article>
  )
}

/* ---------- Fila de cifras: solicitudes, préstamos, recomendaciones y devoluciones ---------- */
export default function Resumen({ activas, enPrestamo, recomendaciones, devoluciones, cargando, cargandoRecomendaciones }) {
  const tarjetas = [
    {
      titulo: 'Mis solicitudes',
      valor: activas,
      detalle: 'solicitudes activas',
      icono: iconos.cuenta,
      tono: 'bg-polirent-deep text-white shadow-polirent-deep/30',
      enlace: { to: '/solicitudes', texto: 'Ver todas' },
    },
    {
      titulo: 'En préstamo',
      valor: enPrestamo,
      detalle: 'recursos activos',
      icono: iconos.bolsa,
      tono: 'bg-polirent-cyan text-[#012434] shadow-polirent-cyan/30',
      enlace: { to: '/solicitudes?estado=prestamo', texto: 'Ver detalles' },
    },
    {
      titulo: 'Recomendaciones',
      valor: recomendaciones,
      detalle: 'recursos sugeridos para ti',
      icono: iconos.recomendaciones,
      tono: 'bg-polirent-pink text-polirent-deep shadow-polirent-pink/30',
      enlace: { to: '/recomendaciones', texto: 'Ver recomendaciones' },
      cargando: cargandoRecomendaciones,
    },
    {
      titulo: 'Próximas devoluciones',
      valor: devoluciones,
      detalle: 'en los próximos 3 días',
      icono: iconos.calendario,
      tono: 'bg-polirent-lime text-polirent-deep shadow-polirent-lime/30',
      enlace: { to: '/solicitudes?estado=prestamo', texto: 'Ver préstamos' },
    },
  ]
  return (
    <section aria-label="Resumen" className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
      {tarjetas.map((t) => (
        <TarjetaResumen key={t.titulo} cargando={cargando} {...t} />
      ))}
    </section>
  )
}


================================================

ARCHIVO: src\components\dashboard\TarjetaPerfil.jsx
================================================

import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import Avatar from '../Avatar.jsx'
import { iconos } from '../layout/iconos.jsx'
import { esAdministrador } from '../../store/authStore.js'
import { tarjetaPanel, tituloSeccionPanel } from './comunes.jsx'

/* ---------- Resumen de la cuenta con acceso a editar el perfil ---------- */
export default function TarjetaPerfil({ usuario }) {
  return (
    <section aria-labelledby="titulo-perfil" className={`${tarjetaPanel} p-5`}>
      <div className="flex items-center justify-between">
        <h2 id="titulo-perfil" className={tituloSeccionPanel}>
          Tu perfil
        </h2>
        <Link
          to="/perfil"
          aria-label="Configuración de cuenta"
          className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-polirent-cyan/10 hover:text-polirent-deep dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-polirent-cyan"
        >
          <Icon size={18}>{iconos.ajustes}</Icon>
        </Link>
      </div>
      <div className="mt-4 flex items-center gap-4">
        <Avatar usuario={usuario} tamano="lg" />
        <div className="min-w-0 text-sm">
          <p className="truncate font-bold text-polirent-deep dark:text-white">
            {usuario?.nombres} {usuario?.apellidos}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {esAdministrador(usuario) ? 'Administrador' : 'Estudiante'}
            {usuario?.facultad ? ` · ${usuario.facultad}` : ''}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">{usuario?.correo}</p>
        </div>
      </div>
      <Link
        to="/perfil"
        className="mt-4 inline-flex items-center gap-2 rounded-lg border border-polirent-cyan/40 px-3 py-1.5 text-xs font-semibold text-polirent-deep transition-colors hover:bg-polirent-cyan/10 dark:border-polirent-cyan/30 dark:text-polirent-cyan dark:hover:bg-slate-800"
      >
        <Icon size={14}>{iconos.lapiz}</Icon> Editar perfil
      </Link>
    </section>
  )
}


================================================

ARCHIVO: src\components\dashboard\UltimosMovimientos.jsx
================================================

import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { buscarEstadoPrestamo, formatearFechaHora } from '../../utils/prestamos.js'
import { CabeceraSeccion, EnlaceVer, Esqueleto, tarjetaPanel } from './comunes.jsx'

const ICONO_ESTADO = {
  pendiente: iconos.reloj,
  aprobado: iconos.check,
  entregado: iconos.bolsa,
  devuelto: iconos.devolucion,
  rechazado: iconos.equis,
  cancelado: iconos.equis,
}

/* ---------- Últimos cambios de estado de las solicitudes del estudiante ---------- */
export default function UltimosMovimientos({ prestamos, cargando, limite = 4 }) {
  const recientes = [...prestamos]
    .sort((a, b) => new Date(b.updatedAt ?? b.createdAt) - new Date(a.updatedAt ?? a.createdAt))
    .slice(0, limite)

  let contenido
  if (cargando) {
    contenido = (
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <Esqueleto key={i} className="h-14" />
        ))}
      </div>
    )
  } else if (!recientes.length) {
    contenido = <p className="text-sm text-slate-500 dark:text-slate-400">Todavía no has realizado solicitudes.</p>
  } else {
    contenido = (
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {recientes.map((p) => {
          const estado = buscarEstadoPrestamo(p.estado)
          const fila = (
            <>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${estado.tono}`}>
                <Icon size={18} stroke={2.4}>{ICONO_ESTADO[p.estado] ?? iconos.reloj}</Icon>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-polirent-cyan">{estado.movimiento}</span>
                <span className="block truncate text-xs text-slate-600 dark:text-slate-300">{p.recurso?.nombre ?? 'Recurso eliminado'}</span>
                <span className="block text-xs text-slate-400 dark:text-slate-500">{formatearFechaHora(p.updatedAt ?? p.createdAt)}</span>
              </span>
            </>
          )
          return (
            <li key={p._id}>
              <Link
                to={`/solicitudes/${p._id}`}
                className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
              >
                {fila}
                <Icon size={16} className="text-slate-400">{iconos.derecha}</Icon>
              </Link>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <section id="movimientos" aria-labelledby="titulo-movimientos" className={`${tarjetaPanel} scroll-mt-24 space-y-2 p-5`}>
      <CabeceraSeccion
        id="titulo-movimientos"
        titulo="Últimos movimientos"
        enlace={prestamos.length ? <EnlaceVer to="/solicitudes">Ver todos</EnlaceVer> : null}
      />
      {contenido}
    </section>
  )
}


================================================

ARCHIVO: src\components\DialogoComprobante.jsx
================================================

import { useCallback, useRef, useState } from 'react'
import Alerta from './Alerta.jsx'
import DialogoConfirmacion from './DialogoConfirmacion.jsx'
import IndicadorPasos from './IndicadorPasos.jsx'
import { obtenerMensajeError } from '../services/authService.js'
import { enviarComprobante } from '../services/penalizacionService.js'

const TIPOS_IMAGEN = ['image/jpeg', 'image/png', 'image/webp']
const TAMANO_MAXIMO = 2 * 1024 * 1024
const LIMITE_OBSERVACIONES = 200
const PASOS_COMPROBANTE = ['Método', 'Comprobante', 'Observaciones']
const CUENTAS_PAGO = [
  {
    id: 'polirent',
    etiqueta: 'PoliRent EPN — Banco Pichincha',
    banco: 'Banco Pichincha',
    tipo: 'Ahorros',
    numero: '2201234567',
    titular: 'PoliRent EPN',
  },
  {
    id: 'maigua',
    etiqueta: 'Maigua Aimacana Jairo Efrain',
    numero: '2212123186',
    titular: 'Maigua Aimacana Jairo Efrain',
    qr: true,
  },
]
const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

export default function DialogoComprobante({ penalizacion, onCerrar, onExito }) {
  const [archivo, setArchivo] = useState(null)
  const [metodoPago, setMetodoPago] = useState('deposito')
  const [cuentaPago, setCuentaPago] = useState(CUENTAS_PAGO[0].id)
  const [observaciones, setObservaciones] = useState('')
  const [error, setError] = useState('')
  const [procesando, setProcesando] = useState(false)
  const [paso, setPaso] = useState(1)
  const inputArchivo = useRef(null)

  const cerrar = useCallback(() => {
    setArchivo(null)
    setMetodoPago('deposito')
    setCuentaPago(CUENTAS_PAGO[0].id)
    setObservaciones('')
    setError('')
    setPaso(1)
    if (inputArchivo.current) inputArchivo.current.value = ''
    onCerrar()
  }, [onCerrar])

  const validarArchivo = () => {
    if (!archivo) {
      setError('Adjunta el comprobante de pago')
      return false
    }
    if (!TIPOS_IMAGEN.includes(archivo.type)) {
      setError('El comprobante debe ser una imagen JPG, PNG o WEBP')
      return false
    }
    if (archivo.size > TAMANO_MAXIMO) {
      setError('El comprobante no puede superar 2 MB')
      return false
    }
    return true
  }

  const avanzarPaso = () => {
    setError('')
    if (paso === 2 && !validarArchivo()) return
    setPaso((actual) => actual + 1)
  }

  const cuentaSeleccionada = CUENTAS_PAGO.find((cuenta) => cuenta.id === cuentaPago)

  const confirmar = async () => {
    if (paso < PASOS_COMPROBANTE.length) {
      avanzarPaso()
      return
    }

    setError('')
    if (!validarArchivo()) return
    if (observaciones.trim().length > LIMITE_OBSERVACIONES) {
      setError(`Las observaciones no deben superar los ${LIMITE_OBSERVACIONES} caracteres`)
      return
    }

    setProcesando(true)
    try {
      const respuesta = await enviarComprobante(penalizacion._id, {
        comprobante: archivo,
        metodoPago,
        observaciones: observaciones.trim(),
      })
      onExito(respuesta.msg)
      cerrar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setProcesando(false)
    }
  }

  return (
    <DialogoConfirmacion
      abierto={Boolean(penalizacion)}
      titulo="Enviar comprobante de pago"
      textoConfirmar={paso === PASOS_COMPROBANTE.length ? 'Enviar comprobante' : 'Siguiente'}
      textoCancelar="Cancelar"
      onAnterior={paso > 1 ? () => {
        setError('')
        setPaso((actual) => actual - 1)
      } : undefined}
      procesando={procesando}
      tonoConfirmar="principal"
      onConfirmar={confirmar}
      onCancelar={cerrar}
    >
      <p>
        Adjunta una foto legible del pago de <strong>{penalizacion?.recurso?.nombre ?? 'la penalización'}</strong>.
        El comprobante quedará en revisión hasta que la asociación confirme el pago.
      </p>
      <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-polirent-cyan/30 bg-polirent-cyan/5 px-4 py-3 dark:border-polirent-cyan/30 dark:bg-polirent-cyan/10">
        <span className="text-sm font-semibold text-polirent-deep dark:text-slate-200">
          Monto a depositar o transferir
        </span>
        <strong className="whitespace-nowrap text-lg text-polirent-deep dark:text-polirent-cyan">
          {formatearMoneda(penalizacion?.montoPendiente ?? penalizacion?.monto)}
        </strong>
      </div>
      <div className="mt-4">
        <IndicadorPasos pasos={PASOS_COMPROBANTE} actual={paso} />
      </div>
      {error && <Alerta className="mt-3">{error}</Alerta>}
      <div className="mt-4 space-y-4">
        <fieldset hidden={paso !== 1} className="space-y-3">
          <legend className="mb-2 font-semibold text-polirent-cyan">
            Método de pago <span className="text-red-600">*</span>
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { valor: 'deposito', etiqueta: 'Depósito' },
              { valor: 'transferencia', etiqueta: 'Transferencia' },
            ].map((opcion) => (
              <label
                key={opcion.valor}
                className={`cursor-pointer rounded-xl border p-3 text-sm font-semibold transition ${
                  metodoPago === opcion.valor
                    ? 'border-polirent-cyan bg-polirent-cyan/10 text-polirent-deep ring-2 ring-polirent-cyan/15 dark:border-polirent-cyan dark:bg-polirent-cyan/10 dark:text-polirent-cyan'
                    : 'border-slate-200 text-slate-700 hover:border-polirent-cyan/50 dark:border-slate-700 dark:text-slate-200'
                }`}
              >
                <input
                  type="radio"
                  name="metodo-pago"
                  value={opcion.valor}
                  checked={metodoPago === opcion.valor}
                  onChange={() => {
                    setMetodoPago(opcion.valor)
                    setError('')
                  }}
                  className="mr-2 accent-polirent-cyan"
                />
                {opcion.etiqueta}
              </label>
            ))}
          </div>
        </fieldset>

        {paso === 1 && (
          <div className="space-y-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-800/60">
              <label htmlFor="cuenta-pago" className="block font-bold text-polirent-cyan">
                Cuenta disponible
              </label>
              <select
                id="cuenta-pago"
                value={cuentaPago}
                onChange={(evento) => setCuentaPago(evento.target.value)}
                className="mt-2 min-h-10 w-full rounded-lg border border-polirent-cyan/35 bg-white px-3 text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
              >
                {CUENTAS_PAGO.map((cuenta) => (
                  <option key={cuenta.id} value={cuenta.id}>{cuenta.etiqueta}</option>
                ))}
              </select>
              <dl className="mt-3 grid gap-1 text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                {cuentaSeleccionada.banco && (
                  <>
                    <dt className="font-semibold">Banco</dt>
                    <dd>{cuentaSeleccionada.banco}</dd>
                  </>
                )}
                {cuentaSeleccionada.tipo && (
                  <>
                    <dt className="font-semibold">Tipo de cuenta</dt>
                    <dd>{cuentaSeleccionada.tipo}</dd>
                  </>
                )}
                <dt className="font-semibold">Número de cuenta</dt>
                <dd>{cuentaSeleccionada.numero}</dd>
                <dt className="font-semibold">Titular</dt>
                <dd>{cuentaSeleccionada.titular}</dd>
              </dl>
            </div>
            {metodoPago === 'transferencia' && (
              <div className="rounded-xl border border-polirent-cyan/25 bg-polirent-cyan/5 p-4 text-center dark:border-polirent-cyan/20 dark:bg-slate-800/60">
                <p className="font-bold text-epn-900 dark:text-white">QR para transferencia</p>
                {cuentaSeleccionada.qr ? (
                  <img
                    src="/images/qr-pago-maigua.png"
                    alt="Código QR de pago para Maigua Aimacana Jairo Efrain"
                    loading="lazy"
                    decoding="async"
                    className="mx-auto mt-3 h-56 w-56 max-w-full rounded-xl object-contain"
                  />
                ) : (
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    El código QR está disponible para la cuenta de Maigua Aimacana Jairo Efrain.
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        <div hidden={paso !== 2}>
          <label htmlFor="comprobante-pago" className="mb-1.5 block font-semibold text-polirent-cyan">
            Comprobante <span className="text-red-600">*</span>
          </label>
          <input
            ref={inputArchivo}
            id="comprobante-pago"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => {
              setArchivo(event.target.files?.[0] ?? null)
              setError('')
            }}
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-polirent-cyan/10 file:px-3 file:py-2 file:font-semibold file:text-polirent-deep hover:file:bg-polirent-cyan/20 dark:text-slate-300 dark:file:text-polirent-cyan"
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            JPG, PNG o WEBP; máximo 2 MB.
          </p>
        </div>
        <div hidden={paso !== 3}>
          <label htmlFor="observaciones-comprobante" className="mb-1.5 block font-semibold text-polirent-cyan">
            Observaciones <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <textarea
            id="observaciones-comprobante"
            rows={3}
            value={observaciones}
            maxLength={LIMITE_OBSERVACIONES}
            onChange={(event) => {
              setObservaciones(event.target.value)
              setError('')
            }}
            className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <p className="mt-1 text-right text-xs text-slate-400">
            {observaciones.length}/{LIMITE_OBSERVACIONES} caracteres
          </p>
          {archivo && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Archivo seleccionado: {archivo.name}
            </p>
          )}
        </div>
      </div>
    </DialogoConfirmacion>
  )
}


================================================

ARCHIVO: src\components\DialogoConfirmacion.jsx
================================================

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { btnSecondary } from './auth/authStyles.jsx'

/* ---------- Diálogo modal de confirmación (Escape o clic fuera cancela) ---------- */
export default function DialogoConfirmacion({
  abierto,
  titulo,
  children,
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  textoAnterior = 'Anterior',
  rol = 'alertdialog',
  excluirBarraLateral = false,
  procesando,
  confirmarDeshabilitado = false,
  tonoConfirmar = 'destructivo',
  onConfirmar,
  onAnterior,
  onCancelar,
}) {
  const botonCancelar = useRef(null)

  useEffect(() => {
    if (!abierto) return
    botonCancelar.current?.focus()
    const alPresionar = (e) => e.key === 'Escape' && !procesando && onCancelar()
    document.addEventListener('keydown', alPresionar)
    return () => document.removeEventListener('keydown', alPresionar)
  }, [abierto, procesando, onCancelar])

  if (!abierto) return null
  return createPortal(
    <div className={`fixed inset-0 z-[60] grid place-items-center p-4 ${excluirBarraLateral ? 'lg:left-64' : ''}`}>
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => !procesando && onCancelar()} aria-hidden="true" />
      <div
        role={rol}
        aria-modal="true"
        aria-labelledby="dialogo-titulo"
        aria-describedby="dialogo-descripcion"
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 motion-safe:animate-aparecer dark:bg-slate-900 dark:ring-slate-800"
      >
        <h2 id="dialogo-titulo" className="text-lg font-bold text-polirent-cyan">
          {titulo}
        </h2>
        <div id="dialogo-descripcion" className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {children}
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          {onAnterior && (
            <button type="button" onClick={onAnterior} disabled={procesando} className={btnSecondary}>
              {textoAnterior}
            </button>
          )}
          <button ref={botonCancelar} type="button" onClick={onCancelar} disabled={procesando} className={btnSecondary}>
            {textoCancelar}
          </button>
          <button
            type="button"
            onClick={onConfirmar}
            disabled={procesando || confirmarDeshabilitado}
            className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 ${
              tonoConfirmar === 'principal'
                ? 'bg-polirent-deep hover:bg-[#01384f] focus-visible:outline-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]'
                : 'bg-red-600 hover:bg-red-700 focus-visible:outline-red-600'
            }`}
          >
            {procesando ? 'Procesando…' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}


================================================

ARCHIVO: src\components\Icon.jsx
================================================

/* ---------- Icono base (SVG inline, estilo lineal) ---------- */
export default function Icon({ children, size = 20, stroke = 2, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}


================================================

ARCHIVO: src\components\IndicadorPasos.jsx
================================================

export default function IndicadorPasos({ pasos, actual }) {
  const progreso = pasos.length > 1 ? ((actual - 1) / (pasos.length - 1)) * 100 : 100
  const margen = `${50 / pasos.length}%`

  return (
    <nav aria-label="Progreso del formulario">
      <ol className="relative grid grid-flow-col auto-cols-fr gap-2">
        <li
          aria-hidden="true"
          className="absolute top-4 h-1 -translate-y-1/2 rounded-full bg-slate-200 dark:bg-slate-700"
          style={{ left: margen, right: margen }}
        >
          <span
            className="block h-full rounded-full bg-polirent-cyan transition-[width] duration-300"
            style={{ width: `${progreso}%` }}
          />
        </li>
        {pasos.map((etiqueta, indice) => {
          const numero = indice + 1
          const completado = numero < actual
          const seleccionado = numero === actual
          return (
            <li
              key={etiqueta}
              aria-current={seleccionado ? 'step' : undefined}
              className="relative flex min-w-0 flex-col items-center gap-2 text-center"
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-full text-sm font-bold transition-colors ${
                  seleccionado
                    ? 'bg-polirent-deep text-white ring-4 ring-polirent-cyan/20 dark:bg-polirent-cyan dark:text-[#012434]'
                    : completado
                      ? 'bg-polirent-cyan text-[#012434]'
                      : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                {numero}
              </span>
              <span className={`text-xs font-semibold ${seleccionado ? 'text-polirent-deep dark:text-polirent-cyan' : 'text-slate-500 dark:text-slate-400'}`}>
                {etiqueta}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}


================================================

ARCHIVO: src\components\layout\AppLayout.jsx
================================================

import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Icon from '../Icon.jsx'
import ThemeToggle from '../ThemeToggle.jsx'
import MenuUsuario from './MenuUsuario.jsx'
import { iconos } from './iconos.jsx'
import { esAdministrador, rutaInicio, useAuthStore } from '../../store/authStore.js'
import { listarNotificaciones, marcarNotificacionLeida, marcarTodasNotificacionesLeidas } from '../../services/notificacionService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import AsistenteFlotante from '../recomendaciones/AsistenteFlotante.jsx'

const enlace = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-polirent-cyan ${
    isActive
      ? 'bg-polirent-lime text-polirent-deep shadow-lg shadow-black/15'
      : 'text-slate-300 hover:bg-white/10 hover:text-white'
  }`

const seccionCuenta = (search) => new URLSearchParams(search).get('seccion') ?? 'perfil'

const ETIQUETAS_NOTIFICACION = {
  solicitud_nueva: 'Nueva solicitud',
  aprobado: 'Solicitud aprobada',
  rechazado: 'Solicitud rechazada',
  cancelado: 'Solicitud cancelada',
  entregado: 'Recurso entregado',
  devuelto: 'Recurso devuelto',
  recordatorio: 'Recordatorio de devolución',
  vencido: 'Préstamo vencido',
  penalizacion: 'Penalización',
}

const ICONOS_NOTIFICACION = {
  solicitud_nueva: iconos.solicitudes,
  aprobado: iconos.check,
  rechazado: iconos.equis,
  cancelado: iconos.equis,
  entregado: iconos.camion,
  devuelto: iconos.devolucion,
  recordatorio: iconos.calendario,
  vencido: iconos.reloj,
  penalizacion: iconos.historial,
}

// Navegación del panel por rol. Los accesos administrativos apuntan a las vistas existentes
// y reflejan la información que ya expone el backend.
const navegacionPorRol = (usuario) => {
  if (esAdministrador(usuario)) {
    return [
      { items: [{ to: '/admin', etiqueta: 'Inicio', icono: iconos.inicio, end: true }] },
      {
        items: [{ to: '/admin/recursos', etiqueta: 'Recursos y usuarios', icono: iconos.gestion }],
      },
      {
        items: [
          { to: '/admin/solicitudes', etiqueta: 'Solicitudes de préstamo', icono: iconos.solicitudes },
          { to: '/admin/entrega', etiqueta: 'Entrega y devolución', icono: iconos.camion },
          { to: '/admin/penalizaciones', etiqueta: 'Penalizaciones', icono: iconos.historial },
        ],
      },
      {
        items: [
          { to: '/admin/historial', etiqueta: 'Historial de préstamos', icono: iconos.historial },
          { to: '/admin/metricas', etiqueta: 'Métricas y reportes', icono: iconos.grafico },
        ],
      },
      {
        items: [
          {
            to: '/perfil',
            etiqueta: 'Mi perfil',
            icono: iconos.cuenta,
            activo: ({ pathname, search }) => pathname === '/perfil' && seccionCuenta(search) === 'perfil',
          },
        ],
      },
    ]
  }
  return [
    {
      items: [
        { to: '/dashboard', etiqueta: 'Inicio', icono: iconos.inicio, end: true },
        { to: '/solicitudes', etiqueta: 'Mis Solicitudes', icono: iconos.solicitudes },
        { to: '/penalizaciones', etiqueta: 'Mis penalizaciones', icono: iconos.historial },
        { to: '/recomendaciones', etiqueta: 'Recomendaciones inteligentes', icono: iconos.destello },
        { to: '/perfil', etiqueta: 'Mi Cuenta', icono: iconos.cuenta },
      ],
    },
  ]
}

function ItemNavegacion({ item, onNavegar }) {
  const location = useLocation()
  const { to, etiqueta, icono, end, activo } = item
  if (activo) {
    const esActivo = activo(location)
    return (
      <Link to={to} onClick={onNavegar} aria-current={esActivo ? 'page' : undefined} className={enlace({ isActive: esActivo })}>
        <Icon size={20}>{icono}</Icon>
        {etiqueta}
      </Link>
    )
  }
  return (
    <NavLink to={to} end={end} onClick={onNavegar} className={({ isActive }) => enlace({ isActive })}>
      <Icon size={20}>{icono}</Icon>
      {etiqueta}
    </NavLink>
  )
}

/* ---------- Barra lateral: marca y navegación ---------- */
function BarraLateral({ usuario, onNavegar }) {
  const items = navegacionPorRol(usuario).flatMap((grupo) => grupo.items)

  return (
    <div className="flex h-full flex-col bg-polirent-deep px-4 py-6 text-white dark:bg-[#012434]">
      <Link to={rutaInicio(usuario)} onClick={onNavegar} className="px-2">
        <span className="block text-3xl font-extrabold tracking-tight">PoliRent</span>
        <span className="mt-1 block text-sm leading-snug text-slate-300">
          Sistema de Préstamo
          <br />
          de Recursos
        </span>
      </Link>

      <nav aria-label="Principal" className="scroll-fino mt-8 -mx-1 flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto px-1 pb-4">
        {items.map((item) => (
          <ItemNavegacion key={item.etiqueta} item={item} onNavegar={onNavegar} />
        ))}
      </nav>

      {esAdministrador(usuario) && (
        <figure className="mt-4 shrink-0 rounded-2xl [@media(max-height:760px)]:hidden border border-white/10 bg-white/5 px-5 py-5 text-center">
          <blockquote className="text-sm leading-relaxed text-slate-200">
            “La tecnología y el conocimiento también se prestan”
          </blockquote>
          <figcaption className="mt-3 flex items-center justify-center gap-2 text-sm font-bold">
            <span className="flex h-3 w-5 flex-col overflow-hidden rounded-sm" aria-hidden="true">
              <span className="flex-1 bg-red-600" />
              <span className="flex-1 bg-white" />
              <span className="flex-1 bg-red-600" />
            </span>
            EPN
          </figcaption>
        </figure>
      )}
    </div>
  )
}

/* ---------- Campana de notificaciones con lectura desde el backend ---------- */
function Notificaciones() {
  const [abierto, setAbierto] = useState(false)
  const [notificaciones, setNotificaciones] = useState([])
  const [noLeidas, setNoLeidas] = useState(0)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let vigente = true
    let consultando = false
    const controlador = new AbortController()

    const actualizar = async () => {
      if (consultando || document.visibilityState !== 'visible') return
      consultando = true
      try {
        const respuesta = await listarNotificaciones({}, { signal: controlador.signal })
        if (vigente) {
          setNotificaciones(respuesta.notificaciones ?? [])
          setNoLeidas(respuesta.noLeidas ?? respuesta.notificaciones?.filter((n) => !n.leida).length ?? 0)
          setError('')
        }
      } catch (e) {
        if (vigente && !controlador.signal.aborted) setError(obtenerMensajeError(e))
      } finally {
        consultando = false
        if (vigente) setCargando(false)
      }
    }

    const actualizarSiVisible = () => {
      if (document.visibilityState === 'visible') actualizar()
    }

    actualizar()
    const intervalo = window.setInterval(actualizarSiVisible, 30_000)
    document.addEventListener('visibilitychange', actualizarSiVisible)
    window.addEventListener('focus', actualizarSiVisible)

    return () => {
      vigente = false
      window.clearInterval(intervalo)
      document.removeEventListener('visibilitychange', actualizarSiVisible)
      window.removeEventListener('focus', actualizarSiVisible)
      controlador.abort()
    }
  }, [version])

  const marcarLeida = async (id) => {
    try {
      await marcarNotificacionLeida(id)
      setVersion((actual) => actual + 1)
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
  }

  const marcarTodas = async () => {
    try {
      await marcarTodasNotificacionesLeidas()
      setVersion((actual) => actual + 1)
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
  }

  const alternarAbierto = () => {
    if (!abierto) setVersion((actual) => actual + 1)
    setAbierto((actual) => !actual)
  }

  return (
    <div className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAbierto(false)}>
      <button
        type="button"
        onClick={alternarAbierto}
        aria-expanded={abierto}
        aria-label="Notificaciones"
        className="relative grid h-10 w-10 place-items-center rounded-xl text-polirent-deep transition-colors hover:bg-polirent-cyan/10 dark:text-polirent-cyan dark:hover:bg-slate-800"
      >
        <Icon size={20}>{iconos.campana}</Icon>
        {noLeidas > 0 && (
          <span className="absolute -top-1 -right-1 min-w-5 rounded-full bg-red-500 px-1 text-[10px] font-bold leading-5 text-white">
            {noLeidas > 9 ? '9+' : noLeidas}
          </span>
        )}
      </button>
      {abierto && (
        <div className="absolute right-0 z-50 mt-2 w-80 rounded-xl bg-polirent-surface p-3 text-sm text-slate-600 shadow-xl ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:text-slate-300 dark:ring-polirent-cyan/20">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="font-semibold text-polirent-cyan">Notificaciones</p>
            {noLeidas > 0 && (
              <button type="button" onClick={marcarTodas} className="text-xs font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
                Marcar todas
              </button>
            )}
          </div>
          {cargando && <p className="py-2 text-xs text-slate-500 dark:text-slate-400">Cargando…</p>}
          {!cargando && error && <p className="py-2 text-xs text-red-600 dark:text-red-400">{error}</p>}
          {!cargando && !error && notificaciones.length === 0 && <p className="py-2 text-xs text-slate-500 dark:text-slate-400">No tienes notificaciones nuevas.</p>}
          {!cargando && !error && notificaciones.length > 0 && (
            <ul className="max-h-80 space-y-2 overflow-y-auto">
              {notificaciones.slice(0, 8).map((n) => (
                <li key={n._id} className={`rounded-lg border p-2 ${n.leida ? 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/60' : 'border-polirent-cyan/40 bg-polirent-cyan/5 dark:border-polirent-cyan/40 dark:bg-polirent-cyan/10'}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-start gap-2">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-polirent-deep ring-1 ring-polirent-cyan/30 dark:bg-slate-900 dark:text-polirent-cyan dark:ring-slate-700">
                        <Icon size={15}>{ICONOS_NOTIFICACION[n.tipo] ?? iconos.campana}</Icon>
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-polirent-deep dark:text-polirent-cyan">
                          {ETIQUETAS_NOTIFICACION[n.tipo] ?? 'Notificación'}
                        </p>
                        <p className="text-xs leading-5 text-slate-700 dark:text-slate-200">{n.mensaje}</p>
                      </div>
                    </div>
                    {!n.leida && (
                      <button type="button" onClick={() => marcarLeida(n._id)} className="shrink-0 text-[10px] font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
                        Marcar
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-[10px] text-slate-400 dark:text-slate-500">{new Date(n.createdAt).toLocaleString('es-EC', { dateStyle: 'short', timeStyle: 'short' })}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

/* ---------- Buscador global: lleva al catálogo de la landing con ?buscar= ---------- */
function Buscador() {
  const navigate = useNavigate()
  const [texto, setTexto] = useState('')
  const onSubmit = (e) => {
    e.preventDefault()
    const buscar = texto.trim()
    // el catálogo vive en la sección Recursos de la landing
    navigate(buscar ? `/?buscar=${encodeURIComponent(buscar)}#recursos` : '/#recursos')
    setTexto('')
  }
  return (
    <form role="search" onSubmit={onSubmit} className="relative w-full max-w-xl">
      <Icon size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
        {iconos.buscar}
      </Icon>
      <input
        type="search"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Buscar herramientas, categorías o palabras clave..."
        aria-label="Buscar recursos"
        className="w-full rounded-xl border border-transparent bg-polirent-cyan/5 py-2.5 pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-polirent-cyan focus:bg-white focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-polirent-cyan dark:focus:bg-slate-900 dark:focus:ring-polirent-cyan/20"
      />
    </form>
  )
}

/* ---------- Panel con sesión (dashboard, solicitudes, recomendaciones, cuenta, administración) ---------- */
export default function AppLayout() {
  const token = useAuthStore((state) => state.token)
  const usuario = useAuthStore((state) => state.usuario)
  const [menuMovil, setMenuMovil] = useState(false)
  const sesion = token ? usuario : null
  // Todas sus rutas están protegidas: sin sesión, RutaProtegida redirige al login
  if (!sesion) return <Outlet />

  return (
    <div className="min-h-screen bg-polirent-surface dark:bg-[#071720]">
      {/* Barra lateral fija en escritorio */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        <BarraLateral usuario={sesion} />
      </aside>

      {/* Barra lateral como panel en móvil */}
      {menuMovil && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setMenuMovil(false)}
            className="absolute inset-0 bg-slate-950/60"
          />
          <aside className="relative h-full w-72 max-w-[85%] shadow-2xl">
            <BarraLateral usuario={sesion} onNavegar={() => setMenuMovil(false)} />
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setMenuMovil(false)}
              className="absolute top-4 right-3 grid h-9 w-9 place-items-center rounded-lg text-slate-300 hover:bg-white/10"
            >
              <Icon size={20}>{iconos.cerrar}</Icon>
            </button>
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-polirent-cyan/20 bg-white/95 backdrop-blur dark:border-polirent-cyan/15 dark:bg-slate-900/95">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              aria-label="Abrir menú"
              onClick={() => setMenuMovil(true)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-polirent-deep hover:bg-polirent-cyan/10 lg:hidden dark:text-polirent-cyan dark:hover:bg-slate-800"
            >
              <Icon size={22}>{iconos.menu}</Icon>
            </button>
            <div className="min-w-0 flex-1">
              <Buscador />
            </div>
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <ThemeToggle />
              <Notificaciones />
              <MenuUsuario usuario={sesion} />
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
      {sesion.rol === 'estudiante' && <AsistenteFlotante />}
    </div>
  )
}


================================================

ARCHIVO: src\components\layout\iconos.jsx
================================================

/* ---------- Iconos de la barra lateral y del dashboard (usar dentro de <Icon>) ---------- */
export const iconos = {
  inicio: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h5v-6h4v6h5V10" />
    </>
  ),
  solicitudes: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  recomendaciones: (
    <>
      <path d="M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3z" />
      <path d="M9.5 21h5M12 7v3M10.5 8.5h3" />
    </>
  ),
  recursos: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </>
  ),
  cuenta: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  gestion: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M17.5 14v7M14 17.5h7" />
    </>
  ),
  buscar: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  campana: (
    <>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a2 2 0 0 0 3.4 0" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  cerrar: <path d="M18 6 6 18M6 6l12 12" />,
  flecha: <path d="M5 12h14M13 6l6 6-6 6" />,
  derecha: <path d="m9 6 6 6-6 6" />,
  abajo: <path d="m6 9 6 6 6-6" />,
  calendario: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </>
  ),
  ubicacion: (
    <>
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  bolsa: (
    <>
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2M10 12h4" />
    </>
  ),
  ajustes: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </>
  ),
  lapiz: <path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />,
  ojo: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  papelera: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  mas: <path d="M12 5v14M5 12h14" />,
  descargar: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  usuarios: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" />
    </>
  ),
  camion: (
    <>
      <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  historial: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5M12 7v5l3 2" />
    </>
  ),
  grafico: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  categorias: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  check: <path d="m5 12 5 5L20 7" />,
  equis: <path d="M15 9l-6 6M9 9l6 6" />,
  devolucion: <path d="M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3" />,
  destello: <path d="M12 3c.4 4.6 2.4 6.6 7 7-4.6.4-6.6 2.4-7 7-.4-4.6-2.4-6.6-7-7 4.6-.4 6.6-2.4 7-7z" />,
  bot: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <path d="M12 4v4M9 13v1M15 13v1M9.5 17h5M2 13v2M22 13v2" />
      <circle cx="12" cy="3.5" r="1" />
    </>
  ),
  enviar: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />,
  filtros: <path d="M4 6h16M7 12h10M10 18h4" />,
  foco: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z" />
    </>
  ),
  salir: (
    <>
      <path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" />
      <path d="M16 17l5-5-5-5M21 12H9" />
    </>
  ),
}


================================================

ARCHIVO: src\components\layout\MenuUsuario.jsx
================================================

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import Avatar from '../Avatar.jsx'
import { iconos } from './iconos.jsx'
import { esAdministrador, rutaInicio } from '../../store/authStore.js'
import useCerrarSesion from '../../hooks/useCerrarSesion.js'

const opcion =
  'flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-polirent-cyan/10 hover:text-polirent-deep dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-polirent-cyan'

/* ---------- Menú desplegable del usuario (avatar con iniciales) ---------- */
export default function MenuUsuario({ usuario }) {
  const [abierto, setAbierto] = useState(false)
  const contenedor = useRef(null)
  const cerrarSesion = useCerrarSesion()

  useEffect(() => {
    if (!abierto) return
    const alClic = (e) => !contenedor.current?.contains(e.target) && setAbierto(false)
    const alTecla = (e) => e.key === 'Escape' && setAbierto(false)
    document.addEventListener('mousedown', alClic)
    document.addEventListener('keydown', alTecla)
    return () => {
      document.removeEventListener('mousedown', alClic)
      document.removeEventListener('keydown', alTecla)
    }
  }, [abierto])

  const cerrar = () => setAbierto(false)
  const rol = esAdministrador(usuario) ? 'Administrador' : 'Estudiante'
  return (
    <div ref={contenedor} className="relative">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-haspopup="menu"
        className="flex items-center gap-3 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-polirent-cyan/10 dark:hover:bg-slate-800"
      >
        <Avatar usuario={usuario} />
        <span className="hidden min-w-0 flex-col leading-tight sm:flex">
          <span className="truncate text-sm font-bold text-polirent-deep dark:text-white">
            {usuario?.nombres?.split(' ')[0]} {usuario?.apellidos?.split(' ')[0]}
          </span>
          <span className="max-w-48 truncate text-xs text-slate-500 dark:text-slate-400">
            {rol}
            {usuario?.facultad ? ` · ${usuario.facultad}` : ''}
          </span>
        </span>
        <Icon size={16} className="hidden text-polirent-cyan sm:block">
          {iconos.abajo}
        </Icon>
      </button>
      {abierto && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-xl bg-polirent-surface py-1 shadow-xl ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:ring-polirent-cyan/20"
        >
          <Link to={rutaInicio(usuario)} role="menuitem" onClick={cerrar} className={opcion}>
            <Icon size={16}>{iconos.gestion}</Icon> Mi panel
          </Link>
          {/* Para seguir explorando la landing y el catálogo */}
          <Link to="/" role="menuitem" onClick={cerrar} className={opcion}>
            <Icon size={16}>{iconos.inicio}</Icon> Página principal
          </Link>
          <Link to="/perfil" role="menuitem" onClick={cerrar} className={opcion}>
            <Icon size={16}>{iconos.cuenta}</Icon> Mi cuenta
          </Link>
          <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
          <button
            type="button"
            role="menuitem"
            onClick={cerrarSesion}
            className={`${opcion} text-red-600! hover:bg-red-50 dark:text-red-400! dark:hover:bg-red-500/10`}
          >
            <Icon size={16}>{iconos.salir}</Icon> Cerrar sesión
          </button>
        </div>
      )}
    </div>
  )
}


================================================

ARCHIVO: src\components\layout\NavbarSitio.jsx
================================================

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from '../Icon.jsx'
import ThemeToggle from '../ThemeToggle.jsx'
import SesionUsuario from '../SesionUsuario.jsx'
import { iconos } from './iconos.jsx'
import { useAuthStore } from '../../store/authStore.js'

const btn =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan'
const btnPrimary = `${btn} bg-polirent-deep text-white shadow-lg shadow-polirent-deep/25 hover:bg-[#01384f] dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]`
const btnOutline = `${btn} border border-polirent-cyan/60 text-polirent-deep hover:bg-polirent-cyan/10 dark:text-polirent-cyan`

export const container = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10'

// Secciones de la landing (Home.jsx)
const NAV_LINKS = [
  { seccion: 'inicio', label: 'Inicio' },
  { seccion: 'recursos', label: 'Recursos' },
  { seccion: 'como-funciona', label: 'Préstamos' },
  { seccion: 'recomendaciones', label: 'Recomendaciones' },
  { seccion: 'contacto', label: 'Contacto' },
]

/* En la landing es un ancla; desde otra página vuelve a la landing en esa sección */
function EnlaceSeccion({ seccion, enLanding, ...props }) {
  return enLanding ? <a href={`#${seccion}`} {...props} /> : <Link to={`/#${seccion}`} {...props} />
}

/* ---------- Logo (también en el pie de la landing) ---------- */
export function Logo({ light = false }) {
  const { pathname } = useLocation()
  return (
    <EnlaceSeccion seccion="inicio" enLanding={pathname === '/'} className="flex shrink-0 items-center gap-2.5">
      <span className={`text-2xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-polirent-deep dark:text-white'}`}>PoliRent</span>
      <span className={`ml-2 hidden text-[11px] leading-tight sm:block lg:hidden xl:block ${light ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'}`}>
        Escuela Politécnica
        <br />
        Nacional
      </span>
    </EnlaceSeccion>
  )
}

/* ---------- Navbar del sitio público: landing y ficha de recursos ---------- */
export default function NavbarSitio({ activo = 'inicio' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const autenticado = useAuthStore((state) => Boolean(state.token))
  const enLanding = useLocation().pathname === '/'

  return (
    <header className="sticky top-0 z-50 border-b border-polirent-cyan/20 bg-white/95 backdrop-blur dark:border-polirent-cyan/15 dark:bg-slate-900/95">
      <div className={`${container} flex h-16 items-center justify-between gap-6`}>
        <Logo />

        <nav aria-label="Sitio" className="hidden h-full items-center gap-5 lg:flex xl:gap-8">
          {NAV_LINKS.map((link) => (
            <EnlaceSeccion
              key={link.seccion}
              seccion={link.seccion}
              enLanding={enLanding}
              aria-current={link.seccion === activo ? 'page' : undefined}
              className={`relative flex h-full items-center text-sm font-semibold transition-colors ${
                link.seccion === activo
                  ? 'text-polirent-deep after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-polirent-cyan dark:text-polirent-cyan'
                  : 'text-slate-800 hover:text-polirent-deep dark:text-slate-200 dark:hover:text-polirent-cyan'
              }`}
            >
              {link.label}
            </EnlaceSeccion>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex xl:gap-4">
          {autenticado ? (
            <SesionUsuario />
          ) : (
            <>
              <Link to="/login" className={`${btnOutline} px-5 py-2.5 text-sm`}>
                Iniciar sesión
              </Link>
              <Link to="/registro" className={`${btnPrimary} px-5 py-2.5 text-sm`}>
                Registrarse
              </Link>
            </>
          )}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            className="rounded-lg p-2 text-polirent-deep hover:bg-polirent-cyan/10 dark:text-polirent-cyan dark:hover:bg-slate-800"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon size={24}>{menuOpen ? iconos.cerrar : iconos.menu}</Icon>
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <nav aria-label="Sitio (móvil)" className="border-t border-polirent-cyan/20 bg-white lg:hidden dark:border-polirent-cyan/15 dark:bg-slate-900">
          <div className={`${container} flex flex-col gap-1 py-4`}>
            {NAV_LINKS.map((link) => (
              <EnlaceSeccion
                key={link.seccion}
                seccion={link.seccion}
                enLanding={enLanding}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                  link.seccion === activo
                    ? 'bg-polirent-cyan/10 text-polirent-deep dark:text-polirent-cyan'
                    : 'text-slate-800 hover:bg-polirent-cyan/10 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {link.label}
              </EnlaceSeccion>
            ))}
            {autenticado ? (
              <SesionUsuario className="mt-3 justify-between" />
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Link to="/login" className={`${btnOutline} py-2.5 text-sm`}>
                  Iniciar sesión
                </Link>
                <Link to="/registro" className={`${btnPrimary} py-2.5 text-sm`}>
                  Registrarse
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}


================================================

ARCHIVO: src\components\layout\PublicLayout.jsx
================================================

import { Outlet } from 'react-router-dom'
import NavbarSitio, { container } from './NavbarSitio.jsx'

/* ---------- Ficha pública de un recurso: mismo navbar que la landing; aquí se reserva, fuera del panel ---------- */
export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-polirent-surface dark:bg-slate-950">
      <NavbarSitio activo="recursos" />
      <main className={`${container} py-8`}>
        <Outlet />
      </main>
    </div>
  )
}


================================================

ARCHIVO: src\components\prestamos\DialogoCancelarPrestamo.jsx
================================================

import { useState } from 'react'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import { cancelarPrestamo } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'

/* ---------- Confirma y cancela una solicitud; avisa el resultado con onResultado({ tipo, texto }) ---------- */
export default function DialogoCancelarPrestamo({ prestamo, onCerrar, onResultado }) {
  const [cancelando, setCancelando] = useState(false)
  const [motivo, setMotivo] = useState('')
  const motivoValido = motivo.trim().length >= 10 && motivo.trim().length <= 200


  const confirmar = async () => {
    setCancelando(true)
    try {
      if (!motivoValido) return
      const respuesta = await cancelarPrestamo(prestamo._id, motivo.trim())
      onResultado({ tipo: 'exito', texto: respuesta.msg, prestamo: respuesta.prestamo })
    } catch (e) {
      onResultado({ tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setCancelando(false)
      onCerrar()
    }
  }

  return (
    <DialogoConfirmacion
      abierto={Boolean(prestamo)}
      titulo="Cancelar solicitud"
      textoConfirmar="Sí, cancelar"
      textoCancelar="Volver"
      tonoConfirmar="principal"
      procesando={cancelando}
      confirmarDeshabilitado={!motivoValido || cancelando}
      onConfirmar={confirmar}
      onCancelar={onCerrar}
    >
      <p>
        ¿Seguro que deseas cancelar tu solicitud de{' '}
        <strong className="text-slate-800 dark:text-slate-100">{prestamo?.recurso?.nombre ?? 'este recurso'}</strong>?
        Esta acción no se puede deshacer.
      </p>
      <label htmlFor="motivo-cancelacion" className="mt-4 mb-1.5 block font-semibold text-polirent-cyan">
        Motivo de cancelación
      </label>
      <textarea
        id="motivo-cancelacion"
        rows={3}
        maxLength={200}
        value={motivo}
        onChange={(evento) => setMotivo(evento.target.value)}
        className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />
      <p className="mt-1 text-right text-xs text-slate-400">{motivo.trim().length}/200 (mínimo 10 caracteres)</p>
    </DialogoConfirmacion>
  )
}


================================================

ARCHIVO: src\components\prestamos\DialogoReserva.jsx
================================================

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import ImagenRecurso from '../recursos/ImagenRecurso.jsx'

const moneda = (precio) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(precio) || 0)
const SELECTOR_ELEMENTOS_FOCO =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const obtenerElementosFoco = (dialogo) =>
  [...(dialogo?.querySelectorAll(SELECTOR_ELEMENTOS_FOCO) ?? [])]
    .filter((elemento) => !elemento.closest('[hidden]'))

export default function DialogoReserva({ recurso, onCerrar, botonActivadorRef, children }) {
  const dialogoRef = useRef(null)

  useEffect(() => {
    const focoAnterior = document.activeElement
    const overflowAnterior = document.body.style.overflow
    const botonActivador = botonActivadorRef?.current
    document.body.style.overflow = 'hidden'
    const primerElemento = obtenerElementosFoco(dialogoRef.current)[0]
    if (primerElemento) primerElemento.focus()
    else dialogoRef.current?.focus()

    const manejarTeclas = (evento) => {
      if (evento.key === 'Escape') {
        evento.preventDefault()
        onCerrar()
        return
      }
      if (evento.key !== 'Tab') return

      const elementos = obtenerElementosFoco(dialogoRef.current)
      if (!elementos.length) {
        evento.preventDefault()
        return
      }

      const primero = elementos[0]
      const ultimo = elementos[elementos.length - 1]
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault()
        primero.focus()
      }
    }

    document.addEventListener('keydown', manejarTeclas)
    return () => {
      document.body.style.overflow = overflowAnterior
      document.removeEventListener('keydown', manejarTeclas)
      if (botonActivador) botonActivador.focus()
      else focoAnterior?.focus?.()
    }
  }, [botonActivadorRef, onCerrar])

  return createPortal(
    <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        onClick={(evento) => evento.target === evento.currentTarget && onCerrar()}
      />
      <section
        ref={dialogoRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-dialogo-reserva"
        tabIndex={-1}
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-slate-200 focus:outline-none sm:max-h-[calc(100dvh-2.5rem)] sm:p-8 dark:bg-slate-900 dark:ring-slate-800"
      >
        <header className="border-b border-polirent-cyan/20 pb-4 dark:border-polirent-cyan/15">
          <div>
            <h2 id="titulo-dialogo-reserva" className="text-xl font-bold text-polirent-cyan">
              Realizar reserva
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Completa los pasos para enviar tu solicitud.
            </p>
          </div>
        </header>

        <div className="my-5 flex min-w-0 items-center gap-4 rounded-2xl border border-polirent-cyan/20 bg-polirent-cyan/5 p-3 dark:border-polirent-cyan/15 dark:bg-slate-800/60">
          <ImagenRecurso
            recurso={recurso}
            tamanoIcono={28}
            ajusteImagen="contain"
            className="h-20 w-28 shrink-0 rounded-xl bg-white ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
          />
          <div className="min-w-0">
            <p className="truncate font-bold text-polirent-deep dark:text-white">{recurso.nombre}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {recurso.cantidadDisponible ?? recurso.cantidad ?? 1} unidad(es) disponible(s) ahora
            </p>
            <p className="mt-1 text-sm font-semibold text-polirent-deep dark:text-polirent-lime">
              {Number(recurso.precio) > 0 ? moneda(recurso.precio) : 'Sin precio registrado'}
            </p>
          </div>
        </div>

        {children}
      </section>
    </div>,
    document.body,
  )
}


================================================

ARCHIVO: src\components\prestamos\EtiquetaPrestamo.jsx
================================================

import { buscarEstadoPrestamo } from '../../utils/prestamos.js'

/* ---------- Píldora con el estado de una solicitud de préstamo ---------- */
export default function EtiquetaPrestamo({ estado, className = '' }) {
  const { etiqueta, tono } = buscarEstadoPrestamo(estado)
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${tono} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {etiqueta}
    </span>
  )
}


================================================

ARCHIVO: src\components\prestamos\FormularioSolicitud.jsx
================================================

import { useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import Alerta from '../Alerta.jsx'
import { Field } from '../auth/AuthLayout.jsx'
import { btnSecondary, inputClass } from '../auth/authStyles.jsx'
import { botonPanel } from '../dashboard/comunes.jsx'
import IndicadorPasos from '../IndicadorPasos.jsx'
import { obtenerTerminosPrestamo, solicitarPrestamo } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import { regla } from '../../utils/validaciones.js'
import {
  DIAS_MAX_PRESTAMO,
  fechaDevolucionISO,
  MOTIVO_MAX,
  normalizarFechaRetiro,
  normalizarOrtografiaTerminos,
  validarFechaDevolucion,
  validarFechaEntrega,
  validarMotivo,
} from '../../utils/prestamos.js'

const fechaRetiroParaEnviar = (fecha, hora) => normalizarFechaRetiro(fecha, hora, new Date())
const PASOS_RESERVA = ['Docente', 'Fechas y unidades', 'Términos', 'Confirmación']
const CONDICION_USO_CAMPUS = 'El recurso no puede salir del campus de la EPN y debe utilizarse únicamente dentro de sus instalaciones.'
const CAMPOS_POR_PASO = [
  ['docenteNombre', 'docenteCorreo', 'docenteTelefono'],
  ['fechaRetiro', 'horaRetiro', 'cantidad', 'fechaDevolucion', 'horaDevolucion'],
  ['motivoPrestamo', 'aceptaTerminos'],
]

/* ---------- Solicitud de préstamo de un recurso disponible (HU-008) ---------- */
export default function FormularioSolicitud({ recurso, terminosInicial = null, onCancelar }) {
  const navigate = useNavigate()
  const [hoy] = useState(() => new Date())
  const [paso, setPaso] = useState(1)
  const [errorServidor, setErrorServidor] = useState('')
  const [terminos, setTerminos] = useState(terminosInicial)
  const [errorTerminos, setErrorTerminos] = useState('')
  const [reintentosTerminos, setReintentosTerminos] = useState(0)
  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      fechaRetiro: '',
      horaRetiro: '',
      fechaDevolucion: '',
      horaDevolucion: '',
      cantidad: 1,
      motivoPrestamo: '',
      docenteNombre: '',
      docenteCorreo: '',
      docenteTelefono: '',
      aceptaTerminos: false,
    },
  })
  const motivoPrestamo = useWatch({ control, name: 'motivoPrestamo' }) ?? ''
  const [fechaRetiro, horaRetiro, horaDevolucion] = useWatch({
    control,
    name: ['fechaRetiro', 'horaRetiro', 'horaDevolucion'],
  })
  const valoresSolicitud = useWatch({ control }) ?? {}
  const cantidadDisponible = Number(recurso.cantidadDisponible ?? recurso.cantidad ?? 1)
  const cantidadMaxima = Math.min(10, Math.max(1, Number(recurso.cantidad) || 1))

  useEffect(() => {
    if (terminosInicial) return undefined
    const controlador = new AbortController()
    let vigente = true
    obtenerTerminosPrestamo({ signal: controlador.signal })
      .then((respuesta) => {
        if (vigente) {
          setTerminos(respuesta)
          setErrorTerminos('')
        }
      })
      .catch((error) => {
        if (vigente && !controlador.signal.aborted) setErrorTerminos(obtenerMensajeError(error))
      })
    return () => {
      vigente = false
      controlador.abort()
    }
  }, [reintentosTerminos, terminosInicial])

  const onSubmit = async ({
    fechaRetiro,
    horaRetiro,
    fechaDevolucion,
    horaDevolucion,
    cantidad,
    motivoPrestamo,
    docenteNombre,
    docenteCorreo,
    docenteTelefono,
  }) => {
    setErrorServidor('')
    try {
      const fechaRetiroNormalizada = fechaRetiroParaEnviar(fechaRetiro, horaRetiro)
      const respuesta = await solicitarPrestamo({
        recursoId: recurso._id,
        fechaDevolucion: fechaDevolucionISO(fechaDevolucion),
        fechaRetiro: fechaRetiroNormalizada,
        horaRetiro: horaRetiro || undefined,
        horaDevolucion: horaDevolucion || undefined,
        cantidad: Number(cantidad),
        motivoPrestamo: motivoPrestamo.trim() || undefined,
        aceptaTerminos: true,
        docenteReferencia: {
          nombre: docenteNombre.trim(),
          correo: docenteCorreo.trim(),
          telefono: docenteTelefono.trim(),
        },
      })
      navigate('/solicitudes', { state: { mensaje: respuesta.msg } })
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  const avanzarPaso = async () => {
    if (await trigger(CAMPOS_POR_PASO[paso - 1] ?? [])) setPaso((actual) => actual + 1)
  }

  const gestionarEnvio = async (evento) => {
    evento.preventDefault()
    if (paso < PASOS_RESERVA.length) {
      await avanzarPaso()
      return
    }
    await handleSubmit(onSubmit)(evento)
  }

  return (
    <form
      onSubmit={gestionarEnvio}
      noValidate
      className="space-y-5"
      aria-labelledby="titulo-solicitar"
    >
      <div className="space-y-3">
        <div>
          <h2 id="titulo-solicitar" className="text-lg font-bold text-polirent-cyan">
            Solicitar préstamo
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Completa la solicitud en cuatro pasos. El préstamo puede durar hasta {DIAS_MAX_PRESTAMO} días.
          </p>
        </div>
        <IndicadorPasos pasos={PASOS_RESERVA} actual={paso} />
      </div>
      <Alerta>{errorServidor}</Alerta>

      <div hidden={paso !== 1} className="space-y-4 rounded-xl border border-polirent-cyan/25 bg-white/70 p-4 dark:border-polirent-cyan/20 dark:bg-slate-900/60">
        <h3 className="font-semibold text-polirent-cyan">Docente de referencia</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          La asociación podrá contactarlo si se presenta algún inconveniente con la devolución del recurso.
        </p>
        <Field id="docenteNombre" label="Nombre completo" icon="cap" tema="panel" error={errors.docenteNombre?.message}>
          <input
            id="docenteNombre"
            type="text"
            maxLength={100}
            autoComplete="name"
            aria-invalid={!!errors.docenteNombre}
            aria-describedby={errors.docenteNombre ? 'docenteNombre-error' : undefined}
            className={inputClass(errors.docenteNombre)}
            {...register('docenteNombre', {
              validate: regla((valor = '') => {
                const nombre = valor.trim()
                if (!nombre) return 'El nombre del docente es obligatorio.'
                if (nombre.length < 3 || nombre.length > 100) return 'El nombre debe tener entre 3 y 100 caracteres.'
                return ''
              }),
            })}
          />
        </Field>
        <Field id="docenteCorreo" label="Correo electrónico" icon="mail" tema="panel" error={errors.docenteCorreo?.message}>
          <input
            id="docenteCorreo"
            type="email"
            maxLength={100}
            autoComplete="email"
            aria-invalid={!!errors.docenteCorreo}
            aria-describedby={errors.docenteCorreo ? 'docenteCorreo-error' : undefined}
            className={inputClass(errors.docenteCorreo)}
            {...register('docenteCorreo', {
              validate: regla((valor = '') => {
                const correo = valor.trim()
                if (!correo) return 'El correo del docente es obligatorio.'
                if (correo.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return 'Ingresa un correo válido.'
                return ''
              }),
            })}
          />
        </Field>
        <Field id="docenteTelefono" label="Teléfono" icon="phone" tema="panel" error={errors.docenteTelefono?.message} hint="Opcional. Ingresa entre 7 y 15 dígitos, espacios, + o -">
          <input
            id="docenteTelefono"
            type="tel"
            maxLength={15}
            autoComplete="tel"
            aria-invalid={!!errors.docenteTelefono}
            aria-describedby={errors.docenteTelefono ? 'docenteTelefono-error' : undefined}
            className={inputClass(errors.docenteTelefono)}
            {...register('docenteTelefono', {
              validate: regla((valor = '') => {
                const telefono = valor.trim()
                if (telefono && !/^[\d+\- ]{7,15}$/.test(telefono)) return 'El teléfono del docente no es válido.'
                return ''
              }),
            })}
          />
        </Field>
      </div>

      <div hidden={paso !== 2} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="fechaRetiro" label="Fecha de retiro" icon="calendar" tema="panel" error={errors.fechaRetiro?.message}>
            <input
              id="fechaRetiro"
              type="date"
              aria-invalid={!!errors.fechaRetiro}
              aria-describedby={errors.fechaRetiro ? 'fechaRetiro-error' : undefined}
              className={inputClass(errors.fechaRetiro)}
              {...register('fechaRetiro', {
                validate: regla((v) => validarFechaEntrega(v, horaRetiro, hoy)),
              })}
            />
          </Field>
          <Field id="horaRetiro" label="Hora de retiro" icon="clock" tema="panel" error={errors.horaRetiro?.message}>
            <input
              id="horaRetiro"
              type="time"
              aria-invalid={!!errors.horaRetiro}
              aria-describedby={errors.horaRetiro ? 'horaRetiro-error' : undefined}
              className={inputClass(errors.horaRetiro)}
              {...register('horaRetiro')}
            />
          </Field>
        </div>
        <p className="-mt-2 text-xs text-slate-500 dark:text-slate-400">
          Si seleccionas hoy después de las 18:00 y no indicas hora, el retiro se programará para la próxima apertura disponible.
        </p>

        <Field
          id="cantidad"
          label="Cantidad de unidades"
          icon="recursos"
          tema="panel"
          error={errors.cantidad?.message}
          hint={`${cantidadDisponible} unidad(es) disponible(s) ahora; máximo ${cantidadMaxima} por solicitud`}
        >
          <input
            id="cantidad"
            type="number"
            min={1}
            max={cantidadMaxima}
            step={1}
            aria-invalid={!!errors.cantidad}
            aria-describedby={errors.cantidad ? 'cantidad-error' : undefined}
            className={inputClass(errors.cantidad)}
            {...register('cantidad', {
              valueAsNumber: true,
              validate: regla((valor) => {
                if (!Number.isInteger(valor) || valor < 1) return 'La cantidad debe ser un número entero de al menos 1.'
                if (valor > cantidadMaxima) return `Puedes solicitar hasta ${cantidadMaxima} unidad(es) de este recurso.`
                return ''
              }),
            })}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="fechaDevolucion" label="Fecha de devolución" icon="calendar" tema="panel" error={errors.fechaDevolucion?.message}>
            <input
              id="fechaDevolucion"
              type="date"
              aria-invalid={!!errors.fechaDevolucion}
              aria-describedby={errors.fechaDevolucion ? 'fechaDevolucion-error' : undefined}
              className={inputClass(errors.fechaDevolucion)}
              {...register('fechaDevolucion', {
                validate: regla((v) => validarFechaDevolucion(
                  v,
                  fechaRetiro || hoy,
                  horaRetiro,
                  horaDevolucion,
                  hoy,
                )),
              })}
            />
          </Field>
          <Field id="horaDevolucion" label="Hora de devolución" icon="clock" tema="panel" error={errors.horaDevolucion?.message}>
            <input
              id="horaDevolucion"
              type="time"
              aria-invalid={!!errors.horaDevolucion}
              aria-describedby={errors.horaDevolucion ? 'horaDevolucion-error' : undefined}
              className={inputClass(errors.horaDevolucion)}
              {...register('horaDevolucion')}
            />
          </Field>
        </div>
      </div>

      <div hidden={paso !== 3} className="space-y-4">
        <div>
          <label htmlFor="motivoPrestamo" className="mb-1.5 block text-sm font-semibold text-polirent-cyan">
            Motivo <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <textarea
            id="motivoPrestamo"
            rows={3}
            maxLength={MOTIVO_MAX}
            placeholder="¿Para qué proyecto o actividad lo necesitas?"
            aria-invalid={!!errors.motivoPrestamo}
            aria-describedby={errors.motivoPrestamo ? 'motivoPrestamo-error' : undefined}
            className={`${inputClass(errors.motivoPrestamo, false)} resize-y`}
            {...register('motivoPrestamo', { validate: regla(validarMotivo) })}
          />
          <p className="mt-1 flex justify-between text-xs">
            <span id="motivoPrestamo-error" className="text-red-600 dark:text-red-400">{errors.motivoPrestamo?.message}</span>
            <span className="text-slate-400">{motivoPrestamo.length}/{MOTIVO_MAX}</span>
          </p>
        </div>

        <section aria-labelledby="titulo-terminos" className="space-y-3 rounded-xl border border-polirent-cyan/25 bg-white/70 p-4 dark:border-polirent-cyan/20 dark:bg-slate-900/60">
          <h3 id="titulo-terminos" className="font-semibold text-polirent-cyan">Términos y condiciones</h3>
          {errorTerminos ? (
            <div className="space-y-2" role="alert">
              <p className="text-sm text-red-600 dark:text-red-400">{errorTerminos}</p>
              <button type="button" className="text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan" onClick={() => setReintentosTerminos((actual) => actual + 1)}>
                Reintentar carga
              </button>
            </div>
          ) : !terminos ? (
            <p role="status" className="text-sm text-slate-500 dark:text-slate-400">Cargando términos y condiciones…</p>
          ) : (
            <>
              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {terminos.condiciones.map((condicion) => (
                  <li key={condicion}>{normalizarOrtografiaTerminos(condicion)}</li>
                ))}
                {!terminos.condiciones.some((condicion) => condicion.toLocaleLowerCase().includes('campus de la epn')) && (
                  <li>{CONDICION_USO_CAMPUS}</li>
                )}
              </ul>
              <label className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  aria-invalid={!!errors.aceptaTerminos}
                  aria-describedby={errors.aceptaTerminos ? 'aceptaTerminos-error' : undefined}
                  className="mt-1 accent-polirent-cyan"
                  {...register('aceptaTerminos', { required: 'Debes aceptar los términos y condiciones.' })}
                />
                <span>Acepto los términos y condiciones del préstamo.</span>
              </label>
              {errors.aceptaTerminos && <p id="aceptaTerminos-error" className="text-xs font-medium text-red-600 dark:text-red-400">{errors.aceptaTerminos.message}</p>}
            </>
          )}
        </section>
      </div>

      <section hidden={paso !== 4} aria-labelledby="titulo-confirmacion" className="space-y-4 rounded-xl border border-polirent-cyan/25 bg-polirent-cyan/5 p-4 dark:border-polirent-cyan/20 dark:bg-slate-800/50">
        <h3 id="titulo-confirmacion" className="font-semibold text-polirent-cyan">Confirma tu solicitud</h3>
        <p className="text-sm text-slate-500 dark:text-slate-300">Verifica los datos antes de enviar la solicitud.</p>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-slate-500 dark:text-slate-400">Docente de referencia</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.docenteNombre || '—'}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Correo del docente</dt><dd className="break-all font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.docenteCorreo || '—'}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Retiro</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.fechaRetiro || 'Próxima fecha disponible'}{valoresSolicitud.horaRetiro ? ` · ${valoresSolicitud.horaRetiro}` : ''}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Devolución</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.fechaDevolucion || '—'}{valoresSolicitud.horaDevolucion ? ` · ${valoresSolicitud.horaDevolucion}` : ''}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Cantidad</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.cantidad || 1} unidad(es)</dd></div>
          <div className="sm:col-span-2"><dt className="text-slate-500 dark:text-slate-400">Motivo</dt><dd className="font-semibold text-polirent-deep dark:text-white">{valoresSolicitud.motivoPrestamo || 'No especificado'}</dd></div>
        </dl>
        <p className="rounded-lg bg-white/80 p-3 text-xs text-slate-500 dark:bg-slate-900/70 dark:text-slate-300">
          Aceptaste los términos y condiciones del préstamo.
        </p>
      </section>

      <div className="flex flex-col-reverse gap-3 border-t border-polirent-cyan/15 pt-4 sm:flex-row sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          {onCancelar && (
            <button type="button" className={btnSecondary} onClick={onCancelar}>
              Cancelar
            </button>
          )}
          {paso > 1 && (
            <button type="button" className={btnSecondary} onClick={() => setPaso((actual) => actual - 1)}>
              Anterior
            </button>
          )}
        </div>
        {paso < PASOS_RESERVA.length ? (
          <button type="button" className={`${botonPanel} sm:min-w-36`} onClick={avanzarPaso} disabled={paso === 3 && !terminos}>
            Siguiente
          </button>
        ) : (
          <button type="submit" className={`${botonPanel} sm:min-w-44`} disabled={isSubmitting || !terminos}>
            {isSubmitting ? 'Enviando solicitud…' : 'Enviar solicitud'}
          </button>
        )}
      </div>
    </form>
  )
}


================================================

ARCHIVO: src\components\recomendaciones\AsistenteFlotante.jsx
================================================

import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ThinkingOrb } from 'thinking-orbs'
import { BorderBeam } from 'border-beam'
import Icon from '../Icon.jsx'
import DialogoConfirmacion from '../DialogoConfirmacion.jsx'
import { iconos } from '../layout/iconos.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import { conversarConAsistente } from '../../services/asistenteService.js'
import { useAuthStore } from '../../store/authStore.js'
import { useConsultasStore } from '../../store/consultasStore.js'
import { CONTEXTO_MAX } from '../../utils/recomendaciones.js'

const SIN_CONSULTAS = []

export default function AsistenteFlotante() {
  const { pathname } = useLocation()
  const usuario = useAuthStore((state) => state.usuario)
  const agregarConsulta = useConsultasStore((state) => state.agregarConsulta)
  const borrarConsultas = useConsultasStore((state) => state.borrarConsultas)
  const [abierto, setAbierto] = useState(false)
  const [texto, setTexto] = useState('')
  const [mensajes, setMensajes] = useState([])
  const [enviando, setEnviando] = useState(false)
  const [confirmarBorrado, setConfirmarBorrado] = useState(false)
  const entrada = useRef(null)
  const claveUsuario = usuario?.correo ?? usuario?.id ?? 'anonimo'
  const consultas = useConsultasStore((state) => state.porUsuario[claveUsuario] ?? SIN_CONSULTAS)
  const hayHistorial = mensajes.length > 0 || consultas.length > 0

  const borrarHistorial = () => {
    setMensajes([])
    setTexto('')
    borrarConsultas(claveUsuario)
    setConfirmarBorrado(false)
  }

  const enviar = async (valor = texto) => {
    const pregunta = valor.trim()
    if (!pregunta || enviando) return

    setMensajes((actuales) => [...actuales, { autor: 'usuario', texto: pregunta }])
    setTexto('')
    if (pregunta.length < 2) {
      setMensajes((actuales) => [...actuales, { autor: 'asistente', texto: 'Escribe al menos 2 caracteres.' }])
      return
    }

    setEnviando(true)
    try {
      const { tipo, respuesta, recomendaciones = [], enlaces = [] } = await conversarConAsistente({
        mensaje: pregunta,
        historial: mensajes.slice(-10).map(({ autor, texto }) => ({ rol: autor, texto })),
      })
      setMensajes((actuales) => [
        ...actuales,
        {
          autor: 'asistente',
          texto: respuesta,
          tipo,
          recomendaciones,
          enlaces,
        },
      ])
      agregarConsulta(claveUsuario, pregunta)
    } catch (e) {
      setMensajes((actuales) => [...actuales, { autor: 'asistente', texto: obtenerMensajeError(e) }])
    } finally {
      setEnviando(false)
      entrada.current?.focus()
    }
  }

  if (pathname === '/recomendaciones') return null

  return (
    <div className="fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {abierto && (
        <BorderBeam size="md" colorVariant="colorful" strength={0.7}>
          <section
            id="chat-ayuda-polirent"
            aria-label="Chat de ayuda PoliRent"
            className="flex h-[min(34rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-polirent-cyan/30 bg-white shadow-2xl shadow-slate-950/20 dark:border-polirent-cyan/20 dark:bg-slate-900"
          >
            <header className="flex items-center justify-between bg-polirent-deep px-4 py-3 text-white dark:bg-[#012434]">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-polirent-cyan overflow-hidden">
                  <ThinkingOrb state={enviando ? 'searching' : 'breathing'} size={20} />
                </span>
                <div>
                  <h2 className="text-sm font-bold">Asistente PoliRent</h2>
                  <p className="text-xs text-slate-300">Ayuda y recomendaciones</p>
                </div>
              </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setConfirmarBorrado(true)}
                disabled={!hayHistorial || enviando}
                aria-label="Borrar historial del asistente"
                title="Borrar historial"
                className="grid h-9 w-9 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon size={18}>{iconos.papelera}</Icon>
              </button>
              <button
                type="button"
                onClick={() => setAbierto(false)}
                aria-label="Cerrar chat"
                className="grid h-9 w-9 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                <Icon size={18}>{iconos.cerrar}</Icon>
              </button>
            </div>
          </header>

          <p
            role="note"
            className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-[11px] leading-relaxed text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200"
          >
            La IA puede cometer errores; verifica la información y usa un criterio crítico antes de tomar una decisión.
          </p>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3 dark:bg-slate-950/60" aria-live="polite">
            {!mensajes.length && (
              <div className="rounded-xl border border-polirent-cyan/25 bg-white p-3 text-sm text-slate-700 dark:border-polirent-cyan/20 dark:bg-slate-900 dark:text-slate-200">
                <p className="font-semibold text-polirent-cyan">¡Hola! ¿En qué te ayudo?</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Haz una consulta o describe lo que necesitas. Buscaré recursos disponibles relacionados.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'Necesito herramientas para electrónica',
                    'Busco material para un proyecto de software',
                    'Quiero recursos académicos para estudiar',
                  ].map((ejemplo) => (
                    <button
                      key={ejemplo}
                      type="button"
                      onClick={() => enviar(ejemplo)}
                      className="rounded-full border border-slate-200 px-2.5 py-1.5 text-left text-xs font-medium text-slate-600 transition hover:border-polirent-cyan hover:bg-polirent-cyan/5 dark:border-slate-700 dark:text-slate-300 dark:hover:border-polirent-cyan dark:hover:bg-polirent-cyan/10"
                    >
                      {ejemplo}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {mensajes.map((mensaje, indice) => (
              <div
                key={`${indice}-${mensaje.autor}`}
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  mensaje.autor === 'usuario'
                    ? 'ml-auto rounded-br-sm bg-polirent-deep text-white'
                    : 'mr-auto rounded-bl-sm bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700'
                }`}
              >
                {mensaje.autor === 'asistente' && (
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-polirent-deep dark:text-polirent-cyan">
                    <ThinkingOrb state="breathing" size={20} />
                    <span>Asistente</span>
                    {mensaje.tipo && (
                      <span className="rounded-full bg-polirent-cyan/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-cyan">
                        {mensaje.tipo === 'fuera_de_tema'
                          ? 'Fuera de tema'
                          : mensaje.tipo === 'recomendacion'
                            ? 'Recomendación'
                            : 'Ayuda'}
                      </span>
                    )}
                  </div>
                )}
                <p className="whitespace-pre-line">{mensaje.texto}</p>
                {mensaje.recomendaciones?.length > 0 && (
                  <ul className="mt-2 space-y-1.5">
                    {mensaje.recomendaciones.map(({ recurso }) => (
                      <li key={recurso._id}>
                        <Link
                          to={`/recursos/${recurso._id}`}
                          onClick={() => setAbierto(false)}
                          className="block rounded-lg bg-polirent-cyan/10 px-2.5 py-2 text-xs font-semibold text-polirent-deep underline-offset-2 hover:underline dark:bg-polirent-cyan/10 dark:text-polirent-cyan"
                        >
                          {recurso.nombre} · Ver recurso
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        to="/recomendaciones"
                        onClick={() => setAbierto(false)}
                        className="mt-1 inline-block text-xs font-semibold text-polirent-deep underline-offset-2 hover:underline dark:text-polirent-cyan"
                      >
                        Ver más recomendaciones
                      </Link>
                    </li>
                  </ul>
                )}
                {mensaje.enlaces?.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {mensaje.enlaces.map((enlace) => (
                      <li key={`${enlace.ruta}-${enlace.texto}`}>
                        <Link
                          to={enlace.ruta}
                          onClick={() => setAbierto(false)}
                          className="inline-block rounded-full border border-polirent-cyan/30 px-2.5 py-1 text-xs font-semibold text-polirent-deep underline-offset-2 hover:bg-polirent-cyan/10 hover:underline dark:border-polirent-cyan/30 dark:text-polirent-cyan dark:hover:bg-polirent-cyan/10"
                        >
                          {enlace.texto}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {enviando && (
              <div role="status" className="flex items-center gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
                <ThinkingOrb state="searching" size={20} />
                <span>Consultando al asistente…</span>
              </div>
            )}
          </div>

          <form
            onSubmit={(evento) => {
              evento.preventDefault()
              enviar()
            }}
            className="border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
          >
            <label htmlFor="consulta-asistente-flotante" className="sr-only">Escribe una pregunta o describe tu proyecto</label>
            <div className="flex items-end gap-2">
              <textarea
                id="consulta-asistente-flotante"
                ref={entrada}
                value={texto}
                onChange={(evento) => setTexto(evento.target.value)}
                maxLength={CONTEXTO_MAX}
                rows={1}
                placeholder="Escribe tu pregunta o contexto…"
                className="max-h-24 min-h-10 flex-1 resize-y rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={!texto.trim() || enviando}
                aria-label="Enviar mensaje"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-polirent-deep text-white transition hover:bg-[#01384f] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
              >
                <Icon size={18}>{iconos.enviar}</Icon>
              </button>
            </div>
          </form>
        </section>
      </BorderBeam>
    )}

      <button
        type="button"
        onClick={() => {
          setAbierto((actual) => !actual)
        }}
        aria-label={abierto ? 'Cerrar asistente PoliRent' : 'Abrir asistente PoliRent'}
        aria-expanded={abierto}
        aria-controls="chat-ayuda-polirent"
        className="group grid h-14 w-14 place-items-center rounded-full bg-polirent-deep text-white shadow-xl shadow-polirent-deep/25 ring-4 ring-white/80 transition hover:-translate-y-1 hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434] dark:ring-slate-950 dark:hover:bg-[#68d2e3] overflow-hidden"
      >
        {abierto ? (
          <Icon size={24}>{iconos.cerrar}</Icon>
        ) : (
          <ThinkingOrb state="breathing" size={20} />
        )}
        {!abierto && (
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            Ayuda y recomendaciones
          </span>
        )}
      </button>
      <DialogoConfirmacion
        abierto={confirmarBorrado}
        titulo="Borrar historial del asistente"
        textoConfirmar="Sí, borrar historial"
        onConfirmar={borrarHistorial}
        onCancelar={() => setConfirmarBorrado(false)}
      >
        Se borrarán los mensajes de esta conversación y las consultas recientes guardadas para tu cuenta.
      </DialogoConfirmacion>
    </div>
  )
}


================================================

ARCHIVO: src\components\recomendaciones\BorderBeam.test.jsx
================================================

import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { BorderBeam } from 'border-beam'
import TarjetaRecomendada from './TarjetaRecomendada.jsx'

describe('BorderBeam effect', () => {
  test('renders children wrapped in BorderBeam with default props', () => {
    render(
      <BorderBeam size="md" colorVariant="colorful" strength={0.7}>
        <div data-testid="card">Card content</div>
      </BorderBeam>,
    )

    const card = screen.getByTestId('card')
    expect(card).toBeInTheDocument()
    expect(card).toHaveTextContent('Card content')
  })

  test('supports different size, colorVariant, strength, active and theme props', () => {
    const { rerender } = render(
      <BorderBeam size="sm" colorVariant="ocean" strength={0.5} active={true} theme="dark">
        <div data-testid="styled-card">Ocean Glow</div>
      </BorderBeam>,
    )
    expect(screen.getByTestId('styled-card')).toBeInTheDocument()

    rerender(
      <BorderBeam size="pulse-inner" colorVariant="sunset" strength={0.9} active={false} theme="light">
        <div data-testid="styled-card">Sunset Pulse</div>
      </BorderBeam>,
    )
    expect(screen.getByTestId('styled-card')).toBeInTheDocument()
  })

  test('renders TarjetaRecomendada wrapped with BorderBeam when destacado is true', () => {
    const recurso = {
      _id: 'rec-1',
      nombre: 'Osciloscopio Digital',
      descripcion: 'Para laboratorio de electrónica',
      categoria: 'tecnico',
      imagen: '',
    }

    render(
      <MemoryRouter>
        <TarjetaRecomendada recurso={recurso} razon="Recomendado para tu proyecto" destacado={true} />
      </MemoryRouter>,
    )

    expect(screen.getByText('Osciloscopio Digital')).toBeInTheDocument()
    expect(screen.getByText('Recomendado para tu proyecto')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\components\recomendaciones\Mensajes.jsx
================================================

import { ThinkingOrb } from 'thinking-orbs'
import Icon from '../Icon.jsx'
import Avatar from '../Avatar.jsx'
import { iconos } from '../layout/iconos.jsx'
import TarjetaRecomendada from './TarjetaRecomendada.jsx'
import { buscarCategoria } from '../../utils/recursos.jsx'
import { EJEMPLOS_CONSULTA } from '../../utils/recomendaciones.js'

function AvatarBot() {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-polirent-deep text-polirent-cyan overflow-hidden dark:bg-polirent-cyan/10 dark:text-polirent-cyan" aria-hidden="true">
      <ThinkingOrb state="breathing" size={20} />
    </span>
  )
}

function Hora({ children, clara = false }) {
  return <span className={`mt-1 block text-right text-[11px] ${clara ? 'text-white/70' : 'text-slate-400 dark:text-slate-500'}`}>{children}</span>
}

/* ---------- Burbuja del asistente: saludo, texto, resultados o error ---------- */
export function MensajeAsistente({ mensaje, nombre, onEjemplo }) {
  const { tipo, texto, hora, recomendaciones = [], terminos = [] } = mensaje
  return (
    <li className="flex items-start gap-3">
      <AvatarBot />
      <div className="min-w-0 flex-1 space-y-2">
        {tipo === 'bienvenida' && (
          <span className="inline-block rounded-md bg-polirent-cyan/10 px-2 py-0.5 text-xs font-semibold text-polirent-deep dark:text-polirent-cyan">
            Asistente de IA
          </span>
        )}
        <div
          className={`max-w-2xl rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed ${
            tipo === 'error'
              ? 'bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/30'
              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          {tipo === 'bienvenida' ? (
            <>
              <p>
                ¡Hola, {nombre}! <span aria-hidden="true">👋</span>
              </p>
              <p>Cuéntame sobre tu proyecto o qué necesitas. Puedes decirme, por ejemplo:</p>
              <ul className="mt-2 space-y-1">
                {EJEMPLOS_CONSULTA.map((ejemplo) => (
                  <li key={ejemplo}>
                    <button
                      type="button"
                      onClick={() => onEjemplo(ejemplo)}
                      className="text-left text-polirent-deep underline-offset-2 hover:underline dark:text-polirent-cyan"
                    >
                      “{ejemplo}”
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>{texto}</p>
          )}
          {terminos.length > 0 && (
            <p className="mt-2 flex flex-wrap gap-1.5" aria-label="Términos detectados">
              {terminos.map((t) => (
                <span key={t} className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-polirent-deep ring-1 ring-polirent-cyan/30 dark:bg-slate-900 dark:text-polirent-cyan">
                  {t}
                </span>
              ))}
            </p>
          )}
          <Hora>{hora}</Hora>
        </div>

        {recomendaciones.length > 0 && (
          <section className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200 dark:bg-slate-900/60 dark:ring-slate-800" aria-label="Recursos recomendados">
            <h3 className="mb-3 flex items-center gap-2 px-1 text-sm font-bold text-polirent-cyan">
              <Icon size={16} className="text-polirent-cyan">{iconos.destello}</Icon>
              Recursos recomendados
            </h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-4">
              {recomendaciones.map(({ recurso, razon }) => (
                <TarjetaRecomendada key={recurso._id} recurso={recurso} razon={razon} />
              ))}
            </div>
          </section>
        )}
      </div>
    </li>
  )
}

/* ---------- Burbuja del estudiante con su consulta ---------- */
export function MensajeUsuario({ mensaje, usuario }) {
  const categoria = mensaje.categoria ? buscarCategoria(mensaje.categoria) : null
  return (
    <li className="flex items-start justify-end gap-3">
      <div className="max-w-xl rounded-2xl rounded-tr-sm bg-polirent-deep px-4 py-3 text-sm leading-relaxed text-white shadow-md shadow-polirent-deep/25">
        <p className="whitespace-pre-line">{mensaje.texto}</p>
        {categoria && <p className="mt-2 text-xs font-semibold text-white/80">Filtro: {categoria.plural}</p>}
        <Hora clara>{mensaje.hora}</Hora>
      </div>
      <Avatar usuario={usuario} tamano="sm" className="mt-1" />
    </li>
  )
}

/* ---------- Indicador mientras el asistente busca ---------- */
export function Escribiendo({ state = 'searching', size = 64 }) {
  return (
    <li className="flex items-center gap-3" role="status">
      <ThinkingOrb state={state} size={size} />
      <span className="flex items-center gap-2 rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
        Buscando recursos…
      </span>
    </li>
  )
}


================================================

ARCHIVO: src\components\recomendaciones\ModalCargaRecomendaciones.jsx
================================================

import { useEffect, useRef, useState } from 'react'
import { ThinkingOrb } from 'thinking-orbs'

const MENSAJES = [
  'Analizando las necesidades de tu proyecto…',
  'Buscando recursos relacionados en el catálogo…',
  'Comparando categorías y palabras clave…',
  'Ordenando las opciones más pertinentes…',
  'Preparando tus recomendaciones…',
  'Un momento más, estamos afinando la búsqueda…',
]

export default function ModalCargaRecomendaciones() {
  const [indiceMensaje, setIndiceMensaje] = useState(0)
  const panel = useRef(null)

  useEffect(() => {
    panel.current?.focus()
    const intervalo = window.setInterval(() => {
      setIndiceMensaje((actual) => (actual + 1) % MENSAJES.length)
    }, 2500)
    return () => window.clearInterval(intervalo)
  }, [])

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-md">
      <section
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-busy="true"
        aria-labelledby="titulo-carga-recomendaciones"
        aria-describedby="mensaje-carga-recomendaciones"
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-polirent-cyan/20 bg-[#012434] px-7 py-9 text-center text-white shadow-2xl shadow-black/40 outline-none sm:px-10 sm:py-11 dark:bg-slate-900"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(40,175,203,0.22),transparent_58%)]"
        />
        <div className="relative">
          <p className="text-xs font-bold tracking-[0.24em] text-polirent-cyan uppercase">PoliRent · recomendaciones</p>
          <div className="relative mx-auto mt-7 grid h-28 w-28 place-items-center">
            <span aria-hidden="true" className="absolute inset-0 rounded-full border border-polirent-cyan/30 motion-safe:animate-ping" />
            <span aria-hidden="true" className="absolute inset-2 rounded-full border border-dashed border-polirent-cyan/50 motion-safe:animate-spin" />
            <span className="grid h-20 w-20 place-items-center rounded-full bg-white/5 ring-1 ring-white/10">
              <ThinkingOrb state="searching" size={64} />
            </span>
          </div>
          <h2 id="titulo-carga-recomendaciones" className="mt-5 text-2xl font-extrabold tracking-tight text-polirent-cyan sm:text-3xl">
            Buscando recursos para ti
          </h2>
          <p
            id="mensaje-carga-recomendaciones"
            aria-live="polite"
            aria-atomic="true"
            className="mt-3 min-h-12 text-sm leading-6 text-slate-300"
          >
            {MENSAJES[indiceMensaje]}
          </p>
          <div aria-hidden="true" className="mt-5 flex justify-center gap-2">
            {[0, 1, 2].map((punto) => (
              <span
                key={punto}
                className="h-1.5 w-1.5 rounded-full bg-polirent-cyan motion-safe:animate-bounce"
                style={{ animationDelay: `${punto * 140}ms` }}
              />
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-400">Esto puede tomar unos segundos.</p>
        </div>
      </section>
    </div>
  )
}


================================================

ARCHIVO: src\components\recomendaciones\PanelFiltros.jsx
================================================

import { CATEGORIAS } from '../../utils/recursos.jsx'

const chip = (activo) =>
  `rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition-colors ${
    activo
      ? 'bg-polirent-deep text-white ring-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434]'
      : 'bg-white text-slate-600 ring-slate-200 hover:bg-polirent-cyan/10 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700 dark:hover:bg-slate-700'
  }`

/* ---------- Filtro compacto por categoría (se aplica a la siguiente consulta) ---------- */
export default function PanelFiltros({ id, categoria, onCategoria }) {
  return (
    <div id={id} className="rounded-xl bg-polirent-cyan/5 p-3 ring-1 ring-polirent-cyan/20 dark:bg-slate-800/60 dark:ring-polirent-cyan/20">
      <p className="mb-2 text-xs font-bold text-polirent-cyan">Tipo de recurso</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Tipo de recurso">
        <button type="button" aria-pressed={!categoria} onClick={() => onCategoria('')} className={chip(!categoria)}>
          Todos
        </button>
        {CATEGORIAS.map((c) => (
          <button key={c.valor} type="button" aria-pressed={categoria === c.valor} onClick={() => onCategoria(c.valor)} className={chip(categoria === c.valor)}>
            {c.plural}
          </button>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">Solo se recomiendan recursos disponibles.</p>
    </div>
  )
}


================================================

ARCHIVO: src\components\recomendaciones\PanelLateral.jsx
================================================

import Icon from '../Icon.jsx'
import { iconos } from '../layout/iconos.jsx'
import { tarjetaPanel, tituloSeccionPanel } from '../dashboard/comunes.jsx'
import { CONSEJOS_CONSULTA } from '../../utils/recomendaciones.js'
import { formatearFecha } from '../../utils/prestamos.js'

const DIA = 24 * 60 * 60 * 1000

const fechaRelativa = (fecha, ahora) => {
  const hora = new Date(fecha).toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', hour12: false })
  const dias = Math.round((new Date(ahora).setHours(0, 0, 0, 0) - new Date(fecha).setHours(0, 0, 0, 0)) / DIA)
  if (dias === 0) return `Hoy, ${hora}`
  if (dias === 1) return `Ayer, ${hora}`
  return formatearFecha(fecha)
}

/* ---------- Consejos para escribir una buena consulta ---------- */
export function ConsejosRapidos() {
  return (
    <section aria-labelledby="titulo-consejos" className={`${tarjetaPanel} p-5`}>
      <div className="flex items-start gap-3">
        <Icon size={24} className="shrink-0 text-polirent-cyan">{iconos.foco}</Icon>
        <div>
          <h2 id="titulo-consejos" className={tituloSeccionPanel}>
            Información rápida
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Consejos para mejores resultados</p>
        </div>
      </div>
      <ul className="mt-4 space-y-3">
        {CONSEJOS_CONSULTA.map((consejo) => (
          <li key={consejo} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-polirent-lime text-polirent-deep" aria-hidden="true">
              <Icon size={12} stroke={3}>{iconos.check}</Icon>
            </span>
            {consejo}
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- Últimas consultas del estudiante (guardadas en este navegador) ---------- */
export function ConsultasRecientes({ consultas, ahora, onRepetir, deshabilitado }) {
  return (
    <section aria-labelledby="titulo-consultas" className={`${tarjetaPanel} p-5`}>
      <h2 id="titulo-consultas" className={`flex items-center gap-3 ${tituloSeccionPanel}`}>
        <Icon size={22} className="text-polirent-cyan">{iconos.reloj}</Icon>
        Mis consultas recientes
      </h2>
      {consultas.length ? (
        <ul className="mt-3 space-y-1">
          {consultas.map(({ texto, fecha }) => (
            <li key={texto}>
              <button
                type="button"
                onClick={() => onRepetir(texto)}
                disabled={deshabilitado}
                className="-mx-2 flex w-full items-start rounded-lg px-2 py-2 text-left transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:hover:bg-slate-800/60"
              >
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-xs font-semibold text-slate-700 dark:text-slate-200">{texto}</span>
                  <span className="block text-[11px] text-slate-400 dark:text-slate-500">{fechaRelativa(fecha, ahora)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Tus consultas aparecerán aquí para repetirlas con un clic.</p>
      )}
    </section>
  )
}


================================================

ARCHIVO: src\components\recomendaciones\TarjetaRecomendada.jsx
================================================

import { Link } from 'react-router-dom'
import { BorderBeam } from 'border-beam'
import Icon from '../Icon.jsx'
import ImagenRecurso from '../recursos/ImagenRecurso.jsx'
import { iconos } from '../layout/iconos.jsx'
import { buscarCategoria } from '../../utils/recursos.jsx'

/* ---------- Recurso recomendado; la imagen viene de recurso.imagen (Cloudinary) ---------- */
export default function TarjetaRecomendada({ recurso, razon, destacado = true }) {
  const categoria = buscarCategoria(recurso.categoria)
  const tarjeta = (
    <article className="flex h-full flex-col rounded-xl bg-polirent-surface p-3 ring-1 ring-polirent-cyan/20 transition-shadow hover:shadow-md hover:shadow-polirent-deep/10 dark:bg-slate-800/60 dark:ring-polirent-cyan/20">
      <div className="relative">
        <ImagenRecurso recurso={recurso} tamanoIcono={32} className="aspect-4/3 w-full rounded-lg" />
        <span className={`absolute top-2 left-2 rounded-md px-2 py-0.5 text-xs font-bold ${categoria.tono}`}>
          {categoria.etiqueta}
        </span>
      </div>
      <h3 className="mt-3 line-clamp-2 text-sm font-bold text-polirent-cyan">
        <Link to={`/recursos/${recurso._id}`} className="hover:text-polirent-deep hover:underline dark:hover:text-[#68d2e3]">
          {recurso.nombre}
        </Link>
      </h3>
      <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">{recurso.descripcion || razon}</p>
      {razon && recurso.descripcion && (
        <p className="mt-1.5 line-clamp-2 text-[11px] text-polirent-deep dark:text-polirent-cyan" title={razon}>
          {razon}
        </p>
      )}
      <p className="mt-auto flex items-center gap-1.5 pt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
        <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
        Disponible
      </p>
      {/* En el panel no se reserva: lleva a la ficha pública del catálogo, donde está la reserva */}
      <Link
        to={`/recursos/${recurso._id}`}
        aria-label={`Ver ${recurso.nombre} en recursos`}
        className="mt-3 inline-flex items-center justify-center gap-1 rounded-lg bg-polirent-deep px-3 py-1.5 text-xs font-semibold text-white shadow-sm shadow-polirent-deep/25 transition-colors hover:bg-[#01384f] dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
      >
        Ver en recursos <Icon size={12}>{iconos.flecha}</Icon>
      </Link>
    </article>
  )

  if (destacado) {
    return (
      <BorderBeam size="md" colorVariant="colorful" strength={0.7} className="h-full">
        {tarjeta}
      </BorderBeam>
    )
  }

  return tarjeta
}


================================================

ARCHIVO: src\components\recomendaciones\ThinkingOrb.test.jsx
================================================

import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ThinkingOrb } from 'thinking-orbs'
import { Escribiendo } from './Mensajes.jsx'

describe('ThinkingOrb & AI Thinking Indicator', () => {
  test('renders ThinkingOrb with default state and size 64', () => {
    render(<ThinkingOrb state="searching" size={64} />)
    const orb = screen.getByRole('img')
    expect(orb).toBeInTheDocument()
    expect(orb).toHaveAttribute('aria-label', 'Searching…')
    expect(orb).toHaveStyle({ width: '64px', height: '64px' })
  })

  test('renders ThinkingOrb at inline-text size 20', () => {
    render(<ThinkingOrb state="working" size={20} />)
    const orb = screen.getByRole('img')
    expect(orb).toBeInTheDocument()
    expect(orb).toHaveAttribute('aria-label', 'Working…')
    expect(orb).toHaveStyle({ width: '20px', height: '20px' })
  })

  test('renders all 9 thinking states', () => {
    const states = [
      'working',
      'searching',
      'solving',
      'listening',
      'connecting',
      'weaving',
      'composing',
      'breathing',
      'shaping',
    ]

    for (const state of states) {
      const { unmount } = render(<ThinkingOrb state={state} size={64} />)
      expect(screen.getByRole('img')).toBeInTheDocument()
      unmount()
    }
  })

  test('renders Escribiendo component with ThinkingOrb', () => {
    render(<Escribiendo />)
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByRole('img')).toBeInTheDocument()
    expect(screen.getByText('Buscando recursos…')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\components\recursos\CatalogoRecursos.jsx
================================================

import FiltrosRecursos from './FiltrosRecursos.jsx'
import TarjetaRecurso from './TarjetaRecurso.jsx'
import { EsqueletoRecursos, ErrorRecursos, SinRecursos } from './EstadosLista.jsx'
import useFiltrosRecursos from '../../hooks/useFiltrosRecursos.js'
import useRecursos from '../../hooks/useRecursos.js'

/* ---------- Catálogo completo (GET /api/recursos) con búsqueda y filtros en la URL (HU-006 / HU-007) ---------- */
export default function CatalogoRecursos() {
  const filtros = useFiltrosRecursos()
  const { recursos, cargando, error, recargar } = useRecursos(filtros.filtros)

  return (
    <div className="space-y-6">
      <FiltrosRecursos {...filtros} />

      <div aria-live="polite">
        {!cargando && !error && (
          <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
            {recursos.length} {recursos.length === 1 ? 'recurso encontrado' : 'recursos encontrados'}
          </p>
        )}
        {cargando ? (
          <EsqueletoRecursos />
        ) : error ? (
          <ErrorRecursos mensaje={error} onReintentar={recargar} />
        ) : recursos.length === 0 ? (
          <SinRecursos hayFiltros={filtros.hayFiltros} onLimpiar={filtros.limpiar} />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recursos.map((r, i) => (
              <TarjetaRecurso key={r._id} recurso={r} indice={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


================================================

ARCHIVO: src\components\recursos\EstadosLista.jsx
================================================

import Alerta from '../Alerta.jsx'
const botonSecundario =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-polirent-cyan/40 px-4 py-2 text-sm font-semibold text-polirent-deep transition-colors hover:bg-polirent-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:text-polirent-cyan dark:hover:bg-slate-800'

/* ---------- Esqueleto de carga para la grilla de recursos ---------- */
export function EsqueletoRecursos({ cantidad = 6 }) {
  return (
    <div role="status" aria-label="Cargando recursos" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: cantidad }, (_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl bg-polirent-surface ring-1 ring-polirent-cyan/20 dark:bg-slate-900 dark:ring-polirent-cyan/20">
          <div className="aspect-[4/3] bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  )
}

/* ---------- Error de carga con opción de reintentar ---------- */
export function ErrorRecursos({ mensaje, onReintentar }) {
  return (
    <div className="space-y-3">
      <Alerta>{mensaje}</Alerta>
      <button type="button" onClick={onReintentar} className={botonSecundario}>
        Reintentar
      </button>
    </div>
  )
}

/* ---------- Sin resultados ---------- */
export function SinRecursos({ hayFiltros, onLimpiar, children }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-polirent-cyan/35 px-6 py-14 text-center dark:border-polirent-cyan/25">
      <p className="font-script text-3xl font-bold text-polirent-cyan">
        {hayFiltros ? 'Nada por aquí…' : 'Aún no hay recursos'}
      </p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        {hayFiltros
          ? 'Ningún recurso coincide con tu búsqueda. Prueba con otros filtros.'
          : 'Cuando las asociaciones registren recursos aparecerán en este catálogo.'}
      </p>
      <div className="mt-5 flex justify-center gap-3">
        {hayFiltros && (
          <button type="button" onClick={onLimpiar} className={botonSecundario}>
            Limpiar filtros
          </button>
        )}
        {children}
      </div>
    </div>
  )
}


================================================

ARCHIVO: src\components\recursos\EtiquetaEstado.jsx
================================================

import { buscarEstado } from '../../utils/recursos.jsx'

/* ---------- Píldora con el estado del recurso ---------- */
export default function EtiquetaEstado({ estado, className = '' }) {
  const { etiqueta, tono, punto } = buscarEstado(estado)
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${tono} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${punto}`} aria-hidden="true" />
      {etiqueta}
    </span>
  )
}


================================================

ARCHIVO: src\components\recursos\FiltrosRecursos.jsx
================================================

import Icon from '../Icon.jsx'
import { icons, inputClass, selectClass } from '../auth/authStyles.jsx'
import { CATEGORIAS, ESTADOS } from '../../utils/recursos.jsx'

const lupa = (
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </>
)

const chip = (activo) =>
  `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan ${
    activo
      ? 'bg-polirent-deep text-white shadow-md dark:bg-polirent-cyan dark:text-[#012434]'
      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-polirent-cyan/10 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800'
  }`

/* ---------- Búsqueda + filtros por categoría y estado ---------- */
export default function FiltrosRecursos({ buscar, categoria, estado, onBuscar, onCategoria, onEstado }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="buscar" className="sr-only">
            Buscar recursos
          </label>
          <Icon size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
            {lupa}
          </Icon>
          <input
            id="buscar"
            type="search"
            value={buscar}
            onChange={(e) => onBuscar(e.target.value)}
            placeholder="Buscar por nombre o descripción…"
            maxLength={100}
            className={inputClass(false)}
          />
        </div>
        <div className="relative sm:w-56">
          <label htmlFor="estado" className="sr-only">
            Filtrar por estado
          </label>
          <select id="estado" value={estado} onChange={(e) => onEstado(e.target.value)} className={selectClass}>
            <option value="">Todos los estados</option>
            {ESTADOS.map((e) => (
              <option key={e.valor} value={e.valor}>
                {e.etiqueta}
              </option>
            ))}
          </select>
          <Icon size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400">
            {icons.chevron}
          </Icon>
        </div>
      </div>

      <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={!categoria} onClick={() => onCategoria('')} className={chip(!categoria)}>
          Todas
        </button>
        {CATEGORIAS.map((c) => (
          <button
            key={c.valor}
            type="button"
            aria-pressed={categoria === c.valor}
            onClick={() => onCategoria(c.valor)}
            className={chip(categoria === c.valor)}
          >
            <Icon size={16}>{c.icono}</Icon>
            {c.plural}
          </button>
        ))}
      </div>
    </div>
  )
}


================================================

ARCHIVO: src\components\recursos\ImagenRecurso.jsx
================================================

import Icon from '../Icon.jsx'
import { buscarCategoria } from '../../utils/recursos.jsx'

/* ---------- Foto del recurso o, si no tiene, ilustración con el icono de su categoría ---------- */
export default function ImagenRecurso({ recurso, className = '', tamanoIcono = 44, ajusteImagen = 'cover' }) {
  const categoria = buscarCategoria(recurso.categoria)

  if (recurso.imagen) {
    const ajuste = ajusteImagen === 'contain' ? 'object-contain' : 'object-cover'
    return <img src={recurso.imagen} alt={recurso.nombre} loading="lazy" className={`block ${ajuste} ${className}`} />
  }
  return (
    <div
      className={`relative grid place-items-center overflow-hidden bg-linear-to-br ${categoria.acento} to-transparent bg-slate-100 dark:bg-slate-800 ${className}`}
      aria-hidden="true"
    >
      {/* silueta de montaña, el mismo motivo de la landing */}
      <svg className="absolute right-0 bottom-0 h-1/2 w-full text-slate-900/5 dark:text-white/5" viewBox="0 0 320 100" preserveAspectRatio="none" fill="currentColor">
        <path d="M0 100 70 60l30 12 60-50 25 15 20-12 55 40 60 15v20z" />
      </svg>
      <span className={`relative grid place-items-center rounded-2xl p-3 ${categoria.tono}`}>
        <Icon size={tamanoIcono} stroke={1.6}>{categoria.icono}</Icon>
      </span>
    </div>
  )
}


================================================

ARCHIVO: src\components\recursos\TarjetaRecurso.jsx
================================================

import { Link } from 'react-router-dom'
import EtiquetaEstado from './EtiquetaEstado.jsx'
import ImagenRecurso from './ImagenRecurso.jsx'
import { buscarCategoria } from '../../utils/recursos.jsx'

const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

/* ---------- Tarjeta del catálogo (HU-006/007) ---------- */
export default function TarjetaRecurso({ recurso, indice = 0 }) {
  const categoria = buscarCategoria(recurso.categoria)

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-polirent-surface shadow-sm ring-1 ring-polirent-cyan/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-polirent-deep/10 hover:ring-polirent-cyan/50 motion-safe:animate-aparecer dark:bg-slate-900 dark:ring-polirent-cyan/20"
      style={{ animationDelay: `${Math.min(indice, 11) * 45}ms` }}
    >
      <div className="aspect-[4/3] w-full bg-white dark:bg-slate-800">
        <ImagenRecurso recurso={recurso} ajusteImagen="contain" className="h-full w-full" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md bg-polirent-cyan/10 px-2 py-0.5 text-[11px] font-bold tracking-wider text-polirent-deep uppercase ring-1 ring-polirent-cyan/25 dark:text-polirent-cyan">
            {categoria.etiqueta}
          </span>
          <EtiquetaEstado estado={recurso.estado} />
        </div>
        <h3 className="mt-3 text-base leading-snug font-bold text-polirent-cyan">
          {/* el enlace cubre toda la tarjeta */}
          <Link to={`/recursos/${recurso._id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {recurso.nombre}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
          {recurso.descripcion || 'Sin descripción.'}
        </p>
        <p className="mt-auto pt-4 text-sm font-bold text-polirent-deep dark:text-polirent-lime">
          {Number(recurso.precio) > 0
            ? <><span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Precio:</span>{formatearMoneda(recurso.precio)}</>
            : 'Sin precio registrado'}
        </p>
      </div>
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-polirent-cyan group-has-[:focus-visible]:ring-2" aria-hidden="true" />
    </article>
  )
}


================================================

ARCHIVO: src\components\routes\RutaProtegida.jsx
================================================

import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore.js'

/* Solo deja pasar a usuarios autenticados (y, si se indica, con alguno de los roles) */
export default function RutaProtegida({ roles }) {
  const token = useAuthStore((state) => state.token)
  const usuario = useAuthStore((state) => state.usuario)
  const location = useLocation()

  if (!token) return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  if (roles && !roles.includes(usuario?.rol)) return <Navigate to="/" replace />
  return <Outlet />
}


================================================

ARCHIVO: src\components\routes\SoloInvitados.jsx
================================================

import { Navigate, Outlet } from 'react-router-dom'
import { rutaInicio, useAuthStore } from '../../store/authStore.js'

/* Login, registro y recuperación de clave no tienen sentido con una sesión activa */
export default function SoloInvitados() {
  const token = useAuthStore((state) => state.token)
  const usuario = useAuthStore((state) => state.usuario)
  return token ? <Navigate to={rutaInicio(usuario)} replace /> : <Outlet />
}


================================================

ARCHIVO: src\components\SelectorSeccionesPenalizacion.jsx
================================================

import { useRef } from 'react'

const clasesBoton =
  'min-h-10 shrink-0 whitespace-nowrap rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan'

export default function SelectorSeccionesPenalizacion({
  secciones,
  activa,
  onCambiar,
  idBase,
  ariaLabel = 'Secciones de la penalización',
}) {
  const botones = useRef([])

  const navegarConTeclado = (evento, indice) => {
    let siguiente
    if (evento.key === 'ArrowRight') siguiente = (indice + 1) % secciones.length
    else if (evento.key === 'ArrowLeft') siguiente = (indice - 1 + secciones.length) % secciones.length
    else if (evento.key === 'Home') siguiente = 0
    else if (evento.key === 'End') siguiente = secciones.length - 1
    else return

    evento.preventDefault()
    onCambiar(secciones[siguiente].id)
    botones.current[siguiente]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      aria-orientation="horizontal"
      className="flex min-w-0 max-w-full flex-nowrap gap-1 overflow-x-auto pb-1"
    >
      {secciones.map((seccion, indice) => {
        const seleccionada = seccion.id === activa
        return (
          <button
            key={seccion.id}
            ref={(elemento) => { botones.current[indice] = elemento }}
            id={`${idBase}-tab-${seccion.id}`}
            type="button"
            role="tab"
            aria-selected={seleccionada}
            aria-controls={`${idBase}-panel`}
            tabIndex={seleccionada ? 0 : -1}
            onClick={() => onCambiar(seccion.id)}
            onKeyDown={(evento) => navegarConTeclado(evento, indice)}
            className={`${clasesBoton} ${
              seleccionada
                ? 'border-polirent-deep bg-polirent-deep text-white dark:border-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434]'
                : 'border-polirent-cyan/30 bg-transparent text-polirent-deep hover:bg-polirent-cyan/10 dark:border-polirent-cyan/25 dark:text-slate-200 dark:hover:text-white'
            }`}
          >
            {seccion.etiqueta}
          </button>
        )
      })}
    </div>
  )
}


================================================

ARCHIVO: src\components\SesionUsuario.jsx
================================================

import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Avatar from './Avatar.jsx'
import { icons } from './auth/authStyles.jsx'
import { esAdministrador, rutaInicio, useAuthStore } from '../store/authStore.js'
import useCerrarSesion from '../hooks/useCerrarSesion.js'

/* ---------- Acciones del usuario autenticado en el encabezado ---------- */
export default function SesionUsuario({ className = '' }) {
  const usuario = useAuthStore((state) => state.usuario)
  const cerrarSesion = useCerrarSesion()

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Link
        to={rutaInicio(usuario)}
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-polirent-deep hover:bg-polirent-cyan/10 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <Avatar usuario={usuario} tamano="sm" />
        <span className="flex flex-col leading-tight">
          {usuario?.nombres?.split(' ')[0] ?? 'Mi perfil'}
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {esAdministrador(usuario) ? 'Administrador' : 'Estudiante'}
          </span>
        </span>
      </Link>
      <button
        type="button"
        onClick={cerrarSesion}
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-polirent-cyan/40 px-4 py-2 text-sm font-semibold text-polirent-deep transition-colors hover:bg-polirent-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:border-polirent-cyan/30 dark:text-polirent-cyan dark:hover:bg-slate-800"
      >
        <Icon size={16}>{icons.logout}</Icon> Cerrar sesión
      </button>
    </div>
  )
}


================================================

ARCHIVO: src\components\ThemeToggle.jsx
================================================

import useDarkMode from '../hooks/darkMode.js'

const sol = (
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </>
)
const luna = <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />

/* ---------- Botón para alternar modo claro / oscuro ---------- */
export default function ThemeToggle({ className = '' }) {
  const isDarkMode = useDarkMode((state) => state.isDarkMode)
  const toggleDarkMode = useDarkMode((state) => state.toggleDarkMode)
  const etiqueta = isDarkMode ? 'Activar modo claro' : 'Activar modo oscuro'

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      aria-label={etiqueta}
      title={etiqueta}
      className={`rounded-lg p-2 text-polirent-deep transition-colors hover:bg-polirent-cyan/10 dark:text-polirent-cyan dark:hover:bg-slate-800 ${className}`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isDarkMode ? sol : luna}
      </svg>
    </button>
  )
}


================================================

ARCHIVO: src\hooks\darkMode.js
================================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// persist hidrata de forma síncrona desde localStorage ('theme'), así que el
// estado ya refleja la preferencia guardada al terminar create().
const useDarkMode = create(
    persist(
        (set) => ({
            isDarkMode: false,
            setIsDarkMode: (value) => set({ isDarkMode: value }),
            toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode }))
        }),
        { name: 'theme' }
    )
)

if (typeof window !== 'undefined') {
    document.documentElement.classList.toggle('dark', useDarkMode.getState().isDarkMode)
    useDarkMode.subscribe((state) => {
        document.documentElement.classList.toggle('dark', state.isDarkMode)
    })
}

export default useDarkMode


================================================

ARCHIVO: src\hooks\useCerrarSesion.js
================================================

import { useNavigate } from 'react-router-dom'
import { cerrarSesion as cerrarSesionApi } from '../services/authService.js'
import { useAuthStore } from '../store/authStore.js'

/* Invalida el token en el backend y limpia la sesión local aunque la petición falle */
export default function useCerrarSesion() {
  const navigate = useNavigate()
  const cerrarSesion = useAuthStore((state) => state.cerrarSesion)

  return async () => {
    try {
      await cerrarSesionApi()
    } catch {
      // sin conexión o token ya inválido: igual se cierra la sesión local
    } finally {
      cerrarSesion()
      navigate('/', { replace: true })
    }
  }
}


================================================

ARCHIVO: src\hooks\useDashboard.js
================================================

import { useEffect, useState } from 'react'
import { listarMisPrestamos } from '../services/prestamoService.js'
import { obtenerRecomendaciones } from '../services/recomendacionService.js'
import { obtenerMensajeError } from '../services/authService.js'

const LIMITE_RECOMENDACIONES = 4

// Sin una consulta del estudiante, el contexto se arma con su facultad y los recursos que ya pidió
const contextoPorDefecto = (facultad, prestamos) =>
  [facultad || 'Proyecto universitario', ...new Set(prestamos.map((p) => p.recurso?.nombre).filter(Boolean))]
    .join(' ')
    .slice(0, 500)

/* Carga las solicitudes del estudiante y, con ellas, sus recomendaciones (HU-007 / HU-009) */
export default function useDashboard(facultad) {
  const [prestamos, setPrestamos] = useState({ cargando: true, error: '', lista: [], ahora: 0 })
  const [recomendaciones, setRecomendaciones] = useState({ cargando: true, error: '', lista: [] })

  useEffect(() => {
    const controlador = new AbortController()
    const { signal } = controlador
    const cancelado = () => signal.aborted

    listarMisPrestamos({}, { signal })
      .then(({ prestamos: lista = [] }) => {
        setPrestamos({ cargando: false, error: '', lista, ahora: Date.now() })
        return obtenerRecomendaciones(
          { contexto: contextoPorDefecto(facultad, lista), limite: LIMITE_RECOMENDACIONES },
          { signal },
        )
          .then(({ recomendaciones: sugeridas = [] }) => setRecomendaciones({ cargando: false, error: '', lista: sugeridas }))
          .catch((error) => {
            if (!cancelado()) setRecomendaciones({ cargando: false, error: obtenerMensajeError(error), lista: [] })
          })
      })
      .catch((error) => {
        if (cancelado()) return
        setPrestamos({ cargando: false, error: obtenerMensajeError(error), lista: [], ahora: Date.now() })
        setRecomendaciones({ cargando: false, error: '', lista: [] })
      })

    return () => controlador.abort()
  }, [facultad])

  return { prestamos, recomendaciones }
}


================================================

ARCHIVO: src\hooks\useDashboardAdmin.js
================================================

import { useCallback, useEffect, useState } from 'react'
import { listarPrestamos } from '../services/prestamoService.js'
import { listarRecursos } from '../services/recursoService.js'
import { consultarMetricas } from '../services/reporteService.js'
import { obtenerMensajeError } from '../services/authService.js'

/* Solicitudes, recursos y métricas del administrador; `ahora` se fija al recibir los datos */
export default function useDashboardAdmin() {
  const [version, setVersion] = useState(0)
  const [datos, setDatos] = useState({ cargando: true, error: '', errorMetricas: '', prestamos: [], recursos: [], metricas: null, ahora: 0 })

  useEffect(() => {
    const controlador = new AbortController()
    const { signal } = controlador
    Promise.allSettled([
      listarPrestamos({}, { signal }),
      listarRecursos({}, { signal }),
      consultarMetricas({ signal }),
    ])
      .then(([prestamosResult, recursosResult, metricasResult]) => {
        const prestamos = prestamosResult.status === 'fulfilled' ? (prestamosResult.value?.prestamos ?? []) : []
        const recursos = recursosResult.status === 'fulfilled' ? (recursosResult.value?.recursos ?? []) : []
        const metricas = metricasResult.status === 'fulfilled' ? metricasResult.value : null
        const errorMetricas = metricasResult.status === 'rejected' ? obtenerMensajeError(metricasResult.reason) : ''
        const error = [prestamosResult, recursosResult].find((r) => r.status === 'rejected')
        if (!signal.aborted) {
          setDatos({
            cargando: false,
            error: error ? obtenerMensajeError(error.reason) : '',
            errorMetricas,
            prestamos,
            recursos,
            metricas,
            ahora: Date.now(),
          })
        }
      })
      .catch((error) => {
        if (!signal.aborted) setDatos((d) => ({ ...d, cargando: false, error: obtenerMensajeError(error), ahora: Date.now() }))
      })
    return () => controlador.abort()
  }, [version])

  // al recargar se mantienen los datos anteriores mientras llega la respuesta
  const recargar = useCallback(() => setVersion((v) => v + 1), [])
  return { ...datos, recargar }
}


================================================

ARCHIVO: src\hooks\useDebounce.js
================================================

import { useEffect, useState } from 'react'

/* Devuelve el valor solo cuando deja de cambiar durante `espera` ms (evita una petición por tecla) */
export default function useDebounce(valor, espera = 350) {
  const [diferido, setDiferido] = useState(valor)
  useEffect(() => {
    const id = setTimeout(() => setDiferido(valor), espera)
    return () => clearTimeout(id)
  }, [valor, espera])
  return diferido
}


================================================

ARCHIVO: src\hooks\useFacultades.js
================================================

import { useCallback, useEffect, useState } from 'react'
import { obtenerFacultades, obtenerMensajeError } from '../services/authService.js'

const ERROR_CARGA = 'No se pudo cargar la lista de facultades. Inténtalo nuevamente.'

export default function useFacultades() {
  const [facultades, setFacultades] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [intentos, setIntentos] = useState(0)

  useEffect(() => {
    let activo = true

    obtenerFacultades()
      .then((resultado) => {
        if (!activo) return
        if (!Array.isArray(resultado) || resultado.length === 0) {
          setFacultades([])
          setError(ERROR_CARGA)
          return
        }
        setFacultades(resultado)
      })
      .catch((errorCarga) => {
        if (!activo) return
        setFacultades([])
        setError(obtenerMensajeError(errorCarga))
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [intentos])

  const reintentar = useCallback(() => {
    setFacultades([])
    setCargando(true)
    setError('')
    setIntentos((actual) => actual + 1)
  }, [])

  return { facultades, cargando, error, reintentar }
}


================================================

ARCHIVO: src\hooks\useFiltrosRecursos.js
================================================

import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useDebounce from './useDebounce.js'
import { CATEGORIAS, ESTADOS } from '../utils/recursos.jsx'

const valido = (lista, valor) => (lista.some((x) => x.valor === valor) ? valor : '')

/* Filtros del catálogo guardados en la URL (?categoria=&estado=&buscar=) para poder compartir el enlace */
export default function useFiltrosRecursos({ incluirCategoria = true } = {}) {
  const [params, setParams] = useSearchParams()
  const [buscar, setBuscar] = useState(params.get('buscar') ?? '')
  const categoria = incluirCategoria ? valido(CATEGORIAS, params.get('categoria')) : ''
  const estado = valido(ESTADOS, params.get('estado'))
  const buscarDiferido = useDebounce(buscar.trim())

  const actualizar = (clave, valor) =>
    setParams(
      (prev) => {
        const siguiente = new URLSearchParams(prev)
        if (valor) siguiente.set(clave, valor)
        else siguiente.delete(clave)
        return siguiente
      },
      { replace: true },
    )

  const onBuscar = (valor) => {
    setBuscar(valor)
    actualizar('buscar', valor.trim())
  }

  const limpiar = () => {
    setBuscar('')
    setParams({}, { replace: true })
  }

  return {
    buscar,
    categoria,
    estado,
    filtros: { categoria, estado, buscar: buscarDiferido },
    hayFiltros: Boolean(buscar.trim() || categoria || estado),
    onBuscar,
    onCategoria: (valor) => actualizar('categoria', valor),
    onEstado: (valor) => actualizar('estado', valor),
    limpiar,
  }
}


================================================

ARCHIVO: src\hooks\useMisPrestamos.js
================================================

import { useCallback, useEffect, useState } from 'react'
import { listarMisPrestamos } from '../services/prestamoService.js'
import { obtenerMensajeError } from '../services/authService.js'

/* Solicitudes del estudiante; `ahora` se fija al recibir la respuesta para calcular plazos */
export default function useMisPrestamos() {
  const [version, setVersion] = useState(0)
  const [resultado, setResultado] = useState({ version: -1, error: '', prestamos: [], ahora: 0 })

  useEffect(() => {
    const controlador = new AbortController()
    listarMisPrestamos({}, { signal: controlador.signal })
      .then(({ prestamos = [] }) => setResultado({ version, error: '', prestamos, ahora: Date.now() }))
      .catch((error) => {
        if (!controlador.signal.aborted) setResultado({ version, error: obtenerMensajeError(error), prestamos: [], ahora: Date.now() })
      })
    return () => controlador.abort()
  }, [version])

  const recargar = useCallback(() => setVersion((v) => v + 1), [])
  // solo se muestra el esqueleto en la primera carga; al recargar se mantienen los datos anteriores
  return { cargando: resultado.version === -1, ...resultado, recargar }
}


================================================

ARCHIVO: src\hooks\useRecursos.js
================================================

import { useCallback, useEffect, useState } from 'react'
import { listarRecursos } from '../services/recursoService.js'
import { obtenerMensajeError } from '../services/authService.js'

/* Carga el catálogo con los filtros dados; cancela la petición anterior si los filtros cambian */
export default function useRecursos({ categoria = '', estado = '', buscar = '' } = {}) {
  const [version, setVersion] = useState(0)
  const [resultado, setResultado] = useState({ clave: null, error: '', recursos: [] })
  // "cargando" se deriva: la última respuesta corresponde a otros filtros (o aún no llega)
  const clave = JSON.stringify([categoria, estado, buscar, version])

  useEffect(() => {
    const controlador = new AbortController()
    listarRecursos({ categoria, estado, buscar }, { signal: controlador.signal })
      .then(({ recursos }) => setResultado({ clave, error: '', recursos }))
      .catch((error) => {
        if (!controlador.signal.aborted) setResultado({ clave, error: obtenerMensajeError(error), recursos: [] })
      })
    return () => controlador.abort()
  }, [categoria, estado, buscar, clave])

  const recargar = useCallback(() => setVersion((v) => v + 1), [])
  return { cargando: resultado.clave !== clave, error: resultado.error, recursos: resultado.recursos, recargar }
}


================================================

ARCHIVO: src\index.css
================================================

@import "tailwindcss";

/* Modo oscuro por clase (.dark en <html>), usado por hooks/darkMode.js */
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  --font-script: "Caveat", cursive;

  --color-epn-950: #071a33;
  --color-epn-900: #0b2447;
  --color-epn-800: #102e5a;
  --color-brand-500: #1677ff;
  --color-brand-600: #0b63e5;
  --color-brand-400: #3b9bff;
  --color-polirent-deep: #014e6a;
  --color-polirent-cyan: #28afcb;
  --color-polirent-pink: #ff3d8e;
  --color-polirent-surface: #f7fafc;
  --color-polirent-lime: #d8ff00;

  /* Entrada escalonada de tarjetas (usar con motion-safe: y animation-delay) */
  --animate-aparecer: aparecer 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  @keyframes aparecer {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

/* Barra de desplazamiento fina para zonas oscuras (barra lateral del panel) */
@utility scroll-fino {
  scrollbar-width: thin;
  scrollbar-color: rgb(255 255 255 / 0.2) transparent;
}

@keyframes progreso-scroll {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.scroll-progreso {
  transform-origin: left;
}

.scroll-tabla {
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 #f8fafc;
}

.scroll-tabla::-webkit-scrollbar {
  width: 0.625rem;
  height: 0;
}

.scroll-tabla::-webkit-scrollbar-track {
  border-radius: 9999px;
  background: #f8fafc;
}

.scroll-tabla::-webkit-scrollbar-thumb {
  border: 2px solid #f8fafc;
  border-radius: 9999px;
  background: #cbd5e1;
}

.dark .scroll-tabla {
  scrollbar-color: #475569 #1e293b;
}

.dark .scroll-tabla::-webkit-scrollbar-track {
  background: #1e293b;
}

.dark .scroll-tabla::-webkit-scrollbar-thumb {
  border-color: #1e293b;
  background: #475569;
}

@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .scroll-progreso {
      animation: progreso-scroll linear both;
      animation-timeline: scroll(nearest block);
    }
  }
}

@layer base {
  html {
    scroll-behavior: smooth;
  }
  html.dark {
    color-scheme: dark;
  }
  body {
    @apply bg-slate-50 font-sans text-slate-800 antialiased dark:bg-slate-950 dark:text-slate-200;
  }
}


================================================

ARCHIVO: src\main.jsx
================================================

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


================================================

ARCHIVO: src\pages\admin\AdminEntrega.jsx
================================================

import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import DialogoEntrega from '../../components/admin/DialogoEntrega.jsx'
import DialogoDevolucion from '../../components/admin/DialogoDevolucion.jsx'
import Alerta from '../../components/Alerta.jsx'
import FiltrosTablaAdmin from '../../components/admin/FiltrosTablaAdmin.jsx'
import Icon from '../../components/Icon.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import {
  cabeceraTablaAdmin,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
} from '../../components/dashboard/comunes.jsx'
import { ESTADOS_PRESTAMO, filtrarPrestamosAdmin } from '../../utils/prestamos.js'

const nombreUsuario = (usuario) => {
  if (!usuario) return 'Sin usuario'
  return [usuario.nombres, usuario.apellidos].filter(Boolean).join(' ')
}

const nombreRecurso = (recurso) => recurso?.nombre ?? 'Recurso eliminado'
const controlAccion = 'rounded-lg border border-polirent-cyan/35 bg-transparent text-polirent-deep transition-colors hover:border-polirent-cyan hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:border-polirent-cyan/25 dark:text-polirent-cyan dark:hover:border-polirent-cyan dark:hover:bg-polirent-cyan/10 dark:hover:text-white'
const enlaceDetalle = `inline-grid h-9 w-9 shrink-0 place-items-center ${controlAccion}`
const botonRegistro = `inline-flex h-9 items-center justify-center whitespace-nowrap px-3 text-xs font-semibold ${controlAccion}`
const fechaMovimiento = (prestamo, esEntrega) => {
  const fecha = esEntrega
    ? prestamo.createdAt
    : prestamo.estado === 'devuelto'
      ? (prestamo.fechaDevolucionReal ?? prestamo.fechaDevolucion)
      : (prestamo.fechaEntregaReal ?? prestamo.fechaEntrega)
  return fecha ? new Date(fecha).toLocaleDateString('es-EC') : 'Sin fecha'
}

export default function AdminEntrega() {
  const { cargando, error, prestamos, recargar } = useDashboardAdmin()
  const [seccion, setSeccion] = useState('entregas')
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('')
  const [aEntregar, setAEntregar] = useState(null)
  const [aDevolver, setADevolver] = useState(null)
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: '' })
  const cerrarEntrega = useCallback(() => setAEntregar(null), [])
  const cerrarDevolucion = useCallback(() => setADevolver(null), [])
  const mostrarResultado = useCallback((resultado) => setAviso(resultado), [])
  const esEntrega = seccion === 'entregas'
  const estadosFlujo = ESTADOS_PRESTAMO.filter((opcion) =>
    esEntrega ? opcion.valor === 'aprobado' : ['entregado', 'devuelto'].includes(opcion.valor),
  )
  const filas = filtrarPrestamosAdmin(prestamos, {
    busqueda,
    estado,
    estadosIncluidos: esEntrega ? ['aprobado'] : ['entregado', 'devuelto'],
  })
  const etiquetaTabla = esEntrega ? 'Tabla de entregas por registrar' : 'Tabla de devoluciones pendientes y registradas'

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <div className="space-y-4">
        <div>
          <h1 className={tituloPaginaAdmin}>Entrega y devolución</h1>
          <p className={subtituloPaginaAdmin}>Este módulo te permite registrar la entrega de recursos aprobados y su devolución.</p>
        </div>
        <div role="tablist" aria-label="Tipo de movimiento" className="flex flex-wrap gap-2 border-b border-polirent-cyan/20 dark:border-polirent-cyan/15">
          {[
            { valor: 'entregas', etiqueta: 'Entregas', total: prestamos.filter((prestamo) => prestamo.estado === 'aprobado').length },
            { valor: 'devoluciones', etiqueta: 'Devoluciones', total: prestamos.filter((prestamo) => ['entregado', 'devuelto'].includes(prestamo.estado)).length },
          ].map((opcion) => (
            <button
              key={opcion.valor}
              id={`pestana-${opcion.valor}`}
              type="button"
              role="tab"
              aria-selected={seccion === opcion.valor}
              aria-controls="panel-movimientos"
              onClick={() => {
                setSeccion(opcion.valor)
                setEstado('')
              }}
              className={`-mb-px inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                seccion === opcion.valor
                  ? 'border-polirent-cyan text-polirent-deep dark:text-polirent-cyan'
                  : 'border-transparent text-slate-600 hover:text-polirent-deep dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {opcion.etiqueta}
              <span className="rounded-full bg-polirent-cyan/10 px-2 py-0.5 text-xs font-bold tabular-nums text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-lime">{opcion.total}</span>
            </button>
          ))}
        </div>
        <FiltrosTablaAdmin
          busqueda={busqueda}
          onBusqueda={setBusqueda}
          estado={estado}
          onEstado={setEstado}
          estados={estadosFlujo}
          etiquetaBusqueda="Buscar estudiante o recurso..."
        />
      </div>

      <section className={`${tarjetaAdmin} overflow-hidden`}>
        <div
          className="scroll-tabla max-h-[70vh] overflow-y-auto overflow-x-hidden"
          role="region"
          aria-label={etiquetaTabla}
          tabIndex={0}
        >
          <div className="scroll-progreso sticky top-0 z-20 -mb-[3px] h-[3px] bg-polirent-cyan" aria-hidden="true" />
          <div role="tabpanel" id="panel-movimientos" aria-labelledby={`pestana-${seccion}`}>
            <table className="w-full table-fixed text-left text-sm">
              <thead className={`sticky top-[3px] z-10 ${cabeceraTablaAdmin}`}>
                <tr>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">ID</th>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Estudiante</th>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Recurso</th>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">{esEntrega ? 'Fecha de solicitud' : 'Fecha del movimiento'}</th>
                  <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Devolución prevista</th>
                  <th scope="col" className="px-2 py-3 text-center font-semibold sm:px-4">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cargando && (
                  <tr>
                    <td colSpan="6" className="px-4 py-6 text-center text-slate-500 dark:text-slate-400">
                      Cargando {esEntrega ? 'entregas' : 'devoluciones'}…
                    </td>
                  </tr>
                )}
                {!cargando && error && (
                  <tr>
                    <td colSpan="6" className="px-4 py-6 text-center text-red-600 dark:text-red-400">{error}</td>
                  </tr>
                )}
                {!cargando && !error && filas.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-4 py-6 text-center text-slate-500 dark:text-slate-400">
                      {busqueda || estado
                        ? `No hay ${esEntrega ? 'entregas' : 'devoluciones'} que coincidan con los filtros.`
                        : esEntrega ? 'No hay entregas pendientes de registrar.' : 'No hay devoluciones registradas ni préstamos pendientes de devolución.'}
                    </td>
                  </tr>
                )}
                {!cargando && !error && filas.map((prestamo, indice) => (
                  <tr key={prestamo._id} className="border-t border-polirent-cyan/10 dark:border-polirent-cyan/10">
                    <td className="px-2 py-3 font-mono text-xs text-slate-500 sm:px-4 dark:text-slate-400">{indice + 1}</td>
                    <td className="break-words px-2 py-3 font-medium text-slate-700 sm:px-4 dark:text-slate-200">{nombreUsuario(prestamo.usuario)}</td>
                    <td className="break-words px-2 py-3 font-semibold text-polirent-deep sm:px-4 dark:text-white">{nombreRecurso(prestamo.recurso)}</td>
                    <td className="break-words px-2 py-3 text-slate-600 sm:px-4 dark:text-slate-300">
                      {fechaMovimiento(prestamo, esEntrega)}
                    </td>
                    <td className="break-words px-2 py-3 text-slate-600 sm:px-4 dark:text-slate-300">
                      {prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion
                        ? new Date(prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion).toLocaleDateString('es-EC')
                        : 'Sin fecha'}
                    </td>
                    <td className="px-2 py-3 text-center sm:px-4">
                      {esEntrega ? (
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/admin/entrega/${prestamo._id}`}
                            state={{ prestamo, tipoMovimiento: 'entrega' }}
                            aria-label={`Ver detalle de entrega de ${nombreRecurso(prestamo.recurso)}`}
                            className={enlaceDetalle}
                          >
                            <Icon size={17}>{iconos.ojo}</Icon>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setAEntregar(prestamo)}
                            aria-label={`Registrar entrega de ${nombreRecurso(prestamo.recurso)}`}
                            className={botonRegistro}
                          >
                            Registrar
                          </button>
                        </div>
                      ) : prestamo.estado === 'entregado' ? (
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/admin/entrega/${prestamo._id}`}
                            state={{ prestamo, tipoMovimiento: 'devolucion' }}
                            aria-label={`Ver detalle de devolución de ${nombreRecurso(prestamo.recurso)}`}
                            className={enlaceDetalle}
                          >
                            <Icon size={17}>{iconos.ojo}</Icon>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setADevolver(prestamo)}
                            aria-label={`Registrar devolución de ${nombreRecurso(prestamo.recurso)}`}
                            className={botonRegistro}
                          >
                            Registrar
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/admin/entrega/${prestamo._id}`}
                            state={{ prestamo, tipoMovimiento: 'devolucion' }}
                            aria-label={`Ver detalle de devolución de ${nombreRecurso(prestamo.recurso)}`}
                            className={enlaceDetalle}
                          >
                            <Icon size={17}>{iconos.ojo}</Icon>
                          </Link>
                          <span className="inline-flex rounded-full bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                            Registrada
                          </span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Alerta tipo={aviso.tipo}>{aviso.texto}</Alerta>
      <DialogoEntrega
        prestamo={aEntregar}
        onCerrar={cerrarEntrega}
        onResultado={mostrarResultado}
        onRecargar={recargar}
      />
      <DialogoDevolucion
        prestamo={aDevolver}
        onCerrar={cerrarDevolucion}
        onResultado={mostrarResultado}
        onRecargar={recargar}
      />
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\AdminEntrega.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AdminEntrega from './AdminEntrega.jsx'
import * as prestamoService from '../../services/prestamoService.js'
import * as recursoService from '../../services/recursoService.js'

vi.mock('../../services/prestamoService.js', () => ({
  listarPrestamos: vi.fn(),
  registrarEntrega: vi.fn(),
  registrarDevolucion: vi.fn(),
}))
vi.mock('../../services/recursoService.js', () => ({ listarRecursos: vi.fn() }))

const prestamos = [
  {
    _id: 'p-tecnico',
    estado: 'entregado',
    usuario: { nombres: 'Ana', apellidos: 'Pérez' },
    recurso: { nombre: 'Multímetro', categoria: 'tecnico' },
    fechaEntrega: '2026-10-12T10:00:00.000Z',
    fechaDevolucion: '2026-10-20T10:00:00.000Z',
  },
  {
    _id: 'p-academico',
    estado: 'aprobado',
    usuario: { nombres: 'Luis', apellidos: 'Vega' },
    recurso: { nombre: 'Libro de cálculo', categoria: 'academico' },
    createdAt: '2026-10-11T09:00:00.000Z',
    fechaDevolucion: '2026-10-25T10:00:00.000Z',
  },
  {
    _id: 'p-devuelto',
    estado: 'devuelto',
    usuario: { nombres: 'Carlos', apellidos: 'Mora' },
    recurso: { nombre: 'Proyector', categoria: 'tecnico' },
    fechaEntrega: '2026-10-01T10:00:00.000Z',
    fechaDevolucion: '2026-10-10T10:00:00.000Z',
    fechaDevolucionReal: '2026-10-09T14:00:00.000Z',
  },
  {
    _id: 'p-pendiente',
    estado: 'pendiente',
    recurso: { nombre: 'Laptop', categoria: 'tecnico' },
  },
]

beforeEach(() => {
  vi.clearAllMocks()
  prestamoService.listarPrestamos.mockResolvedValue({ prestamos })
  prestamoService.registrarEntrega.mockResolvedValue({ msg: 'Entrega registrada correctamente' })
  prestamoService.registrarDevolucion.mockResolvedValue({ msg: 'Devolución registrada correctamente', totalPenalizado: 0, advertencias: [] })
  recursoService.listarRecursos.mockResolvedValue({ recursos: [] })
})

const renderAdminEntrega = () => render(
  <MemoryRouter>
    <AdminEntrega />
  </MemoryRouter>,
)

describe('Entrega y devolución', () => {
  test('separa en pestañas las entregas pendientes y las devoluciones pendientes', async () => {
    renderAdminEntrega()

    const region = await screen.findByRole('region', { name: 'Tabla de entregas por registrar' })
    expect(region).toHaveAttribute('tabindex', '0')
    expect(region).toHaveClass('max-h-[70vh]', 'overflow-y-auto', 'overflow-x-hidden', 'scroll-tabla')

    const elementoTabla = await screen.findByRole('table')
    expect(elementoTabla).toHaveClass('table-fixed')
    const tabla = within(elementoTabla)
    expect(tabla.getByRole('columnheader', { name: 'ID' })).toBeInTheDocument()
    expect(tabla.getByRole('columnheader', { name: 'Fecha de solicitud' })).toBeInTheDocument()
    expect(tabla.queryByRole('columnheader', { name: 'Estado' })).not.toBeInTheDocument()
    expect(tabla.getByText('1')).toBeInTheDocument()
    expect(await tabla.findByText('Libro de cálculo')).toBeInTheDocument()
    expect(tabla.getByText(new Date(prestamos[1].createdAt).toLocaleDateString('es-EC'))).toBeInTheDocument()
    expect(tabla.queryByText('Multímetro')).not.toBeInTheDocument()
    const botonEntrega = tabla.getByRole('button', { name: 'Registrar entrega de Libro de cálculo' })
    const ojoEntrega = tabla.getByRole('link', { name: 'Ver detalle de entrega de Libro de cálculo' })
    expect(botonEntrega).toHaveTextContent(/^Registrar$/)
    expect(botonEntrega).toHaveClass('h-9', 'border', 'bg-transparent')
    expect(ojoEntrega).toHaveClass('h-9', 'border', 'bg-transparent')

    await userEvent.click(screen.getByRole('tab', { name: /Devoluciones/ }))
    const devoluciones = within(await screen.findByRole('region', { name: 'Tabla de devoluciones pendientes y registradas' }))
    expect(devoluciones.getByText('Multímetro')).toBeInTheDocument()
    expect(devoluciones.getByText(new Date(prestamos[0].fechaEntrega).toLocaleDateString('es-EC'))).toBeInTheDocument()
    const botonDevolucion = devoluciones.getByRole('button', { name: 'Registrar devolución de Multímetro' })
    const ojoDevolucion = devoluciones.getByRole('link', { name: 'Ver detalle de devolución de Multímetro' })
    expect(botonDevolucion).toHaveTextContent(/^Registrar$/)
    expect(botonDevolucion).toHaveClass('h-9', 'border', 'bg-transparent')
    expect(ojoDevolucion).toHaveClass('h-9', 'border', 'bg-transparent')
    expect(devoluciones.getByText('Proyector')).toBeInTheDocument()
    expect(devoluciones.getByText(new Date(prestamos[2].fechaDevolucionReal).toLocaleDateString('es-EC'))).toBeInTheDocument()
    expect(devoluciones.getByText('Registrada')).toBeInTheDocument()
    expect(devoluciones.queryByText('Devolución registrada')).not.toBeInTheDocument()
    expect(devoluciones.queryByRole('button', { name: 'Registrar devolución de Proyector' })).not.toBeInTheDocument()
    expect(devoluciones.queryByText('Libro de cálculo')).not.toBeInTheDocument()
  })

  test('busca recursos sin distinguir tildes y filtra las filas por estado', async () => {
    const user = userEvent.setup()
    renderAdminEntrega()

    await user.click(screen.getByRole('tab', { name: /Devoluciones/ }))
    const tabla = within(await screen.findByRole('table'))
    expect(await tabla.findByText('Multímetro')).toBeInTheDocument()

    await user.type(screen.getByRole('searchbox', { name: 'Buscar estudiante o recurso...' }), 'multimetro')

    expect(tabla.getByText('Multímetro')).toBeInTheDocument()
    expect(tabla.queryByText('Laptop')).not.toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox', { name: 'Buscar estudiante o recurso...' }))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'entregado')

    expect(tabla.getByText('Multímetro')).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'En revisión' })).not.toBeInTheDocument()
  })

  test('registra una entrega aprobada con todos los datos obligatorios', async () => {
    const user = userEvent.setup()
    renderAdminEntrega()
    await screen.findByRole('table')

    await user.click(await screen.findByRole('button', { name: 'Registrar entrega de Libro de cálculo' }))
    const dialogo = screen.getByRole('dialog', { name: 'Registrar entrega' })
    expect(dialogo.parentElement).toHaveClass('fixed', 'inset-0', 'lg:left-64')
    await user.selectOptions(screen.getByLabelText(/Condición del recurso al entregarlo/), 'incompleto')
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.type(screen.getByLabelText(/Responsable/), 'María López')
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.click(screen.getByRole('button', { name: 'Anterior' }))
    expect(screen.getByLabelText(/Responsable/)).toHaveValue('María López')
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.type(screen.getByLabelText(/Observaciones/), 'Se entrega con su estuche')
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    const evidencia = new File(['foto'], 'evidencia.png', { type: 'image/png' })
    await user.upload(screen.getByLabelText(/Foto de evidencia/), evidencia)
    await user.click(screen.getByRole('button', { name: 'Registrar entrega' }))

    expect(prestamoService.registrarEntrega).toHaveBeenCalledWith('p-academico', {
      responsable: 'María López',
      observaciones: 'Se entrega con su estuche',
      condicion: 'incompleto',
      evidencia,
    })
    expect(await screen.findByRole('status')).toHaveTextContent('Entrega registrada correctamente')
  })

  test('exige evidencia para recursos dañados e informa el resultado de la devolución', async () => {
    const user = userEvent.setup()
    prestamoService.registrarDevolucion.mockResolvedValue({
      msg: 'Devolución registrada correctamente',
      recurso: { estado: 'mantenimiento' },
      totalPenalizado: 5,
      penalizaciones: [
        { tipo: 'atraso', monto: 3, descripcion: 'Atraso por 1 día' },
        { tipo: 'danio', monto: 2, descripcion: 'Daño parcial' },
      ],
      advertencias: ['Se requiere revisar el recurso antes de volver a prestarlo'],
    })
    renderAdminEntrega()
    await screen.findByRole('table')
    await user.click(screen.getByRole('tab', { name: /Devoluciones/ }))
    await user.click(await screen.findByRole('button', { name: 'Registrar devolución de Multímetro' }))
    await user.selectOptions(screen.getByLabelText(/Condición del recurso/), 'danado')
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.type(screen.getByLabelText(/Responsable/), 'María López')
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.type(screen.getByLabelText(/Observaciones/), 'Carcasa agrietada')
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.click(screen.getByRole('button', { name: 'Registrar devolución' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Adjunta una foto de evidencia de la devolución.')
    expect(prestamoService.registrarDevolucion).not.toHaveBeenCalled()

    const evidencia = new File(['foto'], 'danio.jpg', { type: 'image/jpeg' })
    await user.upload(screen.getByLabelText(/Foto de evidencia/), evidencia)
    await user.click(screen.getByRole('button', { name: 'Registrar devolución' }))

    expect(prestamoService.registrarDevolucion).toHaveBeenCalledWith('p-tecnico', {
      responsable: 'María López',
      observaciones: 'Carcasa agrietada',
      condicion: 'danado',
      evidencia,
    })
    const resultado = await screen.findByRole('status')
    expect(resultado).toHaveTextContent('Devolución registrada correctamente')
    expect(resultado).toHaveTextContent('Estado del recurso: Mantenimiento.')
    expect(resultado).toHaveTextContent('$5,00')
    expect(resultado).toHaveTextContent('Atraso por 1 día: $3,00')
    expect(resultado).toHaveTextContent('Daño parcial: $2,00')
    expect(resultado).toHaveTextContent('Se requiere revisar el recurso antes de volver a prestarlo')
  })

  test('exige los datos completos al devolver en buen estado', async () => {
    const user = userEvent.setup()
    renderAdminEntrega()
    await screen.findByRole('table')
    await user.click(screen.getByRole('tab', { name: /Devoluciones/ }))
    await user.click(await screen.findByRole('button', { name: 'Registrar devolución de Multímetro' }))
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('El responsable es obligatorio.')
    expect(prestamoService.registrarDevolucion).not.toHaveBeenCalled()

    await user.type(screen.getByLabelText(/Responsable/), 'María López')
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Las observaciones son obligatorias.')
    await user.type(screen.getByLabelText(/Observaciones/), 'Recurso recibido completo')
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.click(screen.getByRole('button', { name: 'Registrar devolución' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Adjunta una foto de evidencia de la devolución.')
    expect(prestamoService.registrarDevolucion).not.toHaveBeenCalled()

    const evidencia = new File(['foto'], 'devolucion.png', { type: 'image/png' })
    await user.upload(screen.getByLabelText(/Foto de evidencia/), evidencia)
    await user.click(screen.getByRole('button', { name: 'Registrar devolución' }))
    expect(prestamoService.registrarDevolucion).toHaveBeenCalledWith('p-tecnico', {
      responsable: 'María López',
      observaciones: 'Recurso recibido completo',
      condicion: 'bueno',
      evidencia,
    })
    expect(await screen.findByRole('status')).toHaveTextContent('Devolución registrada correctamente')
  })

  test('permite abrir el detalle administrativo de un movimiento', async () => {
    renderAdminEntrega()
    await screen.findByRole('table')

    expect(screen.getByRole('link', { name: 'Ver detalle de entrega de Libro de cálculo' }))
      .toHaveAttribute('href', '/admin/entrega/p-academico')

    await userEvent.click(screen.getByRole('tab', { name: /Devoluciones/ }))
    expect(await screen.findByRole('link', { name: 'Ver detalle de devolución de Multímetro' }))
      .toHaveAttribute('href', '/admin/entrega/p-tecnico')
  })
})


================================================

ARCHIVO: src\pages\admin\AdminEntregaDetalle.jsx
================================================

import { useLocation, useParams, Link } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import Icon from '../../components/Icon.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import {
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
  tituloSeccionAdmin,
} from '../../components/dashboard/comunes.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'

const ETIQUETAS_CONDICION = {
  bueno: 'Bueno',
  danado: 'Dañado',
  incompleto: 'Incompleto',
  perdido: 'Perdido',
}

const nombreUsuario = (usuario) =>
  [usuario?.nombres, usuario?.apellidos].filter(Boolean).join(' ') || 'Estudiante no disponible'

const formatearFechaHora = (fecha) => {
  if (!fecha) return 'No registrada'
  const valor = new Date(fecha)
  return Number.isNaN(valor.getTime())
    ? 'No registrada'
    : new Intl.DateTimeFormat('es-EC', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'America/Guayaquil',
    }).format(valor)
}

function DatoDetalle({ etiqueta, valor }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{etiqueta}</dt>
      <dd className="mt-1 break-words text-sm font-semibold text-polirent-deep dark:text-slate-100">{valor ?? '—'}</dd>
    </div>
  )
}

export default function AdminEntregaDetalle() {
  const { id } = useParams()
  const location = useLocation()
  const { cargando, error, prestamos } = useDashboardAdmin()
  const prestamoEstado = location.state?.prestamo
  const prestamo = prestamoEstado?._id === id ? prestamoEstado : prestamos.find((item) => item._id === id)
  const tipoMovimiento = location.state?.tipoMovimiento
    ?? (prestamo?.estado === 'devuelto' ? 'devolucion' : 'entrega')

  if (cargando) {
    return <div className="motion-safe:animate-aparecer"><div className={`${tarjetaAdmin} h-40 animate-pulse`} /></div>
  }

  if (!prestamo) {
    return (
      <div className="space-y-4">
        <Alerta>{error || 'No encontramos el movimiento solicitado.'}</Alerta>
        <Link to="/admin/entrega" className="inline-flex items-center gap-2 text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
          Volver a entrega y devolución
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4 motion-safe:animate-aparecer">
      <nav aria-label="Ruta de navegación" className="flex items-center gap-2 text-sm">
        <Link to="/admin/entrega" className="font-semibold text-slate-600 hover:text-polirent-deep hover:underline dark:text-slate-400 dark:hover:text-polirent-cyan">
          Entrega y devolución
        </Link>
        <Icon size={14} className="text-slate-400">{iconos.derecha}</Icon>
        <span className="font-semibold text-polirent-deep dark:text-white" aria-current="page">Detalle</span>
      </nav>
      <div>
      <h1 className={tituloPaginaAdmin}>
        Detalle de {tipoMovimiento === 'entrega' ? 'entrega' : 'devolución'}
      </h1>
      <p className={subtituloPaginaAdmin}>Este módulo te permite consultar el préstamo, sus responsables y las evidencias del movimiento.</p>
      </div>
      <article className={`${tarjetaAdmin} overflow-hidden`}>
        <header className="flex flex-col gap-4 border-b border-polirent-cyan/20 p-5 sm:flex-row sm:items-center sm:p-6 dark:border-polirent-cyan/15">
          <ImagenRecurso recurso={prestamo.recurso} tamanoIcono={34} className="h-28 w-36 shrink-0 rounded-xl" />
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-polirent-cyan dark:text-polirent-cyan">
              {prestamo.recurso?.nombre ?? 'Recurso eliminado'}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {nombreUsuario(prestamo.usuario)}
            </p>
            <span className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
              tipoMovimiento === 'devolucion'
                ? prestamo.estado === 'devuelto'
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                : 'bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300'
            }`}>
              {tipoMovimiento === 'devolucion'
                ? prestamo.estado === 'devuelto' ? 'Devuelto' : 'Pendiente de devolución'
                : prestamo.estado === 'entregado' || prestamo.estado === 'devuelto' ? 'Entregado' : 'Entrega aprobada'}
            </span>
          </div>
        </header>

        <section aria-labelledby="titulo-detalle-movimiento" className="p-5 sm:p-6">
          <h3 id="titulo-detalle-movimiento" className={tituloSeccionAdmin}>
            Información del movimiento
          </h3>
          <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            <DatoDetalle etiqueta="ID del préstamo" valor={prestamo._id} />
            <DatoDetalle etiqueta="Estudiante" valor={nombreUsuario(prestamo.usuario)} />
            <DatoDetalle etiqueta="Correo" valor={prestamo.usuario?.correo ?? 'No disponible'} />
            <DatoDetalle etiqueta="Cédula" valor={prestamo.usuario?.cedula ?? 'No disponible'} />
            <DatoDetalle etiqueta="Recurso" valor={prestamo.recurso?.nombre ?? 'Recurso eliminado'} />
            <DatoDetalle etiqueta="Categoría" valor={prestamo.recurso?.categoria ?? 'No disponible'} />

            {tipoMovimiento === 'entrega' ? (
              <>
                <DatoDetalle etiqueta="Estado de entrega" valor={
                  prestamo.estado === 'entregado' || prestamo.estado === 'devuelto' ? 'Entregado' : 'Entrega aprobada'
                } />
                <DatoDetalle etiqueta="Fecha de entrega" valor={formatearFechaHora(prestamo.fechaEntregaReal ?? prestamo.fechaEntrega)} />
                <DatoDetalle
                  etiqueta="Entregado por"
                  valor={prestamo.entrega?.entregadoPor ?? prestamo.entrega?.responsableNombre ?? 'No registrado'}
                />
                <DatoDetalle
                  etiqueta="Condición al entregar"
                  valor={ETIQUETAS_CONDICION[prestamo.entrega?.condicion] ?? 'No registrada'}
                />
                <DatoDetalle etiqueta="Observaciones" valor={prestamo.entrega?.observaciones || 'Sin observaciones'} />
                <DatoDetalle etiqueta="Devolución prevista" valor={formatearFechaHora(prestamo.fechaDevolucionProgramada)} />
              </>
            ) : (
              <>
                <DatoDetalle etiqueta="Estado de devolución" valor={prestamo.estado === 'devuelto' ? 'Devuelto' : 'Pendiente de devolución'} />
                <DatoDetalle etiqueta="Fecha de devolución" valor={formatearFechaHora(prestamo.fechaDevolucionReal)} />
                <DatoDetalle
                  etiqueta="Recibido por"
                  valor={prestamo.devolucion?.recibidoPor ?? prestamo.devolucion?.responsableNombre ?? 'No registrado'}
                />
                <DatoDetalle
                  etiqueta="Condición al devolver"
                  valor={ETIQUETAS_CONDICION[prestamo.devolucion?.condicion] ?? 'No registrada'}
                />
                <DatoDetalle etiqueta="Observaciones" valor={prestamo.devolucion?.observaciones || 'Sin observaciones'} />
                <DatoDetalle etiqueta="Devolución prevista" valor={formatearFechaHora(prestamo.fechaDevolucionProgramada)} />
              </>
            )}
          </dl>

          {tipoMovimiento === 'entrega' && prestamo.entrega?.evidencia?.url && (
            <div className="mt-6 border-t border-polirent-cyan/15 pt-5 dark:border-polirent-cyan/15">
              <h4 className="text-sm font-semibold text-polirent-cyan dark:text-polirent-cyan">Foto de evidencia de entrega</h4>
              <a href={prestamo.entrega.evidencia.url} target="_blank" rel="noreferrer" className="mt-3 block w-fit">
                <img
                  src={prestamo.entrega.evidencia.url}
                  alt="Foto de evidencia de la entrega"
                  className="max-h-72 max-w-full rounded-xl border border-slate-200 object-contain dark:border-slate-700"
                />
              </a>
            </div>
          )}

          {tipoMovimiento === 'devolucion' && prestamo.devolucion?.evidencia?.url && (
            <div className="mt-6 border-t border-polirent-cyan/15 pt-5 dark:border-polirent-cyan/15">
              <h4 className="text-sm font-semibold text-polirent-cyan dark:text-polirent-cyan">Foto de evidencia de devolución</h4>
              <a href={prestamo.devolucion.evidencia.url} target="_blank" rel="noreferrer" className="mt-3 block w-fit">
                <img
                  src={prestamo.devolucion.evidencia.url}
                  alt="Foto de evidencia de la devolución"
                  className="max-h-72 max-w-full rounded-xl border border-slate-200 object-contain dark:border-slate-700"
                />
              </a>
            </div>
          )}
        </section>
      </article>
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\AdminEntregaDetalle.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminEntregaDetalle from './AdminEntregaDetalle.jsx'

vi.mock('../../hooks/useDashboardAdmin.js', () => ({
  default: vi.fn(),
}))

import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'

const prestamo = {
  _id: 'p-devuelto',
  estado: 'devuelto',
  usuario: {
    nombres: 'Ana',
    apellidos: 'Pérez',
    correo: 'ana@epn.edu.ec',
    cedula: '1234567890',
  },
  recurso: {
    _id: 'r-multimetro',
    nombre: 'Multímetro',
    categoria: 'tecnico',
  },
  fechaEntregaReal: '2026-10-12T10:00:00.000Z',
  fechaDevolucionReal: '2026-10-20T14:30:00.000Z',
  fechaDevolucionProgramada: '2026-10-20T18:00:00.000Z',
  entrega: {
    entregadoPor: 'María López',
    condicion: 'bueno',
    observaciones: 'Entregado completo',
    evidencia: { url: 'https://example.com/entrega.jpg' },
  },
  devolucion: {
    recibidoPor: 'Carlos Mora',
    condicion: 'danado',
    observaciones: 'Pantalla rayada',
    evidencia: { url: 'https://example.com/devolucion.jpg' },
  },
}

beforeEach(() => {
  vi.clearAllMocks()
  useDashboardAdmin.mockReturnValue({
    cargando: false,
    error: '',
    prestamos: [prestamo],
  })
})

const renderDetalle = (tipoMovimiento = 'devolucion') => render(
  <MemoryRouter
    initialEntries={[{
      pathname: '/admin/entrega/p-devuelto',
      state: { prestamo, tipoMovimiento },
    }]}
  >
    <Routes>
      <Route path="/admin/entrega/:id" element={<AdminEntregaDetalle />} />
    </Routes>
  </MemoryRouter>,
)

describe('Detalle administrativo de entrega y devolución', () => {
  test('muestra el detalle completo y la foto de una devolución devuelta', async () => {
    renderDetalle()

    expect(await screen.findByRole('heading', { name: 'Detalle de devolución' })).toBeInTheDocument()
    expect(screen.getAllByText('Devuelto').length).toBeGreaterThan(0)
    expect(screen.getByText('Carlos Mora')).toBeInTheDocument()
    expect(screen.getByText('Dañado')).toBeInTheDocument()
    expect(screen.getByText('Pantalla rayada')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Foto de evidencia de la devolución' }))
      .toHaveAttribute('src', 'https://example.com/devolucion.jpg')
  })

  test('muestra el detalle completo y la foto de una entrega registrada', async () => {
    renderDetalle('entrega')

    expect(await screen.findByRole('heading', { name: 'Detalle de entrega' })).toBeInTheDocument()
    expect(screen.getAllByText('Entregado').length).toBeGreaterThan(0)
    expect(screen.getByText('María López')).toBeInTheDocument()
    expect(screen.getByText('Entregado completo')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Foto de evidencia de la entrega' }))
      .toHaveAttribute('src', 'https://example.com/entrega.jpg')
  })
})


================================================

ARCHIVO: src\pages\admin\AdminHistorial.jsx
================================================

import { useState } from 'react'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import FiltrosTablaAdmin from '../../components/admin/FiltrosTablaAdmin.jsx'
import {
  cabeceraTablaAdmin,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
} from '../../components/dashboard/comunes.jsx'
import { ESTADOS_PRESTAMO, filtrarPrestamosAdmin } from '../../utils/prestamos.js'

const ESTADOS_HISTORIAL = ESTADOS_PRESTAMO
  .filter((estado) => estado.valor !== 'entregado')
  .map((estado) =>
  estado.valor === 'pendiente' ? { ...estado, etiqueta: 'Pendiente' } : estado,
)

const nombreUsuario = (usuario) => {
  if (!usuario) return 'Sin usuario'
  return [usuario.nombres, usuario.apellidos].filter(Boolean).join(' ')
}

const nombreRecurso = (recurso) => recurso?.nombre ?? 'Recurso eliminado'

export default function AdminHistorial() {
  const { cargando, error, prestamos } = useDashboardAdmin()
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('')
  const filas = filtrarPrestamosAdmin(prestamos, { busqueda, estado })

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <div>
        <h1 className={tituloPaginaAdmin}>Historial de préstamos</h1>
        <p className={subtituloPaginaAdmin}>Este módulo te permite dar seguimiento al historial de solicitudes y movimientos del inventario.</p>
      </div>

      <FiltrosTablaAdmin
        busqueda={busqueda}
        onBusqueda={setBusqueda}
        estado={estado}
        onEstado={setEstado}
        estados={ESTADOS_HISTORIAL}
        etiquetaBusqueda="Buscar estudiante o recurso..."
      />

      <section className={`${tarjetaAdmin} overflow-hidden`}>
        <div
          className="scroll-tabla max-h-[70vh] overflow-y-auto overflow-x-hidden"
          role="region"
          aria-label="Tabla del historial de préstamos"
          tabIndex={0}
        >
          <table className="w-full table-fixed text-left text-sm">
            <thead className={`sticky top-0 z-10 ${cabeceraTablaAdmin}`}>
              <tr>
                <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">ID</th>
                <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Estudiante</th>
                <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Recurso</th>
                <th scope="col" className="break-words px-2 py-3 text-center font-semibold sm:px-4">Estado</th>
                <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Solicitado</th>
                <th scope="col" className="break-words px-2 py-3 font-semibold sm:px-4">Devolución</th>
              </tr>
            </thead>
            <tbody>
              {cargando && (
                <tr>
                  <td colSpan="6" className="px-4 py-6 text-center text-slate-500 dark:text-slate-400">Cargando historial…</td>
                </tr>
              )}
              {!cargando && error && (
                <tr>
                  <td colSpan="6" className="px-4 py-6 text-center text-red-600 dark:text-red-400">{error}</td>
                </tr>
              )}
              {!cargando && !error && filas.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-4 py-6 text-center text-slate-500 dark:text-slate-400">
                    {busqueda || estado ? 'No hay registros que coincidan con los filtros.' : 'Aún no hay registros en el historial.'}
                  </td>
                </tr>
              )}
              {!cargando && !error && filas.map((prestamo, indice) => (
                <tr key={prestamo._id} className="border-t border-polirent-cyan/10 dark:border-polirent-cyan/10">
                  <td className="px-2 py-3 font-mono text-xs text-slate-500 sm:px-4 dark:text-slate-400">{indice + 1}</td>
                  <td className="break-words px-2 py-3 font-medium text-slate-700 sm:px-4 dark:text-slate-200">{nombreUsuario(prestamo.usuario)}</td>
                  <td className="break-words px-2 py-3 font-semibold text-polirent-deep sm:px-4 dark:text-white">{nombreRecurso(prestamo.recurso)}</td>
                  <td className="break-words px-2 py-3 text-center sm:px-4">
                    <span className="rounded-full bg-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                      {prestamo.estado === 'pendiente' ? 'Pendiente' : prestamo.estado}
                    </span>
                  </td>
                  <td className="break-words px-2 py-3 text-slate-600 sm:px-4 dark:text-slate-300">{new Date(prestamo.createdAt).toLocaleDateString('es-EC')}</td>
                  <td className="break-words px-2 py-3 text-slate-600 sm:px-4 dark:text-slate-300">
                    {prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion
                      ? new Date(prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion).toLocaleDateString('es-EC')
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\AdminHistorial.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AdminHistorial from './AdminHistorial.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'

vi.mock('../../hooks/useDashboardAdmin.js', () => ({ default: vi.fn() }))

const prestamos = [
  {
    _id: 'p-devuelto',
    estado: 'devuelto',
    usuario: { nombres: 'María', apellidos: 'Pérez' },
    recurso: { nombre: 'Multímetro' },
    createdAt: '2026-10-12T10:00:00.000Z',
    fechaDevolucion: '2026-10-20T10:00:00.000Z',
  },
  {
    _id: 'p-pendiente',
    estado: 'pendiente',
    usuario: { nombres: 'Luis', apellidos: 'Vega' },
    recurso: { nombre: 'Laptop' },
    createdAt: '2026-10-15T10:00:00.000Z',
  },
]

beforeEach(() => {
  vi.clearAllMocks()
  useDashboardAdmin.mockReturnValue({ cargando: false, error: '', prestamos })
})

const renderAdminHistorial = () => render(
  <MemoryRouter>
    <AdminHistorial />
  </MemoryRouter>,
)

describe('Historial de préstamos del administrador', () => {
  test('muestra la búsqueda y el filtro de todos los estados', () => {
    renderAdminHistorial()

    expect(screen.getByRole('searchbox', { name: 'Buscar estudiante o recurso...' })).toBeInTheDocument()
    const tabla = within(screen.getByRole('table'))
    expect(tabla.getByRole('columnheader', { name: 'ID' })).toBeInTheDocument()
    expect(tabla.getByRole('columnheader', { name: 'Estado' })).toHaveClass('text-center')
    expect(tabla.getByText('1')).toBeInTheDocument()
    const estados = within(screen.getByRole('combobox', { name: 'Filtrar por estado' }))
    expect(estados.getByRole('option', { name: 'Todos los estados' })).toBeInTheDocument()
    expect(estados.getByRole('option', { name: 'Devuelto' })).toBeInTheDocument()
    expect(estados.getByRole('option', { name: 'Pendiente' })).toHaveValue('pendiente')
    expect(estados.queryByRole('option', { name: 'En préstamo' })).not.toBeInTheDocument()
    expect(estados.queryByRole('option', { name: 'En revisión' })).not.toBeInTheDocument()
    expect(estados.getByRole('option', { name: 'Devuelto' })).toBeInTheDocument()
    expect(tabla.getByText('Pendiente')).toBeInTheDocument()
  })

  test('filtra por estudiante o recurso sin distinguir tildes y por estado', async () => {
    const user = userEvent.setup()
    renderAdminHistorial()
    const tabla = within(screen.getByRole('table'))
    const buscar = screen.getByRole('searchbox', { name: 'Buscar estudiante o recurso...' })

    await user.type(buscar, 'maria')
    expect(tabla.getByText('Multímetro')).toBeInTheDocument()
    expect(tabla.queryByText('Laptop')).not.toBeInTheDocument()

    await user.clear(buscar)
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'pendiente')
    expect(tabla.getByText('Laptop')).toBeInTheDocument()
    expect(tabla.queryByText('Multímetro')).not.toBeInTheDocument()
  })

  test('no muestra acciones de detalle en el historial', () => {
    renderAdminHistorial()

    const tabla = within(screen.getByRole('table'))
    expect(tabla.queryByRole('columnheader', { name: 'Acciones' })).not.toBeInTheDocument()
    expect(tabla.queryByRole('link', { name: /Ver detalle/ })).not.toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\admin\AdminMetricas.jsx
================================================

import { useEffect, useState } from 'react'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import {
  botonAdmin,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
  tituloSeccionAdmin,
} from '../../components/dashboard/comunes.jsx'
import { buscarEstado, CATEGORIAS } from '../../utils/recursos.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import {
  consultarReportePenalizaciones,
  consultarReportePrestamos,
  consultarReporteRecursos,
} from '../../services/reporteService.js'
import { descargarArchivo } from '../../utils/reporte.js'
import SelectorSeccionesPenalizacion from '../../components/SelectorSeccionesPenalizacion.jsx'

const coloresCategoria = {
  tecnico: '#28afcb',
  academico: '#014e6a',
  recreativo: '#ff3d8e',
  sin_categoria: '#d8ff00',
}
const estadosAprobados = new Set(['aprobado', 'entregado', 'devuelto'])
const formatearNumero = (valor) => valor === '—' ? valor : new Intl.NumberFormat('es-EC').format(Number(valor ?? 0))
const formatearMoneda = (valor) => new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(valor ?? 0))
const formatearPorcentaje = (valor) => new Intl.NumberFormat('es-EC', { maximumFractionDigits: 1 }).format(Number(valor ?? 0))
const etiquetasRazon = {
  perdido: 'Pérdida',
  danos_frecuentes: 'Daños frecuentes',
  alta_demanda: 'Alta demanda',
  en_mantenimiento: 'En mantenimiento',
}
const etiquetasTipoPenalizacion = {
  atraso: 'Atraso',
  danio: 'Daño o incompleto',
  perdida: 'Pérdida',
}
const seccionesMetricas = [
  { id: 'resumen', etiqueta: 'Resumen' },
  { id: 'recaudacion', etiqueta: 'Recaudación por penalizaciones' },
  { id: 'analisis', etiqueta: 'Tendencias y reportes' },
]

const fechaISO = (fecha) => {
  const anio = fecha.getFullYear()
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${anio}-${mes}-${dia}`
}

const obtenerRangoFechas = (periodo, fechaActual) => {
  const hoy = new Date(fechaActual)
  const desde = new Date(hoy)
  desde.setDate(desde.getDate() - Number(periodo) + 1)
  return { desde: fechaISO(desde), hasta: fechaISO(hoy) }
}

const errorDeRango = (rango, hoy) => {
  if (!rango.desde || !rango.hasta) return 'Selecciona una fecha inicial y una fecha final.'
  if (rango.desde > rango.hasta) return 'La fecha inicial no puede ser posterior a la fecha final.'
  if (rango.hasta > hoy) return 'La fecha final no puede ser futura.'
  return ''
}

const fechaLegible = (fecha) => {
  if (!fecha) return ''
  const [anio, mes, dia] = fecha.split('-')
  return `${dia}/${mes}/${anio}`
}

function Tendencia({ prestamos, rango }) {
  const [anioInicio, mesInicio, diaInicio] = rango.desde.split('-').map(Number)
  const [anioFin, mesFin, diaFin] = rango.hasta.split('-').map(Number)
  const inicio = new Date(anioInicio, mesInicio - 1, diaInicio)
  inicio.setHours(0, 0, 0, 0)
  const dias = Math.max(
    1,
    Math.round((
      Date.UTC(anioFin, mesFin - 1, diaFin)
      - Date.UTC(anioInicio, mesInicio - 1, diaInicio)
    ) / 86_400_000) + 1,
  )
  const series = [
    { key: 'solicitadas', label: 'Solicitudes', color: '#28afcb', incluir: () => true },
    { key: 'aprobadas', label: 'Aprobadas', color: '#014e6a', incluir: (p) => estadosAprobados.has(p.estado) },
    { key: 'canceladas', label: 'Canceladas', color: '#ff3d8e', incluir: (p) => p.estado === 'cancelado' },
  ].map((serie) => ({
    ...serie,
    valores: Array.from({ length: dias }, (_, indice) => {
      const fecha = new Date(inicio)
      fecha.setDate(inicio.getDate() + indice)
      const clave = fechaISO(fecha)
      return prestamos.filter((prestamo) =>
        prestamo.solicitadoEl?.slice(0, 10) === clave && serie.incluir(prestamo),
      ).length
    }),
  }))
  if (!series[0].valores.some((valor) => valor > 0)) {
    return <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">No hay solicitudes en el período seleccionado.</p>
  }
  const maximo = Math.max(...series.flatMap((serie) => serie.valores), 1)
  const etiquetas = [0, 0.25, 0.5, 0.75, 1].map((fraccion) => {
    const fecha = new Date(inicio)
    fecha.setDate(inicio.getDate() + Math.round((dias - 1) * fraccion))
    return { dia: Math.round((dias - 1) * fraccion), texto: fecha.toLocaleDateString('es-EC', { day: 'numeric', month: 'short' }) }
  })

  return (
    <div className="rounded-2xl border border-polirent-cyan/20 bg-polirent-cyan/5 p-4 dark:border-polirent-cyan/15 dark:bg-slate-800/60">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className={tituloSeccionAdmin}>Tendencia de Préstamos</h2>
        <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-300">
          {series.map((serie) => (
            <span key={serie.key} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: serie.color }} />
              {serie.label}
            </span>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 600 220" preserveAspectRatio="none" className="h-52 w-full" role="img" aria-label="Solicitudes por día dentro del período seleccionado">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="0" x2="600" y1={30 + i * 42} y2={30 + i * 42} stroke="#cbd5e1" strokeDasharray="5 8" />
        ))}
        {series.map(({ key, valores, color }) => {
          const points = valores
            .map((valor, indice) => `${(indice / Math.max(dias - 1, 1)) * 600},${190 - (valor / maximo) * 150}`)
            .join(' ')
          return <polyline key={key} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" points={points} />
        })}
      </svg>
      <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
        {etiquetas.map((etiqueta) => <span key={etiqueta.dia}>{etiqueta.texto}</span>)}
      </div>
    </div>
  )
}

function DonutChart({ items }) {
  const total = items.reduce((acc, item) => acc + item.value, 0)
  const gradient = items.reduce(
    (resultado, item) => {
      const inicio = resultado.offset
      const fin = inicio + (total ? (item.value / total) * 100 : 0)
      return {
        offset: fin,
        stops: [...resultado.stops, `${item.color} ${inicio}% ${fin}%`],
      }
    },
    { offset: 0, stops: [] },
  ).stops.join(', ')

  if (!items.length) {
    return <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">No hay préstamos registrados en este período.</p>
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 sm:justify-start">
      <div className="relative h-40 w-40 shrink-0 rounded-full" style={{ background: `conic-gradient(${gradient})` }}>
        <div className="absolute inset-[16%] rounded-full bg-white dark:bg-slate-900" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-extrabold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearNumero(total)}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Préstamos</div>
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
              <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span>{item.label}</span>
            </div>
            <span className="font-bold tabular-nums text-polirent-deep dark:text-polirent-lime">{item.porcentaje}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AdminMetricas() {
  const { cargando, error, errorMetricas, metricas } = useDashboardAdmin()
  const [seccionActiva, setSeccionActiva] = useState('resumen')
  const [periodo, setPeriodo] = useState('30')
  const [fechaActual, setFechaActual] = useState(() => new Date())
  const [rangoPersonalizado, setRangoPersonalizado] = useState(null)
  const [tipoReporte, setTipoReporte] = useState('prestamos')
  const rango = periodo === 'personalizado' && rangoPersonalizado
    ? rangoPersonalizado
    : obtenerRangoFechas(periodo === 'personalizado' ? '30' : periodo, fechaActual)
  const identificadorRango = `${rango.desde}:${rango.hasta}`
  const errorRango = errorDeRango(rango, fechaISO(fechaActual))
  const [reportes, setReportes] = useState({
    rango: identificadorRango,
    cargando: true,
    error: '',
    errores: { prestamos: '', recursos: '', penalizaciones: '' },
    prestamos: [],
    recursos: [],
    penalizaciones: [],
    totalPenalizaciones: 0,
    totalMontoPenalizaciones: 0,
  })
  const [generando, setGenerando] = useState(false)
  const [errorGeneracion, setErrorGeneracion] = useState('')
  const cargandoReportes = !errorRango && (reportes.cargando || reportes.rango !== identificadorRango)

  useEffect(() => {
    const controlador = new AbortController()
    if (errorRango) return () => controlador.abort()

    const rangoConsulta = { desde: rango.desde, hasta: rango.hasta }
    Promise.allSettled([
      consultarReportePrestamos(rangoConsulta),
      consultarReporteRecursos(rangoConsulta),
      consultarReportePenalizaciones(rangoConsulta),
    ])
      .then(([resultadoPrestamos, resultadoRecursos, resultadoPenalizaciones]) => {
        if (controlador.signal.aborted) return
        const obtenerDatos = (resultado, campo, nombre) => {
          if (resultado.status === 'rejected') {
            return { datos: [], error: `${nombre}: ${obtenerMensajeError(resultado.reason)}` }
          }
          const datos = resultado.value?.[campo]
          if (!Array.isArray(datos)) {
            return { datos: [], error: `El reporte de ${nombre.toLowerCase()} no tiene un formato válido.` }
          }
          return { datos, error: '' }
        }
        const resultadoDatosPrestamos = obtenerDatos(resultadoPrestamos, 'prestamos', 'Préstamos')
        const resultadoDatosRecursos = obtenerDatos(resultadoRecursos, 'recursos', 'Recursos')
        const resultadoDatosPenalizaciones = obtenerDatos(resultadoPenalizaciones, 'penalizaciones', 'Penalizaciones')
        const errores = {
          prestamos: resultadoDatosPrestamos.error,
          recursos: resultadoDatosRecursos.error,
          penalizaciones: resultadoDatosPenalizaciones.error,
        }
        const erroresReporte = Object.values(errores).filter(Boolean)
        setReportes({
          rango: identificadorRango,
          cargando: false,
          error: erroresReporte.join(' '),
          errores,
          prestamos: resultadoDatosPrestamos.datos,
          recursos: resultadoDatosRecursos.datos,
          penalizaciones: resultadoDatosPenalizaciones.datos,
          totalPenalizaciones: resultadoPenalizaciones.status === 'fulfilled' ? resultadoPenalizaciones.value.total ?? 0 : 0,
          totalMontoPenalizaciones: resultadoPenalizaciones.status === 'fulfilled' ? resultadoPenalizaciones.value.totalMonto ?? 0 : 0,
        })
      })
      .catch((e) => {
        if (!controlador.signal.aborted) {
          setReportes((actual) => ({
            ...actual,
            rango: identificadorRango,
            cargando: false,
            error: obtenerMensajeError(e),
          }))
        }
      })

    return () => controlador.abort()
  }, [errorRango, identificadorRango, rango.desde, rango.hasta])

  const generarReporte = async () => {
    if (errorRango || reportes.errores[tipoReporte]) return
    setGenerando(true)
    setErrorGeneracion('')
    try {
      const { generarReportePDF } = await import('../../utils/reportePDF.js')
      const archivo = generarReportePDF(tipoReporte, reportes, rango)
      descargarArchivo(archivo, `reporte-polirent-${tipoReporte}-${rango.hasta}.pdf`, 'application/pdf')
    } catch (e) {
      setErrorGeneracion(obtenerMensajeError(e))
    } finally {
      setGenerando(false)
    }
  }

  const actualizarFecha = (campo) => (evento) => {
    const valor = evento.target.value
    setRangoPersonalizado((actual) => ({ ...(actual ?? rango), [campo]: valor }))
    setPeriodo('personalizado')
  }

  const prestamos = reportes.prestamos
  const aprobadas = prestamos.filter((prestamo) => estadosAprobados.has(prestamo.estado)).length
  const usuariosActivos = new Set(prestamos.map((prestamo) => prestamo.correo).filter(Boolean)).size
  const totalUsos = reportes.recursos.reduce((total, recurso) => total + recurso.vecesPrestado, 0)
  const usoPorCategoria = reportes.recursos.reduce((uso, recurso) => {
    if (recurso.vecesPrestado > 0) uso[recurso.categoria] = (uso[recurso.categoria] ?? 0) + recurso.vecesPrestado
    return uso
  }, {})
  const categoriaItems = Object.entries(usoPorCategoria).map(([valor, total]) => ({
    label: CATEGORIAS.find((categoria) => categoria.valor === valor)?.etiqueta ?? valor,
    value: total,
    porcentaje: totalUsos ? Math.round((total / totalUsos) * 100) : 0,
    color: coloresCategoria[valor] ?? '#28afcb',
  }))
  const resumen = [
    { label: 'Total de Recursos', valor: metricas ? metricas.recursos?.total ?? 0 : '—', color: '#28afcb' },
    { label: 'Solicitudes Totales', valor: reportes.errores.prestamos ? '—' : prestamos.length, color: '#014e6a' },
    { label: 'Solicitudes Aprobadas', valor: reportes.errores.prestamos ? '—' : aprobadas, color: '#d8ff00' },
    { label: 'Usuarios Activos', valor: reportes.errores.prestamos ? '—' : usuariosActivos, color: '#ff3d8e' },
  ]
  const recursosMasSolicitados = [...reportes.recursos]
    .sort((a, b) => b.vecesPrestado - a.vecesPrestado)
    .slice(0, 5)

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className={tituloPaginaAdmin}>Métricas y Reportes</h1>
          <p className={subtituloPaginaAdmin}>Este módulo te permite visualizar el rendimiento del sistema y generar reportes detallados.</p>
        </div>
        <div className="grid gap-3 rounded-2xl border border-polirent-cyan/25 bg-polirent-surface p-4 text-sm dark:border-polirent-cyan/20 dark:bg-slate-900 sm:grid-cols-[auto_1fr_1fr] sm:items-end">
          <label className="flex flex-col gap-1 font-semibold text-polirent-deep dark:text-polirent-cyan">
            Período
            <select
              aria-label="Período de métricas"
              value={periodo}
              onChange={(evento) => {
                const valor = evento.target.value
                setFechaActual(new Date())
                if (valor === 'personalizado') {
                  setRangoPersonalizado(rango)
                  setPeriodo(valor)
                } else {
                  setPeriodo(valor)
                  setRangoPersonalizado(null)
                }
              }}
              className="min-h-10 rounded-lg border border-polirent-cyan/35 bg-white px-3 font-semibold text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="7">Últimos 7 días</option>
              <option value="30">Últimos 30 días</option>
              <option value="90">Últimos 90 días</option>
              <option value="personalizado">Rango personalizado</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-semibold text-polirent-deep dark:text-polirent-cyan">
            Desde
            <input
              type="date"
              aria-label="Fecha desde"
              value={rango.desde}
              max={fechaISO(fechaActual)}
              onChange={actualizarFecha('desde')}
              className="min-h-10 rounded-lg border border-polirent-cyan/35 bg-white px-3 font-normal text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
          <label className="flex flex-col gap-1 font-semibold text-polirent-deep dark:text-polirent-cyan">
            Hasta
            <input
              type="date"
              aria-label="Fecha hasta"
              value={rango.hasta}
              max={fechaISO(fechaActual)}
              onChange={actualizarFecha('hasta')}
              className="min-h-10 rounded-lg border border-polirent-cyan/35 bg-white px-3 font-normal text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300 sm:col-span-3">
            Rango aplicado: {fechaLegible(rango.desde) || '—'} al {fechaLegible(rango.hasta) || '—'}.
          </p>
        </div>
      </div>

      <SelectorSeccionesPenalizacion
        secciones={seccionesMetricas}
        activa={seccionActiva}
        onCambiar={setSeccionActiva}
        idBase="metricas-admin"
        ariaLabel="Secciones de métricas"
      />

      {errorRango && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{errorRango}</p>}
      {(cargando || cargandoReportes) && <p className="text-sm text-slate-500 dark:text-slate-400">Cargando métricas…</p>}
      {!cargando && error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {!cargando && errorMetricas && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{errorMetricas}</p>}
      {!cargandoReportes && reportes.error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{reportes.error}</p>}
      {errorGeneracion && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{errorGeneracion}</p>}

      {!errorRango && !cargando && !cargandoReportes && (
        <div
          role="tabpanel"
          id="metricas-admin-panel"
          aria-labelledby={`metricas-admin-tab-${seccionActiva}`}
          tabIndex={0}
          className="space-y-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-polirent-cyan"
        >
          {seccionActiva === 'resumen' && (
            <>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {resumen.map((item) => (
                  <div key={item.label} className={`${tarjetaAdmin} p-4`}>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{item.label}</p>
                    <p className="mt-2 text-4xl font-extrabold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearNumero(item.valor)}</p>
                    <div className="mt-3 h-1 rounded-full" style={{ backgroundColor: item.color }} />
                  </div>
                ))}
              </div>

              <div className="grid items-start gap-6 xl:grid-cols-2">
                <section aria-labelledby="titulo-penalizaciones-resumen" className={`${tarjetaAdmin} p-5`}>
                  <div className="mb-5">
                    <h2 id="titulo-penalizaciones-resumen" className={tituloSeccionAdmin}>Penalizaciones</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Resumen por estado y monto vigente por tipo.</p>
                  </div>
                  {metricas?.penalizaciones ? (
                    <>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {[
                          { etiqueta: 'Pendientes', cantidad: metricas.penalizaciones.pendientes?.cantidad, monto: metricas.penalizaciones.pendientes?.monto },
                          { etiqueta: 'Parciales', cantidad: metricas.penalizaciones.parciales?.cantidad, monto: null },
                          { etiqueta: 'Pagadas', cantidad: metricas.penalizaciones.pagadas?.cantidad, monto: metricas.penalizaciones.pagadas?.monto },
                          { etiqueta: 'Anuladas', cantidad: metricas.penalizaciones.anuladas?.cantidad, monto: null },
                        ].map((item) => (
                          <div key={item.etiqueta} className="rounded-xl bg-polirent-cyan/5 p-3 ring-1 ring-polirent-cyan/10 dark:bg-slate-800/70 dark:ring-polirent-cyan/10">
                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{item.etiqueta}</p>
                            <p className="mt-1 text-2xl font-extrabold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearNumero(item.cantidad)}</p>
                            {item.monto !== null && <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{formatearMoneda(item.monto)}</p>}
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-4 text-sm dark:border-slate-700">
                        {[
                          ['Atraso', metricas.penalizaciones.montoPorTipo?.atraso],
                          ['Daño o incompleto', metricas.penalizaciones.montoPorTipo?.danio],
                          ['Pérdida', metricas.penalizaciones.montoPorTipo?.perdida],
                        ].map(([etiqueta, monto]) => (
                          <p key={etiqueta} className="text-slate-600 dark:text-slate-300">
                            {etiqueta}: <span className="font-semibold text-polirent-deep dark:text-polirent-lime">{formatearMoneda(monto)}</span>
                          </p>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">Resumen de penalizaciones no disponible.</p>
                  )}
                </section>

                <section aria-labelledby="titulo-reposicion" className={`${tarjetaAdmin} p-5`}>
                  <div className="mb-5">
                    <h2 id="titulo-reposicion" className={tituloSeccionAdmin}>Recursos por reponer o ampliar</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Prioridad según pérdidas, incidentes, demanda y mantenimiento.</p>
                  </div>
                  {Array.isArray(metricas?.recursosParaReponer) ? (
                    metricas.recursosParaReponer.length ? (
                      <ul className="space-y-3">
                        {metricas.recursosParaReponer.map((item) => (
                          <li key={item.recurso?._id ?? item.recurso?.nombre} className="rounded-xl border border-polirent-cyan/20 p-3 dark:border-polirent-cyan/15">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate font-semibold text-polirent-deep dark:text-white">{item.recurso?.nombre ?? 'Recurso sin nombre'}</p>
                                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                  {buscarEstado(item.recurso?.estado).etiqueta} · {formatearNumero(item.vecesPrestado)} préstamos · {formatearNumero(item.incidentes)} incidentes
                                </p>
                              </div>
                              <span className="shrink-0 rounded-full bg-polirent-cyan/10 px-2.5 py-1 text-xs font-semibold text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-cyan">
                                {formatearNumero(item.ocupacion30Dias)} % de ocupación
                              </span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {(item.razones ?? []).map((razon) => (
                                <span key={razon} className="rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                                  {etiquetasRazon[razon] ?? razon}
                                </span>
                              ))}
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">No hay recursos que requieran reposición o ampliación.</p>
                    )
                  ) : (
                    <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">Datos de reposición no disponibles.</p>
                  )}
                </section>
              </div>
            </>
          )}

          {seccionActiva === 'recaudacion' && (
            <section aria-label="Recaudación de penalizaciones" className={`${tarjetaAdmin} p-5`}>
              {metricas?.penalizaciones?.recaudado ? (
                <>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className={tituloSeccionAdmin}>Recaudación por penalizaciones</h2>
                    <p>
                      <span className="mr-2 text-sm text-slate-500 dark:text-slate-400">Total recaudado</span>
                      <strong className="text-lg font-bold tabular-nums text-polirent-deep dark:text-polirent-lime">
                        {formatearMoneda(metricas.penalizaciones.recaudado.total)}
                      </strong>
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Solo incluye penalizaciones pagadas.</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-polirent-cyan dark:text-polirent-cyan">Por recurso</h3>
                      {metricas.penalizaciones.recaudado.porRecurso?.length ? (
                        <ul className="max-h-52 space-y-2 overflow-y-auto">
                          {metricas.penalizaciones.recaudado.porRecurso.map((item) => (
                            <li key={item.recurso ?? item.nombre} className="flex items-start justify-between gap-3 text-sm">
                              <span className="min-w-0">
                                <span className="block truncate font-medium text-slate-700 dark:text-slate-200">{item.nombre}</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                  {formatearNumero(item.cantidad)} {item.cantidad === 1 ? 'penalización' : 'penalizaciones'}
                                </span>
                              </span>
                              <span className="shrink-0 text-right">
                                <span className="block font-semibold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearMoneda(item.monto)}</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">{formatearPorcentaje(item.porcentaje)} %</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-500 dark:text-slate-400">Sin recaudación por recurso.</p>
                      )}
                    </div>
                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-polirent-cyan dark:text-polirent-cyan">Por tipo</h3>
                      {metricas.penalizaciones.recaudado.porTipo?.length ? (
                        <ul className="space-y-2">
                          {metricas.penalizaciones.recaudado.porTipo.map((item) => (
                            <li key={item.tipo} className="flex items-center justify-between gap-3 text-sm">
                              <span>
                                <span className="block font-medium text-slate-700 dark:text-slate-200">
                                  {etiquetasTipoPenalizacion[item.tipo] ?? item.tipo}
                                </span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                  {formatearNumero(item.cantidad)} {item.cantidad === 1 ? 'penalización' : 'penalizaciones'}
                                </span>
                              </span>
                              <span className="text-right">
                                <span className="block font-semibold tabular-nums text-polirent-deep dark:text-polirent-lime">{formatearMoneda(item.monto)}</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">{formatearPorcentaje(item.porcentaje)} %</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-500 dark:text-slate-400">Sin recaudación por tipo.</p>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">Datos de recaudación no disponibles.</p>
              )}
            </section>
          )}

          {seccionActiva === 'analisis' && (
            <>
              <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
                <section className={`${tarjetaAdmin} p-4`}>
                  {reportes.errores.prestamos ? (
                    <p className="text-sm text-red-600 dark:text-red-400">No se pudo cargar la tendencia de préstamos.</p>
                  ) : (
                    <Tendencia prestamos={prestamos} rango={rango} />
                  )}
                </section>
                <section className={`${tarjetaAdmin} p-4`}>
                  <h2 className={`mb-4 ${tituloSeccionAdmin}`}>Distribución por Categoría</h2>
                  {reportes.errores.recursos ? (
                    <p className="text-sm text-red-600 dark:text-red-400">No se pudo cargar la distribución por categoría.</p>
                  ) : (
                    <DonutChart items={categoriaItems} />
                  )}
                </section>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
                <section className={`${tarjetaAdmin} p-4`}>
                  <h2 className={`mb-4 ${tituloSeccionAdmin}`}>Recursos Más Solicitados</h2>
                  {reportes.errores.recursos ? (
                    <p className="text-sm text-red-600 dark:text-red-400">No se pudieron cargar los recursos más solicitados.</p>
                  ) : recursosMasSolicitados.length ? (
                    <div className="space-y-4">
                      {recursosMasSolicitados.map((recurso, indice) => {
                        const maximo = Math.max(...recursosMasSolicitados.map((item) => item.vecesPrestado), 1)
                        return (
                          <div key={recurso.recurso} className="flex items-center gap-3">
                            <span className="w-7 text-sm font-bold text-slate-500 dark:text-slate-400">{indice + 1}.</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-3">
                                <p className="truncate text-sm font-semibold text-polirent-deep dark:text-white">{recurso.recurso}</p>
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-300">{recurso.vecesPrestado} préstamos</span>
                              </div>
                              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                                <div className="h-full rounded-full bg-gradient-to-r from-polirent-deep via-polirent-cyan to-polirent-pink" style={{ width: `${(recurso.vecesPrestado / maximo) * 100}%` }} />
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">No hay préstamos registrados en este período.</p>
                  )}
                </section>

                <section className={`${tarjetaAdmin} p-4`}>
                  <h2 className={`mb-4 ${tituloSeccionAdmin}`}>Reporte Rápido</h2>
                  <div className="space-y-3">
                    {[
                      { id: 'prestamos', etiqueta: 'Reporte de préstamos', icono: '📊' },
                      { id: 'recursos', etiqueta: 'Reporte de recursos', icono: '📦' },
                      { id: 'penalizaciones', etiqueta: 'Reporte de penalizaciones', icono: '⚠️' },
                    ].map((reporte) => (
                      <button
                        key={reporte.id}
                        type="button"
                        aria-pressed={tipoReporte === reporte.id}
                        onClick={() => setTipoReporte(reporte.id)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm font-medium transition ${
                          tipoReporte === reporte.id
                            ? 'border-polirent-cyan bg-polirent-cyan/10 text-polirent-deep dark:border-polirent-cyan/50 dark:bg-polirent-cyan/10 dark:text-polirent-cyan'
                            : 'border-polirent-cyan/20 bg-polirent-surface text-slate-700 hover:border-polirent-cyan/60 hover:bg-polirent-cyan/5 dark:border-polirent-cyan/15 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-cyan">{reporte.icono}</span>
                        {reporte.etiqueta}
                      </button>
                    ))}
                  </div>
                  {tipoReporte === 'penalizaciones' && (
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      {reportes.errores.penalizaciones
                        ? 'No fue posible cargar el reporte de penalizaciones.'
                        : `${formatearNumero(reportes.totalPenalizaciones)} registros · ${formatearMoneda(reportes.totalMontoPenalizaciones)} no anulados en el período.`}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={generarReporte}
                    disabled={generando || cargandoReportes || Boolean(errorRango) || Boolean(reportes.errores[tipoReporte])}
                    className={`${botonAdmin} mt-5 w-full py-3`}
                  >
                    {generando ? 'Generando…' : 'Generar Reporte PDF'}
                  </button>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Se aplicará el rango seleccionado: {fechaLegible(rango.desde)} al {fechaLegible(rango.hasta)}.
                  </p>
                </section>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\AdminMetricas.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AdminMetricas from './AdminMetricas.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import {
  consultarReportePenalizaciones,
  consultarReportePrestamos,
  consultarReporteRecursos,
} from '../../services/reporteService.js'
import { descargarArchivo } from '../../utils/reporte.js'

vi.mock('../../hooks/useDashboardAdmin.js', () => ({ default: vi.fn() }))
vi.mock('../../services/reporteService.js', () => ({
  consultarReportePenalizaciones: vi.fn(),
  consultarReportePrestamos: vi.fn(),
  consultarReporteRecursos: vi.fn(),
}))
vi.mock('../../utils/reporte.js', () => ({ descargarArchivo: vi.fn() }))

const prestamos = [
  { estado: 'entregado', solicitadoEl: fechaSolicitud(2), correo: 'ana@epn.edu.ec' },
  { estado: 'pendiente', solicitadoEl: fechaSolicitud(5), correo: 'luis@epn.edu.ec' },
  { estado: 'cancelado', solicitadoEl: fechaSolicitud(1), correo: 'ana@epn.edu.ec' },
]
const recursos = [
  { recurso: 'Multímetro', categoria: 'tecnico', vecesPrestado: 2 },
  { recurso: 'Libro', categoria: 'academico', vecesPrestado: 1 },
]

const formatDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function fechaSolicitud(diasAntes) {
  const fecha = new Date()
  fecha.setDate(fecha.getDate() - diasAntes)
  fecha.setHours(12, 0, 0, 0)
  return fecha.toISOString()
}

beforeEach(() => {
  vi.clearAllMocks()
  useDashboardAdmin.mockReturnValue({
    cargando: false,
    error: '',
    errorMetricas: '',
    metricas: {
      recursos: { total: 4 },
      penalizaciones: {
        pendientes: { cantidad: 2, monto: 35.5 },
        enRevision: { cantidad: 1, monto: 8 },
        parciales: { cantidad: 1 },
        pagadas: { cantidad: 1, monto: 10 },
        anuladas: { cantidad: 1 },
        montoPorTipo: { atraso: 5.5, danio: 30, perdida: 10 },
        recaudado: {
          total: 47.5,
          porRecurso: [
            { recurso: 'rec-1', nombre: 'Osciloscopio', cantidad: 2, monto: 35, porcentaje: 73.7 },
            { recurso: 'rec-2', nombre: 'Libro de cálculo', cantidad: 1, monto: 12.5, porcentaje: 26.3 },
          ],
          porTipo: [
            { tipo: 'danio', cantidad: 2, monto: 35, porcentaje: 73.7 },
            { tipo: 'atraso', cantidad: 1, monto: 12.5, porcentaje: 26.3 },
          ],
        },
      },
      recursosParaReponer: [{
        recurso: { _id: 'rec-1', nombre: 'Osciloscopio en mantenimiento', estado: 'mantenimiento' },
        vecesPrestado: 4,
        ocupacion30Dias: 65,
        incidentes: 2,
        razones: ['en_mantenimiento', 'danos_frecuentes'],
      }],
    },
  })
  consultarReportePrestamos.mockResolvedValue({ prestamos })
  consultarReporteRecursos.mockResolvedValue({ recursos })
  consultarReportePenalizaciones.mockResolvedValue({ penalizaciones: [], total: 3, totalMonto: 17.5 })
})

describe('Métricas y reportes', () => {
  test('muestra en Resumen los indicadores, penalizaciones y recursos por reponer', async () => {
    render(<AdminMetricas />)

    const hoy = new Date()
    const desde = new Date(hoy)
    desde.setDate(desde.getDate() - 29)
    await waitFor(() => {
      expect(consultarReportePrestamos).toHaveBeenCalledWith({ desde: formatDate(desde), hasta: formatDate(hoy) })
      expect(consultarReporteRecursos).toHaveBeenCalledWith({ desde: formatDate(desde), hasta: formatDate(hoy) })
    })
    const resumen = within(await screen.findByRole('tabpanel', { name: 'Resumen' }))
    expect(resumen.getByText('Total de Recursos').nextElementSibling).toHaveTextContent('4')
    expect(resumen.getByText('Solicitudes Totales').nextElementSibling).toHaveTextContent('3')
    expect(resumen.getByText('Solicitudes Aprobadas').nextElementSibling).toHaveTextContent('1')
    expect(resumen.getByText('Usuarios Activos').nextElementSibling).toHaveTextContent('2')
    expect(resumen.getByText('Pendientes').nextElementSibling).toHaveTextContent('2')
    expect(resumen.getByText('Parciales').nextElementSibling).toHaveTextContent('1')
    expect(resumen.getByText('Daños frecuentes')).toBeInTheDocument()
    expect(resumen.getByText('65 % de ocupación')).toBeInTheDocument()
    expect(resumen.queryByRole('region', { name: 'Recaudación de penalizaciones' })).not.toBeInTheDocument()
    expect(resumen.queryByText('Tendencia de Préstamos')).not.toBeInTheDocument()
  })

  test('separa recaudación y tendencias en sus propias pestañas', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)
    await screen.findByRole('tabpanel', { name: 'Resumen' })

    await user.click(screen.getByRole('tab', { name: 'Recaudación por penalizaciones' }))
    const recaudacion = within(screen.getByRole('tabpanel', { name: 'Recaudación por penalizaciones' }))
    expect(recaudacion.getByText('Total recaudado').parentElement).toHaveTextContent('$47,50')
    expect(recaudacion.getByText('Osciloscopio')).toBeInTheDocument()
    expect(recaudacion.getByText('Libro de cálculo')).toBeInTheDocument()
    expect(recaudacion.getByText('Daño o incompleto')).toBeInTheDocument()
    expect(recaudacion.getAllByText('73,7 %')).toHaveLength(2)
    expect(recaudacion.getAllByText('2 penalizaciones')).toHaveLength(2)

    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    const analisis = within(screen.getByRole('tabpanel', { name: 'Tendencias y reportes' }))
    expect(analisis.getByText('Tendencia de Préstamos')).toBeInTheDocument()
    expect(analisis.getByText('Distribución por Categoría')).toBeInTheDocument()
    expect(analisis.getByText('Recursos Más Solicitados')).toBeInTheDocument()
    expect(analisis.getByText('2 préstamos')).toBeInTheDocument()
    expect(analisis.getByText('Reporte Rápido')).toBeInTheDocument()
    expect(analisis.getByText('Multímetro')).toBeInTheDocument()
    expect(analisis.getByText('Libro')).toBeInTheDocument()
    expect(analisis.getByText('Técnico')).toBeInTheDocument()
    expect(analisis.getByText('Académico')).toBeInTheDocument()
    expect(analisis.getByRole('img', { name: 'Solicitudes por día dentro del período seleccionado' })
      .querySelector('polyline').getAttribute('points')).toContain(',40')

    const rejillaTendencia = analisis.getByText('Tendencia de Préstamos').closest('section').parentElement
    const rejillaRecursos = analisis.getByText('Recursos Más Solicitados').closest('section').parentElement
    expect(rejillaTendencia.className).toBe(rejillaRecursos.className)

    await user.click(analisis.getByRole('button', { name: /Reporte de penalizaciones/ }))
    expect(await analisis.findByText(/3 registros/)).toBeInTheDocument()
    expect(analisis.getByRole('button', { name: 'Generar Reporte PDF' })).toBeEnabled()
  })

  test('mantiene visibles los reportes disponibles cuando falla una consulta', async () => {
    const user = userEvent.setup()
    consultarReportePenalizaciones.mockRejectedValue({
      response: { data: { msg: 'No se pudo consultar penalizaciones' } },
    })
    render(<AdminMetricas />)

    const resumen = within(await screen.findByRole('tabpanel', { name: 'Resumen' }))
    expect(resumen.getByText('Solicitudes Totales').nextElementSibling).toHaveTextContent('3')
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo consultar penalizaciones')

    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    const analisis = within(screen.getByRole('tabpanel', { name: 'Tendencias y reportes' }))
    expect(analisis.getByRole('img', { name: 'Solicitudes por día dentro del período seleccionado' })).toBeInTheDocument()
    expect(analisis.getByRole('img', { name: 'Solicitudes por día dentro del período seleccionado' }).querySelector('polyline').getAttribute('points')).toContain(',40')
    expect(analisis.getByText('Multímetro')).toBeInTheDocument()
    expect(analisis.getByRole('button', { name: 'Generar Reporte PDF' })).toBeEnabled()

    await user.click(analisis.getByRole('button', { name: /Reporte de penalizaciones/ }))
    expect(analisis.getByRole('button', { name: 'Generar Reporte PDF' })).toBeDisabled()
  })

  test('genera el PDF de préstamos con el rango visible', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)
    await screen.findByRole('tabpanel', { name: 'Resumen' })
    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    await user.click(screen.getByRole('button', { name: 'Generar Reporte PDF' }))

    await waitFor(() => {
      expect(descargarArchivo).toHaveBeenCalledWith(
        expect.any(Blob),
        expect.stringMatching(/^reporte-polirent-prestamos-\d{4}-\d{2}-\d{2}\.pdf$/),
        'application/pdf',
      )
    })
  })

  test('al cambiar el período vuelve a consultar y genera el PDF seleccionado', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)

    await screen.findByRole('tabpanel', { name: 'Resumen' })
    await user.selectOptions(screen.getByRole('combobox', { name: 'Período de métricas' }), '90')
    const hoy = new Date()
    const desde = new Date(hoy)
    desde.setDate(desde.getDate() - 89)
    await waitFor(() => {
      expect(consultarReportePrestamos).toHaveBeenLastCalledWith({ desde: formatDate(desde), hasta: formatDate(hoy) })
    })

    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    await user.click(screen.getByRole('button', { name: /Reporte de recursos/ }))
    await user.click(screen.getByRole('button', { name: 'Generar Reporte PDF' }))

    await waitFor(() => {
      expect(consultarReporteRecursos).toHaveBeenLastCalledWith({ desde: formatDate(desde), hasta: formatDate(hoy) })
    })
    const [archivo, nombre, tipo] = descargarArchivo.mock.calls.at(-1)
    expect(archivo).toBeInstanceOf(Blob)
    expect(nombre).toMatch(/^reporte-polirent-recursos-\d{4}-\d{2}-\d{2}\.pdf$/)
    expect(tipo).toBe('application/pdf')
  })

  test('permite aplicar un rango personalizado y bloquea fechas invertidas', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)
    await screen.findByRole('tabpanel', { name: 'Resumen' })

    await user.selectOptions(screen.getByRole('combobox', { name: 'Período de métricas' }), 'personalizado')
    const fechaDesde = screen.getByLabelText('Fecha desde')
    const fechaHasta = screen.getByLabelText('Fecha hasta')
    const hoy = new Date()
    const desde = new Date(hoy)
    const hasta = new Date(hoy)
    desde.setDate(desde.getDate() - 5)
    hasta.setDate(hasta.getDate() - 2)

    await user.clear(fechaDesde)
    await user.type(fechaDesde, formatDate(desde))
    await user.clear(fechaHasta)
    await user.type(fechaHasta, formatDate(hasta))

    await waitFor(() => {
      expect(consultarReportePrestamos).toHaveBeenLastCalledWith({
        desde: formatDate(desde),
        hasta: formatDate(hasta),
      })
    })
    const llamadasValidas = consultarReportePrestamos.mock.calls.length

    const fechaPosteriorAlFin = new Date(hasta)
    fechaPosteriorAlFin.setDate(fechaPosteriorAlFin.getDate() + 1)
    await user.clear(fechaDesde)
    await user.type(fechaDesde, formatDate(fechaPosteriorAlFin))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'La fecha inicial no puede ser posterior a la fecha final.',
    )
    expect(consultarReportePrestamos).toHaveBeenCalledTimes(llamadasValidas)
  })

  test('genera el PDF de penalizaciones con el período seleccionado', async () => {
    const user = userEvent.setup()
    render(<AdminMetricas />)

    await screen.findByRole('tabpanel', { name: 'Resumen' })
    const hoy = new Date()
    const desde = new Date(hoy)
    desde.setDate(desde.getDate() - 29)
    await user.click(screen.getByRole('tab', { name: 'Tendencias y reportes' }))
    await user.click(screen.getByRole('button', { name: /Reporte de penalizaciones/ }))
    expect(screen.getByText(/3 registros/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Generar Reporte PDF' }))

    await waitFor(() => {
      expect(consultarReportePenalizaciones).toHaveBeenLastCalledWith({
        desde: formatDate(desde),
        hasta: formatDate(hoy),
      })
    })
    const [archivo, nombre, tipo] = descargarArchivo.mock.calls.at(-1)
    expect(archivo).toBeInstanceOf(Blob)
    expect(nombre).toMatch(/^reporte-polirent-penalizaciones-\d{4}-\d{2}-\d{2}\.pdf$/)
    expect(tipo).toBe('application/pdf')
  })
})


================================================

ARCHIVO: src\pages\admin\AdminPenalizacionDetalle.jsx
================================================

import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import Icon from '../../components/Icon.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import SelectorSeccionesPenalizacion from '../../components/SelectorSeccionesPenalizacion.jsx'
import {
  cabeceraTablaAdmin,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
  tituloSeccionAdmin,
} from '../../components/dashboard/comunes.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import { listarPenalizaciones } from '../../services/penalizacionService.js'
import { obtenerRecurso } from '../../services/recursoService.js'
import { buscarCategoria, buscarEstado } from '../../utils/recursos.jsx'
import { etiquetaTipoPenalizacion } from '../../utils/penalizaciones.js'

const ETIQUETAS_ESTADO = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  pagada: 'Pagada',
  anulada: 'Anulada',
  parcial: 'Parcial',
}

const TONOS_ESTADO = {
  pendiente: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  en_revision: 'bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300',
  pagada: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  anulada: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
  parcial: 'bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300',
}

const SECCIONES = [
  { id: 'detalle', etiqueta: 'Detalle' },
  { id: 'recurso', etiqueta: 'Recurso' },
  { id: 'comprobante', etiqueta: 'Comprobante' },
  { id: 'prestamo', etiqueta: 'Préstamo' },
]

const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

const formatearFechaHora = (fecha) => {
  if (!fecha) return '—'
  const valor = new Date(fecha)
  return Number.isNaN(valor.getTime())
    ? '—'
    : new Intl.DateTimeFormat('es-EC', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'America/Guayaquil',
    }).format(valor)
}

const nombreUsuario = (usuario) =>
  [usuario?.nombres, usuario?.apellidos].filter(Boolean).join(' ') || 'Estudiante no disponible'

function DatoDetalle({ etiqueta, valor }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{etiqueta}</dt>
      <dd className="mt-1 break-words text-sm font-semibold text-polirent-deep dark:text-slate-100">{valor ?? '—'}</dd>
    </div>
  )
}

export default function AdminPenalizacionDetalle() {
  const { id } = useParams()
  const { state } = useLocation()
  const coincideId = useCallback(
    (item) => item?._id === id || item?.componentes?.some((componente) => componente.idOriginal === id),
    [id],
  )
  const penalizacionInicial = coincideId(state?.penalizacion) ? state.penalizacion : null
  const [datos, setDatos] = useState({ cargando: true, error: '', penalizacion: null, recurso: null, errorRecurso: '' })
  const [seccionActiva, setSeccionActiva] = useState('detalle')

  useEffect(() => {
    const controlador = new AbortController()
    const { signal } = controlador

    const cargar = async () => {
      setDatos({ cargando: true, error: '', penalizacion: null, recurso: null, errorRecurso: '' })
      try {
        let penalizacion = penalizacionInicial
        if (!penalizacion) {
          const respuesta = await listarPenalizaciones({}, { signal })
          penalizacion = respuesta.penalizaciones?.find(coincideId) ?? null
        }

        if (!penalizacion) {
          if (!signal.aborted) {
            setDatos({
              cargando: false,
              error: 'No se encontró la penalización solicitada.',
              penalizacion: null,
              recurso: null,
              errorRecurso: '',
            })
          }
          return
        }

        let recurso = null
        let errorRecurso = ''
        if (penalizacion.recurso?._id) {
          try {
            recurso = await obtenerRecurso(penalizacion.recurso._id, { signal })
          } catch (error) {
            if (signal.aborted) return
            errorRecurso = obtenerMensajeError(error)
          }
        }

        if (!signal.aborted) {
          setDatos({ cargando: false, error: '', penalizacion, recurso, errorRecurso })
        }
      } catch (error) {
        if (!signal.aborted) {
          setDatos({
            cargando: false,
            error: obtenerMensajeError(error),
            penalizacion: null,
            recurso: null,
            errorRecurso: '',
          })
        }
      }
    }

    cargar()
    return () => controlador.abort()
  }, [id, penalizacionInicial, coincideId])

  const penalizacion = datos.penalizacion
  const recursoBasico = penalizacion?.recurso && typeof penalizacion.recurso === 'object' ? penalizacion.recurso : null
  const recurso = datos.recurso ?? recursoBasico
  const usuario = penalizacion?.usuario
  const filasComprobante = penalizacion?.componentes?.length ? penalizacion.componentes : penalizacion ? [penalizacion] : []
  const urlComprobante = penalizacion?.comprobante?.url
    ?? filasComprobante.find((fila) => fila.comprobante?.url)?.comprobante?.url

  return (
    <div className="mx-auto max-w-5xl space-y-6 motion-safe:animate-aparecer">
      <header className="space-y-4">
        <Link
          to="/admin/penalizaciones"
          className="inline-flex items-center gap-2 text-sm font-semibold text-polirent-deep hover:text-[#01384f] dark:text-polirent-cyan dark:hover:text-white"
        >
          <Icon size={18} className="rotate-180">{iconos.derecha}</Icon>
          Volver a penalizaciones
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
          <h1 className={tituloPaginaAdmin}>Detalle de penalización</h1>
          <p className={subtituloPaginaAdmin}>Este módulo te permite consultar la información completa de la penalización y del recurso.</p>
          </div>
          {penalizacion && (
            <SelectorSeccionesPenalizacion
              secciones={SECCIONES}
              activa={seccionActiva}
              onCambiar={setSeccionActiva}
              idBase="penalizacion-admin"
            />
          )}
        </div>
      </header>

      {datos.cargando && (
        <p role="status" className="text-sm text-slate-500 dark:text-slate-400">Cargando detalle de la penalización…</p>
      )}
      {datos.error && <Alerta>{datos.error}</Alerta>}
      {datos.errorRecurso && (
        <Alerta>La información ampliada del recurso no está disponible: {datos.errorRecurso}</Alerta>
      )}

      {penalizacion && (
        <>
          <div
            id="penalizacion-admin-panel"
            role="tabpanel"
            aria-labelledby={`penalizacion-admin-tab-${seccionActiva}`}
            tabIndex={0}
            className="space-y-6 focus-visible:outline-2 focus-visible:outline-polirent-cyan"
          >
            {seccionActiva === 'detalle' && (
              <>
                <section aria-labelledby="titulo-detalle-penalizacion" className={`${tarjetaAdmin} p-5 sm:p-7`}>
                  <h2 id="titulo-detalle-penalizacion" className={tituloSeccionAdmin}>Detalle de penalización</h2>
                  <div className="mt-5">
                    <h3 className="text-sm font-bold text-polirent-deep dark:text-slate-100">Datos del estudiante</h3>
                    <dl className="mt-3 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                    <DatoDetalle etiqueta="Estudiante" valor={nombreUsuario(usuario)} />
                    <DatoDetalle etiqueta="Correo" valor={usuario?.correo ?? 'No disponible'} />
                    <DatoDetalle etiqueta="Cédula" valor={usuario?.cedula ?? 'No disponible'} />
                    </dl>
                  </div>
                  <hr role="separator" className="my-5 border-polirent-cyan/20 dark:border-polirent-cyan/15" />
                  <div>
                    <h3 className="text-sm font-bold text-polirent-deep dark:text-slate-100">Datos de la penalización</h3>
                    <dl className="mt-3 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                    <DatoDetalle etiqueta="ID" valor={penalizacion._id} />
                    <DatoDetalle etiqueta="Fecha de registro" valor={formatearFechaHora(penalizacion.fechaRegistro ?? penalizacion.createdAt)} />
                    <DatoDetalle etiqueta="Última actualización" valor={formatearFechaHora(penalizacion.updatedAt)} />
                    <DatoDetalle etiqueta="Tipo" valor={etiquetaTipoPenalizacion(penalizacion)} />
                    <DatoDetalle etiqueta="Días de atraso" valor={penalizacion.diasAtraso ?? 'No aplica'} />
                    <DatoDetalle etiqueta="Horas de atraso" valor={penalizacion.horasAtraso ?? 'No aplica'} />
                    <DatoDetalle etiqueta="Monto" valor={formatearMoneda(penalizacion.monto)} />
                    {penalizacion.componentes?.length > 0 && (
                      <DatoDetalle etiqueta="Saldo pendiente o en revisión" valor={formatearMoneda(penalizacion.montoPendiente)} />
                    )}
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">Estado</dt>
                      <dd className="mt-1">
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${TONOS_ESTADO[penalizacion.estado] ?? TONOS_ESTADO.anulada}`}>
                          {ETIQUETAS_ESTADO[penalizacion.estado] ?? penalizacion.estado}
                        </span>
                      </dd>
                    </div>
                    <DatoDetalle
                      etiqueta="Pago realizado el"
                      valor={penalizacion.fechaPago ? formatearFechaHora(penalizacion.fechaPago) : 'No registrada'}
                    />
                    <DatoDetalle etiqueta="Última revisión" valor={formatearFechaHora(penalizacion.fechaRevision)} />
                    <DatoDetalle etiqueta="Motivo de anulación" valor={penalizacion.motivoAnulacion || 'No aplica'} />
                    <DatoDetalle etiqueta="Motivo de rechazo del comprobante" valor={penalizacion.motivoRechazoComprobante || 'No aplica'} />
                    <div className="sm:col-span-2 lg:col-span-3">
                      <DatoDetalle etiqueta="Descripción de la penalización" valor={penalizacion.descripcion || 'Sin descripción'} />
                    </div>
                  </dl>
                  </div>
                </section>

              </>
            )}

            {seccionActiva === 'recurso' && (
              <section aria-labelledby="titulo-detalle-recurso" className={`${tarjetaAdmin} p-5 sm:p-7`}>
                <h2 id="titulo-detalle-recurso" className={tituloSeccionAdmin}>Recurso asociado</h2>
                {recurso ? (
                  <div className="mt-5 grid gap-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
                    <ImagenRecurso recurso={recurso} className="h-48 w-full rounded-xl" />
                    <div>
                      <h3 className="text-xl font-bold text-polirent-cyan dark:text-polirent-cyan">{recurso.nombre ?? 'Recurso sin nombre'}</h3>
                      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                        <DatoDetalle etiqueta="Categoría" valor={buscarCategoria(recurso.categoria).etiqueta} />
                        <DatoDetalle etiqueta="Estado" valor={buscarEstado(recurso.estado).etiqueta} />
                        <DatoDetalle
                          etiqueta="Valor"
                          valor={Number(recurso.precio) > 0 ? formatearMoneda(recurso.precio) : 'Sin precio registrado'}
                        />
                        <DatoDetalle etiqueta="Etiquetas" valor={recurso.etiquetas?.length ? recurso.etiquetas.join(', ') : 'Sin etiquetas'} />
                        <div className="sm:col-span-2">
                          <DatoDetalle etiqueta="Descripción del recurso" valor={recurso.descripcion || 'Sin descripción'} />
                        </div>
                      </dl>
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">El recurso asociado ya no está disponible.</p>
                )}
              </section>
            )}

            {seccionActiva === 'comprobante' && (
              <section aria-labelledby="titulo-detalle-comprobante" className={`${tarjetaAdmin} p-5 sm:p-7`}>
                <h2 id="titulo-detalle-comprobante" className={tituloSeccionAdmin}>Comprobante de pago</h2>
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead className={`text-xs font-bold ${cabeceraTablaAdmin}`}>
                      <tr>
                        {['Concepto', 'Estado', 'Monto', 'Detalle', 'Comprobante'].map((columna) => (
                          <th key={columna} scope="col" className="px-5 py-3">{columna}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-polirent-cyan/10 dark:divide-polirent-cyan/10">
                      {filasComprobante.map((fila, indice) => {
                        const comprobante = fila.comprobante
                        return (
                          <tr key={fila.idOriginal ?? `${fila.tipo}-${indice}`} className="text-slate-700 dark:text-slate-200">
                            <td className="px-5 py-3 font-semibold">{etiquetaTipoPenalizacion(fila)}</td>
                            <td className="px-5 py-3">{ETIQUETAS_ESTADO[fila.estado] ?? fila.estado}</td>
                            <td className="whitespace-nowrap px-5 py-3">{formatearMoneda(fila.monto)}</td>
                            <td className="max-w-64 space-y-1 px-5 py-3">
                              {comprobante ? (
                                <>
                                  <p>Método: {comprobante.metodoPago === 'transferencia' ? 'Transferencia' : 'Depósito'}</p>
                                  <p className="break-words">Referencia: {comprobante.referencia || 'No indicada'}</p>
                                  <p>Enviado: {formatearFechaHora(comprobante.subidoEn)}</p>
                                  <p className="break-words">Observaciones: {comprobante.observaciones || 'No indicadas'}</p>
                                </>
                              ) : (
                                <p>{fila.motivoRechazoComprobante
                                  ? `Comprobante rechazado: ${fila.motivoRechazoComprobante}`
                                  : 'No hay comprobante registrado.'}</p>
                              )}
                              {fila.motivoRechazoComprobante && comprobante && (
                                <p className="break-words text-amber-700 dark:text-amber-300">
                                  Rechazado: {fila.motivoRechazoComprobante}
                                </p>
                              )}
                            </td>
                            {indice === 0 && (
                              <td rowSpan={filasComprobante.length} className="px-5 py-3 text-center align-middle">
                                {urlComprobante ? (
                                <a
                                  href={urlComprobante}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex whitespace-nowrap rounded-lg bg-polirent-deep px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
                                >
                                  Ver comprobante
                                </a>
                                ) : '—'}
                              </td>
                            )}
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {seccionActiva === 'prestamo' && (
              <section aria-labelledby="titulo-detalle-prestamo" className={`${tarjetaAdmin} p-5 sm:p-7`}>
                <h2 id="titulo-detalle-prestamo" className={tituloSeccionAdmin}>Préstamo asociado</h2>
                {penalizacion.prestamo ? (
                  <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <DatoDetalle etiqueta="ID del préstamo" valor={penalizacion.prestamo._id ?? penalizacion.prestamo} />
                    {typeof penalizacion.prestamo === 'object' && (
                      <>
                        <DatoDetalle etiqueta="Estado del préstamo" valor={penalizacion.prestamo.estado} />
                        <DatoDetalle etiqueta="Devolución programada" valor={formatearFechaHora(penalizacion.prestamo.fechaDevolucionProgramada)} />
                        <DatoDetalle etiqueta="Devolución registrada" valor={formatearFechaHora(penalizacion.prestamo.fechaDevolucionReal)} />
                        {penalizacion.prestamo.docenteReferencia && (
                          <>
                            <DatoDetalle etiqueta="Docente de referencia" valor={penalizacion.prestamo.docenteReferencia.nombre} />
                            <DatoDetalle etiqueta="Correo del docente" valor={penalizacion.prestamo.docenteReferencia.correo} />
                            <DatoDetalle etiqueta="Teléfono del docente" valor={penalizacion.prestamo.docenteReferencia.telefono || 'No indicado'} />
                          </>
                        )}
                      </>
                    )}
                  </dl>
                ) : (
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                    No hay información del préstamo asociada a esta penalización.
                  </p>
                )}
              </section>
            )}
          </div>
        </>
      )}
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\AdminPenalizacionDetalle.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminPenalizacionDetalle from './AdminPenalizacionDetalle.jsx'
import { listarPenalizaciones } from '../../services/penalizacionService.js'
import { obtenerRecurso } from '../../services/recursoService.js'

vi.mock('../../services/penalizacionService.js', () => ({
  listarPenalizaciones: vi.fn(),
}))
vi.mock('../../services/recursoService.js', () => ({
  obtenerRecurso: vi.fn(),
}))

const penalizacion = {
  _id: 'pen-1',
  tipo: 'atraso',
  monto: 12.5,
  diasAtraso: 3,
  descripcion: 'Devolución tardía del equipo',
  estado: 'anulada',
  fechaRegistro: '2026-10-10T12:00:00.000Z',
  fechaPago: null,
  fechaRevision: '2026-10-11T13:00:00.000Z',
  motivoRechazoComprobante: 'La imagen no es legible',
  motivoAnulacion: 'Se comprobó la devolución a tiempo',
  createdAt: '2026-10-10T12:00:00.000Z',
  updatedAt: '2026-10-11T13:00:00.000Z',
  usuario: { nombres: 'Ana', apellidos: 'Pérez', correo: 'ana@epn.edu.ec', cedula: '1712345675' },
  recurso: { _id: 'rec-1', nombre: 'Cámara', categoria: 'tecnico', precio: 100 },
  comprobante: {
    url: 'https://imagenes.example/comprobante.webp',
    referencia: 'TRX-123',
    metodoPago: 'transferencia',
    observaciones: 'Transferencia realizada',
    subidoEn: '2026-10-10T11:00:00.000Z',
  },
  prestamo: {
    _id: 'prestamo-1',
    estado: 'devuelto',
    fechaDevolucionProgramada: '2026-10-10T10:00:00.000Z',
    fechaDevolucionReal: '2026-10-10T12:00:00.000Z',
    docenteReferencia: { nombre: 'María Docente', correo: 'maria@epn.edu.ec', telefono: '0991234567' },
  },
}

const recurso = {
  ...penalizacion.recurso,
  descripcion: 'Cámara para trabajos audiovisuales',
  estado: 'mantenimiento',
  etiquetas: ['fotografía', 'video'],
  imagen: 'https://imagenes.example/camara.webp',
}

const renderDetalle = (entry) =>
  render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/admin/penalizaciones/:id" element={<AdminPenalizacionDetalle />} />
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  listarPenalizaciones.mockResolvedValue({ penalizaciones: [penalizacion] })
  obtenerRecurso.mockResolvedValue(recurso)
})

describe('Detalle de penalización del administrador', () => {
  test('muestra los campos de la penalización y el detalle con foto del recurso', async () => {
    const user = userEvent.setup()
    renderDetalle({
      pathname: '/admin/penalizaciones/pen-1',
      state: { penalizacion },
    })

    expect(await screen.findByRole('heading', { name: 'Detalle de penalización' })).toBeInTheDocument()
    const pestanas = screen.getByRole('tablist', { name: 'Secciones de la penalización' })
    expect(within(pestanas).getAllByRole('tab')).toHaveLength(4)
    expect(within(pestanas).getAllByRole('tab').map((pestana) => pestana.textContent))
      .toEqual(['Detalle', 'Recurso', 'Comprobante', 'Préstamo'])
    expect(screen.getByText('pen-1')).toBeInTheDocument()
    expect(screen.getByText('Ana Pérez')).toBeInTheDocument()
    expect(screen.getByText('ana@epn.edu.ec')).toBeInTheDocument()
    expect(screen.getByText('Cédula')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Datos del estudiante' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Datos de la penalización' })).toBeInTheDocument()
    expect(screen.getAllByRole('separator')).toHaveLength(1)
    expect(screen.getByText('Atraso')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('Devolución tardía del equipo')).toBeInTheDocument()
    expect(screen.getByText('No registrada')).toBeInTheDocument()
    expect(screen.getByText('Pago realizado el')).toBeInTheDocument()
    expect(screen.getByText('Se comprobó la devolución a tiempo')).toBeInTheDocument()
    expect(screen.getByText('La imagen no es legible')).toBeInTheDocument()
    expect(screen.getByText('Última revisión')).toBeInTheDocument()

    await user.click(within(pestanas).getByRole('tab', { name: 'Recurso' }))
    const imagenRecurso = await screen.findByRole('img', { name: 'Cámara' })
    expect(imagenRecurso).toHaveAttribute('src', recurso.imagen)
    expect(imagenRecurso).toHaveClass('h-48', 'w-full', 'object-cover')
    expect(screen.getByText('Cámara para trabajos audiovisuales')).toBeInTheDocument()
    expect(screen.getByText('Mantenimiento')).toBeInTheDocument()
    expect(screen.getByText('Estado')).toBeInTheDocument()
    expect(screen.getByText('Valor')).toBeInTheDocument()
    expect(screen.queryByText('Estado del recurso')).not.toBeInTheDocument()
    expect(screen.queryByText('Precio de reposición')).not.toBeInTheDocument()

    await user.click(within(pestanas).getByRole('tab', { name: 'Comprobante' }))
    expect(screen.getByRole('heading', { name: 'Comprobante de pago' })).toBeInTheDocument()
    const tablaComprobante = within(screen.getByRole('table'))
    expect(tablaComprobante.getAllByRole('columnheader').map((columna) => columna.textContent))
      .toEqual(['Concepto', 'Estado', 'Monto', 'Detalle', 'Comprobante'])
    expect(tablaComprobante.getByRole('link', { name: 'Ver comprobante' }))
      .toHaveAttribute('href', penalizacion.comprobante.url)
    expect(screen.getByText(/TRX-123/)).toBeInTheDocument()
    expect(screen.getByText(/Método: Transferencia/)).toBeInTheDocument()
    expect(screen.getByText(/Observaciones: Transferencia realizada/)).toBeInTheDocument()

    await user.click(within(pestanas).getByRole('tab', { name: 'Préstamo' }))
    expect(screen.getByRole('heading', { name: 'Préstamo asociado' })).toBeInTheDocument()
    expect(screen.getByText('prestamo-1')).toBeInTheDocument()
    expect(screen.getByText('María Docente')).toBeInTheDocument()
    expect(obtenerRecurso).toHaveBeenCalledWith('rec-1', { signal: expect.any(AbortSignal) })
    expect(listarPenalizaciones).not.toHaveBeenCalled()
  })

  test('carga la penalización desde el servicio al abrir un enlace directo', async () => {
    const user = userEvent.setup()
    renderDetalle({ pathname: '/admin/penalizaciones/pen-1' })

    expect(await screen.findByText('Ana Pérez')).toBeInTheDocument()
    expect(listarPenalizaciones).toHaveBeenCalledWith({}, { signal: expect.any(AbortSignal) })
    await user.click(screen.getByRole('tab', { name: 'Recurso' }))
    expect(await screen.findByRole('img', { name: 'Cámara' })).toBeInTheDocument()
  })

  test('no muestra el desglose por concepto para una penalización compuesta', async () => {
    const compuesta = {
      ...penalizacion,
      tipo: 'compuesta',
      estado: 'parcial',
      componentes: [
        {
          tipo: 'danio',
          monto: 5,
          estado: 'pagada',
          descripcion: 'Daño reportado',
          comprobante: {
            url: 'https://imagenes.example/comprobante-danio.webp',
            metodoPago: 'deposito',
            referencia: 'DEP-456',
            subidoEn: '2026-10-12T11:00:00.000Z',
            observaciones: 'Pago del daño',
          },
        },
        {
          tipo: 'atraso',
          monto: 7.5,
          estado: 'pendiente',
          descripcion: 'Atraso registrado',
          comprobante: {
            url: 'https://imagenes.example/comprobante-atraso.webp',
            metodoPago: 'transferencia',
            referencia: 'TRX-789',
            subidoEn: '2026-10-13T11:00:00.000Z',
            observaciones: 'Pago del atraso',
          },
          motivoRechazoComprobante: 'La imagen estaba borrosa',
        },
      ],
    }

    const user = userEvent.setup()
    renderDetalle({
      pathname: '/admin/penalizaciones/pen-1',
      state: { penalizacion: compuesta },
    })

    expect(await screen.findByText('Ana Pérez')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Desglose por concepto' })).not.toBeInTheDocument()
    expect(screen.queryByText('Daño reportado')).not.toBeInTheDocument()
    expect(screen.queryByText('Atraso registrado')).not.toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: 'Comprobante' }))
    const tablaComprobante = within(screen.getByRole('table'))
    expect(tablaComprobante.getAllByRole('columnheader').map((columna) => columna.textContent))
      .toContain('Detalle')
    expect(tablaComprobante.getAllByRole('columnheader').map((columna) => columna.textContent))
      .toContain('Comprobante')
    const botonesComprobante = tablaComprobante.getAllByRole('link', { name: 'Ver comprobante' })
    expect(botonesComprobante).toHaveLength(1)
    expect(botonesComprobante[0]).toHaveAttribute('href', compuesta.comprobante.url)
    expect(screen.getByText(/DEP-456/)).toBeInTheDocument()
    expect(screen.getByText(/Rechazado: La imagen estaba borrosa/)).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\admin\AdminPenalizaciones.jsx
================================================

import { useCallback, useEffect, useState } from 'react'
import PenalizacionesAdmin from '../../components/admin/PenalizacionesAdmin.jsx'
import { subtituloPaginaAdmin, tituloPaginaAdmin } from '../../components/dashboard/comunes.jsx'
import { obtenerMensajeError } from '../../services/authService.js'
import { listarPenalizaciones } from '../../services/penalizacionService.js'

export default function AdminPenalizaciones() {
  const [version, setVersion] = useState(0)
  const [datos, setDatos] = useState({
    cargando: true,
    error: '',
    penalizaciones: [],
    total: 0,
    totalPendiente: 0,
    totalEnRevision: 0,
  })
  const [estadoConsulta, setEstadoConsulta] = useState('')

  useEffect(() => {
    const controlador = new AbortController()
    const { signal } = controlador

    listarPenalizaciones(estadoConsulta ? { estado: estadoConsulta } : {}, { signal })
      .then((respuesta) => {
        if (!signal.aborted) {
          setDatos({
            cargando: false,
            error: '',
            penalizaciones: respuesta.penalizaciones ?? [],
            total: respuesta.total ?? respuesta.penalizaciones?.length ?? 0,
            totalPendiente: respuesta.totalPendiente ?? 0,
            totalEnRevision: respuesta.totalEnRevision ?? 0,
          })
        }
      })
      .catch((error) => {
        if (!signal.aborted) {
          setDatos((actuales) => ({
            ...actuales,
            cargando: false,
            error: obtenerMensajeError(error),
          }))
        }
      })

    return () => controlador.abort()
  }, [version, estadoConsulta])

  const recargar = useCallback(() => {
    setDatos((actuales) => ({ ...actuales, cargando: true, error: '' }))
    setVersion((actual) => actual + 1)
  }, [])

  const cambiarEstado = useCallback((estado) => {
    setDatos((actuales) => ({ ...actuales, cargando: true, error: '' }))
    setEstadoConsulta(estado)
  }, [])

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <header>
        <h1 className={tituloPaginaAdmin}>Gestión de penalizaciones</h1>
        <p className={subtituloPaginaAdmin}>
          Este módulo te permite consultar, filtrar y administrar las penalizaciones registradas.
        </p>
      </header>

      <PenalizacionesAdmin {...datos} onActualizar={recargar} onCambiarEstado={cambiarEstado} />
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\AdminPenalizaciones.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AdminPenalizaciones from './AdminPenalizaciones.jsx'
import * as penalizacionService from '../../services/penalizacionService.js'

vi.mock('../../services/penalizacionService.js', () => ({
  listarPenalizaciones: vi.fn(),
  pagarPenalizacion: vi.fn(),
  rechazarComprobante: vi.fn(),
}))

beforeEach(() => {
  vi.clearAllMocks()
  penalizacionService.listarPenalizaciones.mockResolvedValue({
    total: 1,
    totalPendiente: 8,
    totalEnRevision: 0,
    penalizaciones: [
      {
        _id: 'penalizacion-1',
        tipo: 'perdida',
        monto: 8,
        descripcion: 'Pérdida de equipo',
        estado: 'pendiente',
        createdAt: '2026-11-01T10:00:00.000Z',
        updatedAt: '2026-11-01T10:00:00.000Z',
        usuario: { nombres: 'Luis', apellidos: 'Vega', correo: 'luis@epn.edu.ec' },
        recurso: { nombre: 'Cámara' },
      },
    ],
  })
})

describe('Gestión de penalizaciones del administrador', () => {
  test('muestra la tabla desde su propia pantalla y consulta el servicio', async () => {
    render(<MemoryRouter><AdminPenalizaciones /></MemoryRouter>)

    expect(screen.getByRole('heading', { level: 1, name: 'Gestión de penalizaciones' })).toBeInTheDocument()
    const tabla = within(await screen.findByRole('table', { name: 'Listado de penalizaciones registradas' }))
    expect(tabla.getByText('Luis Vega')).toBeInTheDocument()
    expect(tabla.getByText('Pérdida')).toBeInTheDocument()
    expect(tabla.getByRole('link', { name: 'Ver detalle de penalización de Luis Vega' }))
      .toHaveAttribute('href', '/admin/penalizaciones/penalizacion-1')
    expect(penalizacionService.listarPenalizaciones).toHaveBeenCalledWith(
      {},
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
  })

  test('muestra el error del servidor al no poder cargar penalizaciones', async () => {
    penalizacionService.listarPenalizaciones.mockRejectedValue({
      response: { data: { msg: 'No se pudieron cargar las penalizaciones.' } },
    })
    render(<MemoryRouter><AdminPenalizaciones /></MemoryRouter>)

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar las penalizaciones.')
  })

  test('consulta la cola de comprobantes en revisión usando el filtro del API', async () => {
    const user = userEvent.setup()
    penalizacionService.listarPenalizaciones
      .mockResolvedValueOnce({
        total: 1,
        totalPendiente: 8,
        totalEnRevision: 0,
        penalizaciones: [{
          _id: 'penalizacion-pendiente',
          estado: 'pendiente',
          monto: 8,
          createdAt: '2026-11-01T10:00:00.000Z',
          usuario: { nombres: 'Luis', apellidos: 'Vega' },
          recurso: { nombre: 'Cámara' },
        }],
      })
      .mockResolvedValueOnce({
        total: 1,
        totalPendiente: 0,
        totalEnRevision: 7.25,
        penalizaciones: [{
          _id: 'penalizacion-revision',
          tipo: 'danio',
          monto: 7.25,
          descripcion: 'Daño reportado',
          estado: 'en_revision',
          createdAt: '2026-11-02T10:00:00.000Z',
          usuario: { nombres: 'Ana', apellidos: 'Paz' },
          recurso: { nombre: 'Proyector' },
          comprobante: { url: 'https://ejemplo.test/comprobante.png', referencia: 'TRX-123' },
        }],
      })
    render(<MemoryRouter><AdminPenalizaciones /></MemoryRouter>)

    await user.selectOptions(await screen.findByRole('combobox', { name: 'Filtrar por estado' }), 'en_revision')

    expect(await screen.findByText('Ana Paz')).toBeInTheDocument()
    expect(penalizacionService.listarPenalizaciones).toHaveBeenLastCalledWith(
      { estado: 'en_revision' },
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
    expect(screen.getByText(/En revisión:/)).toHaveTextContent('$7,25')
  })
})


================================================

ARCHIVO: src\pages\admin\AdminSolicitudDetalle.jsx
================================================

import { Link, useParams } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import EtiquetaPrestamo from '../../components/prestamos/EtiquetaPrestamo.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import {
  Esqueleto,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
  tituloSeccionAdmin,
} from '../../components/dashboard/comunes.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'

const nombreUsuario = (usuario) =>
  [usuario?.nombres, usuario?.apellidos].filter(Boolean).join(' ') || 'Estudiante no disponible'

const formatearFechaHora = (fecha) => {
  if (!fecha) return 'No registrada'
  const valor = new Date(fecha)
  return Number.isNaN(valor.getTime())
    ? 'No registrada'
    : new Intl.DateTimeFormat('es-EC', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'America/Guayaquil',
    }).format(valor)
}

function DatoSolicitud({ etiqueta, children }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{etiqueta}</dt>
      <dd className="mt-1 break-words text-sm font-semibold text-polirent-deep dark:text-slate-100">{children ?? '—'}</dd>
    </div>
  )
}

export default function AdminSolicitudDetalle() {
  const { id } = useParams()
  const { cargando, error, prestamos } = useDashboardAdmin()
  const prestamo = prestamos.find((item) => item._id === id)

  if (cargando) {
    return (
      <div className="space-y-4 motion-safe:animate-aparecer">
        <Esqueleto className="h-10" />
        <Esqueleto className="h-72" />
      </div>
    )
  }

  if (!prestamo) {
    return (
      <div className="space-y-4">
        <Alerta>{error || 'No encontramos esta solicitud de préstamo.'}</Alerta>
        <Link to="/admin/solicitudes" className="text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
          Volver a solicitudes
        </Link>
      </div>
    )
  }

  const recurso = prestamo.recurso ?? {}
  const docente = prestamo.docenteReferencia

  return (
    <div className="space-y-4 motion-safe:animate-aparecer">
      <nav aria-label="Ruta de navegación" className="text-sm">
        <Link to="/admin/solicitudes" className="font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
          Solicitudes de préstamo
        </Link>
        <span className="px-2 text-slate-400" aria-hidden="true">/</span>
        <span className="font-semibold text-slate-600 dark:text-slate-300" aria-current="page">Detalle</span>
      </nav>

      <header>
        <h1 className={tituloPaginaAdmin}>Detalle de la solicitud</h1>
        <p className={subtituloPaginaAdmin}>Este módulo te permite consultar la información del préstamo y de la persona solicitante.</p>
      </header>

      <article className={`${tarjetaAdmin} overflow-hidden`}>
        <header className="flex flex-col gap-4 border-b border-polirent-cyan/20 p-5 sm:flex-row sm:items-center dark:border-polirent-cyan/15">
          <ImagenRecurso recurso={recurso} tamanoIcono={34} className="h-24 w-32 shrink-0 rounded-xl" />
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-polirent-cyan dark:text-polirent-cyan">
              {recurso.nombre ?? 'Recurso eliminado'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{nombreUsuario(prestamo.usuario)}</p>
            <EtiquetaPrestamo estado={prestamo.estado} className="mt-3" />
          </div>
        </header>

        <section aria-labelledby="titulo-informacion-estudiante" className="p-5 sm:p-6">
          <h3 id="titulo-informacion-estudiante" className={tituloSeccionAdmin}>Información del estudiante</h3>
          <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            <DatoSolicitud etiqueta="Estudiante">{nombreUsuario(prestamo.usuario)}</DatoSolicitud>
            <DatoSolicitud etiqueta="Correo">{prestamo.usuario?.correo ?? 'No disponible'}</DatoSolicitud>
            <DatoSolicitud etiqueta="Cédula">{prestamo.usuario?.cedula ?? 'No disponible'}</DatoSolicitud>
          </dl>
        </section>

        <hr className="mx-5 border-polirent-cyan/20 sm:mx-6 dark:border-polirent-cyan/15" />

        <section aria-labelledby="titulo-informacion-solicitud" className="p-5 sm:p-6">
          <h3 id="titulo-informacion-solicitud" className={tituloSeccionAdmin}>Información del préstamo</h3>
          <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            <DatoSolicitud etiqueta="Código de solicitud">{prestamo._id}</DatoSolicitud>
            <DatoSolicitud etiqueta="Recurso">{recurso.nombre ?? 'Recurso eliminado'}</DatoSolicitud>
            <DatoSolicitud etiqueta="Categoría">{recurso.categoria ?? 'No disponible'}</DatoSolicitud>
            <DatoSolicitud etiqueta="Fecha de solicitud">{formatearFechaHora(prestamo.createdAt)}</DatoSolicitud>
            <DatoSolicitud etiqueta="Cantidad">{prestamo.cantidad ?? 1}</DatoSolicitud>
            <DatoSolicitud etiqueta="Retiro programado">
              {formatearFechaHora(prestamo.fechaRetiroProgramada ?? prestamo.fechaEntregaProgramada)}
            </DatoSolicitud>
            <DatoSolicitud etiqueta="Devolución programada">
              {formatearFechaHora(prestamo.fechaDevolucionProgramada ?? prestamo.fechaDevolucion)}
            </DatoSolicitud>
            <DatoSolicitud etiqueta="Motivo del préstamo">{prestamo.motivoPrestamo ?? prestamo.motivo}</DatoSolicitud>
            {docente && (
              <>
                <DatoSolicitud etiqueta="Docente de referencia">{docente.nombre}</DatoSolicitud>
                <DatoSolicitud etiqueta="Correo del docente">{docente.correo}</DatoSolicitud>
                {docente.telefono && <DatoSolicitud etiqueta="Teléfono del docente">{docente.telefono}</DatoSolicitud>}
              </>
            )}
            {prestamo.estado === 'rechazado' && (
              <DatoSolicitud etiqueta="Motivo del rechazo">{prestamo.motivoRechazo ?? 'Sin detalle'}</DatoSolicitud>
            )}
            {prestamo.estado === 'cancelado' && (
              <>
                <DatoSolicitud etiqueta="Motivo de cancelación">{prestamo.motivoCancelacion ?? 'Sin detalle'}</DatoSolicitud>
                <DatoSolicitud etiqueta="Cancelado el">{formatearFechaHora(prestamo.canceladoEn)}</DatoSolicitud>
              </>
            )}
          </dl>
        </section>
      </article>
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\AdminSolicitudDetalle.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminSolicitudDetalle from './AdminSolicitudDetalle.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'

vi.mock('../../hooks/useDashboardAdmin.js', () => ({ default: vi.fn() }))

const prestamo = {
  _id: '64b0000000000000000000a2',
  estado: 'pendiente',
  usuario: { nombres: 'Ana', apellidos: 'Pérez', correo: 'ana@epn.edu.ec', cedula: '1720000000' },
  recurso: { _id: 'r1', nombre: 'Laptop', categoria: 'tecnico' },
  cantidad: 2,
  createdAt: '2026-09-10T09:00:00Z',
  fechaRetiroProgramada: '2026-09-12T14:00:00Z',
  fechaDevolucionProgramada: '2026-09-15T23:00:00Z',
  motivoPrestamo: 'Proyecto académico',
  docenteReferencia: { nombre: 'María López', correo: 'maria@epn.edu.ec' },
}

beforeEach(() => {
  vi.clearAllMocks()
  useDashboardAdmin.mockReturnValue({ cargando: false, error: '', prestamos: [prestamo] })
})

describe('Detalle administrativo de solicitud', () => {
  test('separa la información del estudiante de los datos del préstamo', () => {
    render(
      <MemoryRouter initialEntries={['/admin/solicitudes/64b0000000000000000000a2']}>
        <Routes>
          <Route path="/admin/solicitudes/:id" element={<AdminSolicitudDetalle />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Detalle de la solicitud' })).toBeInTheDocument()
    const estudiante = screen.getByRole('region', { name: 'Información del estudiante' })
    const informacionPrestamo = screen.getByRole('region', { name: 'Información del préstamo' })
    const separador = screen.getByRole('separator')

    expect(estudiante).toHaveTextContent('ana@epn.edu.ec')
    expect(estudiante).toHaveTextContent('1720000000')
    expect(estudiante).not.toHaveTextContent('Proyecto académico')
    expect(informacionPrestamo).toHaveTextContent('Proyecto académico')
    expect(informacionPrestamo).toHaveTextContent('María López')
    expect(informacionPrestamo).toHaveTextContent('2')
    expect(estudiante.compareDocumentPosition(separador) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(separador.compareDocumentPosition(informacionPrestamo) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Solicitudes de préstamo' })).toHaveAttribute('href', '/admin/solicitudes')
  })

  test('informa si la solicitud no existe', () => {
    useDashboardAdmin.mockReturnValue({ cargando: false, error: '', prestamos: [] })
    render(
      <MemoryRouter initialEntries={['/admin/solicitudes/no-existe']}>
        <Routes>
          <Route path="/admin/solicitudes/:id" element={<AdminSolicitudDetalle />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByText('No encontramos esta solicitud de préstamo.')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\admin\AdminSolicitudes.jsx
================================================

import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  cabeceraTablaAdmin,
  Esqueleto,
  tarjetaAdmin,
  subtituloPaginaAdmin,
  tituloPaginaAdmin,
  tituloSeccionAdmin,
} from '../../components/dashboard/comunes.jsx'
import DialogoRechazo from '../../components/admin/DialogoRechazo.jsx'
import FiltrosTablaAdmin from '../../components/admin/FiltrosTablaAdmin.jsx'
import Icon from '../../components/Icon.jsx'
import EtiquetaPrestamo from '../../components/prestamos/EtiquetaPrestamo.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import { aprobarPrestamo } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import { buscarCategoria } from '../../utils/recursos.jsx'
import { ESTADOS_PRESTAMO, filtrarPrestamosAdmin, formatearFechaHora } from '../../utils/prestamos.js'

const ESTADOS_FILTRO_SOLICITUDES = ESTADOS_PRESTAMO
  .filter((estado) => estado.valor !== 'devuelto')
  .map((estado) => estado.valor === 'pendiente' ? { ...estado, etiqueta: 'Pendiente' } : estado)

const accion =
  'grid h-9 w-9 place-items-center rounded-lg text-polirent-deep/80 transition-colors hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-polirent-cyan disabled:cursor-not-allowed disabled:opacity-40 dark:text-polirent-cyan/80 dark:hover:text-white'

export default function AdminSolicitudes() {
  const { cargando, error, prestamos, recargar } = useDashboardAdmin()
  const [procesando, setProcesando] = useState(false)
  const [aRechazar, setARechazar] = useState(null)
  const [aviso, setAviso] = useState({ tipo: '', texto: '' })
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('')
  const cerrarRechazo = useCallback(() => setARechazar(null), [])

  const aprobar = async (prestamo) => {
    setProcesando(true)
    setAviso({ tipo: '', texto: '' })
    try {
      const respuesta = await aprobarPrestamo(prestamo._id)
      setAviso({ tipo: 'exito', texto: respuesta.msg })
      recargar()
    } catch (e) {
      setAviso({ tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setProcesando(false)
    }
  }

  const onRechazo = ({ tipo, texto }) => {
    setAviso({ tipo, texto })
    if (tipo === 'exito') recargar()
  }

  const solicitudes = filtrarPrestamosAdmin(
    [...prestamos].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    { busqueda, estado },
  )

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <div>
        <h1 className={tituloPaginaAdmin}>Solicitudes de préstamo</h1>
        <p className={subtituloPaginaAdmin}>Este módulo te permite revisar y gestionar las solicitudes registradas.</p>
      </div>

      {aviso.texto && (
        <p
          role={aviso.tipo === 'error' ? 'alert' : 'status'}
          className={`rounded-xl px-4 py-3 text-sm ${
            aviso.tipo === 'error'
              ? 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300'
              : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
          }`}
        >
          {aviso.texto}
        </p>
      )}
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">{error}</p>}

      <FiltrosTablaAdmin
        busqueda={busqueda}
        onBusqueda={setBusqueda}
        estado={estado}
        onEstado={setEstado}
        estados={ESTADOS_FILTRO_SOLICITUDES}
        etiquetaBusqueda="Buscar estudiante o recurso..."
      />

      <section aria-labelledby="titulo-solicitudes-admin" className={`${tarjetaAdmin} overflow-hidden`}>
        <div className="border-b border-polirent-cyan/20 p-5 dark:border-polirent-cyan/15">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="titulo-solicitudes-admin" className={tituloSeccionAdmin}>Solicitudes registradas</h2>
            {!cargando && <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{solicitudes.length} resultados</span>}
          </div>
        </div>

        <div
          className="scroll-tabla max-h-[70vh] overflow-y-auto overflow-x-hidden"
          role="region"
          aria-label="Tabla de solicitudes de préstamo"
          tabIndex={0}
        >
          <div className="scroll-progreso sticky top-0 z-20 -mb-[3px] h-[3px] bg-polirent-cyan" aria-hidden="true" />
          <table className="w-full table-fixed text-left text-sm">
            <thead className={`sticky top-[3px] z-10 text-xs font-bold ${cabeceraTablaAdmin}`}>
              <tr>
                {['ID', 'Usuario', 'Recurso', 'Tipo', 'Fecha solicitud', 'Estado'].map((columna) => (
                  <th key={columna} scope="col" className={`break-words px-2 py-3 sm:px-3 ${['Tipo', 'Estado'].includes(columna) ? 'text-center' : ''} ${columna === 'Tipo' ? 'hidden 2xl:table-cell' : ''}`}>
                    {columna}
                  </th>
                ))}
                <th scope="col" className="px-3 py-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-polirent-cyan/10 dark:divide-polirent-cyan/10">
              {cargando && Array.from({ length: 4 }, (_, indice) => (
                <tr key={indice}>
                  <td colSpan="7" className="px-3 py-2"><Esqueleto className="h-9" /></td>
                </tr>
              ))}
              {!cargando && !error && solicitudes.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-4 py-8 text-center text-slate-500 dark:text-slate-400">
                    {busqueda || estado ? 'No hay solicitudes que coincidan con los filtros.' : 'Aún no hay solicitudes de préstamo.'}
                  </td>
                </tr>
              )}
              {!cargando && !error && solicitudes.map((prestamo, indice) => {
                const usuario = [prestamo.usuario?.nombres?.split(' ')[0], prestamo.usuario?.apellidos?.split(' ')[0]].filter(Boolean).join(' ') || '—'
                const recurso = prestamo.recurso?.nombre ?? 'Recurso eliminado'
                const pendiente = prestamo.estado === 'pendiente'
                return (
                  <tr key={prestamo._id} className="text-slate-700 dark:text-slate-200">
                    <td className="px-2 py-3 font-mono text-xs text-slate-500 sm:px-3 dark:text-slate-400">{indice + 1}</td>
                    <td className="break-words px-2 py-3 font-semibold text-polirent-deep sm:px-3 dark:text-white">{usuario}</td>
                    <td className="break-words px-2 py-3 sm:px-3" title={recurso}>{recurso}</td>
                    <td className="hidden break-words px-3 py-3 text-center 2xl:table-cell">{prestamo.recurso ? buscarCategoria(prestamo.recurso.categoria).etiqueta : '—'}</td>
                    <td className="break-words px-2 py-3 sm:px-3">{formatearFechaHora(prestamo.createdAt)}</td>
                    <td className="break-words px-2 py-3 text-center sm:px-3"><EtiquetaPrestamo estado={prestamo.estado} /></td>
                    <td className="px-2 py-3 sm:px-3">
                      <div className="flex flex-wrap justify-center gap-1">
                        {pendiente && (
                          <>
                            <button
                              type="button"
                              onClick={() => aprobar(prestamo)}
                              disabled={procesando}
                              aria-label={`Aprobar solicitud de ${usuario} para ${recurso}`}
                              title="Aprobar"
                              className={accion}
                            >
                              <Icon size={18}>{iconos.check}</Icon>
                            </button>
                            <button
                              type="button"
                              onClick={() => setARechazar(prestamo)}
                              disabled={procesando}
                              aria-label={`Rechazar solicitud de ${usuario} para ${recurso}`}
                              title="Rechazar"
                              className={accion}
                            >
                              <Icon size={18}>{iconos.cerrar}</Icon>
                            </button>
                          </>
                        )}
                        <Link
                          to={`/admin/solicitudes/${prestamo._id}`}
                          aria-label={`Ver solicitud de préstamo de ${recurso}`}
                          title="Ver solicitud"
                          className={accion}
                        >
                          <Icon size={18}>{iconos.ojo}</Icon>
                        </Link>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <DialogoRechazo prestamo={aRechazar} onCerrar={cerrarRechazo} onResultado={onRechazo} />
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\AdminSolicitudes.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AdminSolicitudes from './AdminSolicitudes.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import { aprobarPrestamo } from '../../services/prestamoService.js'

vi.mock('../../hooks/useDashboardAdmin.js', () => ({ default: vi.fn() }))
vi.mock('../../services/prestamoService.js', () => ({ aprobarPrestamo: vi.fn() }))

const prestamos = [
  {
    _id: '64b0000000000000000000a2',
    estado: 'entregado',
    usuario: { nombres: 'Carlos', apellidos: 'Méndez' },
    recurso: { _id: 'r1', nombre: 'Laptop', categoria: 'tecnico' },
    createdAt: '2026-09-10T09:00:00Z',
  },
  {
    _id: '64b0000000000000000000a1',
    estado: 'pendiente',
    usuario: { nombres: 'Ana', apellidos: 'Pérez' },
    recurso: { _id: 'r2', nombre: 'Libro de cálculo', categoria: 'academico' },
    createdAt: '2026-09-12T10:24:00Z',
  },
]
const recargar = vi.fn()

const renderAdminSolicitudes = () => render(
  <MemoryRouter>
    <AdminSolicitudes />
  </MemoryRouter>,
)

beforeEach(() => {
  vi.clearAllMocks()
  useDashboardAdmin.mockReturnValue({ cargando: false, error: '', prestamos, recargar })
  aprobarPrestamo.mockResolvedValue({ msg: 'Solicitud aprobada correctamente' })
})

describe('Solicitudes de préstamo del administrador', () => {
  test('muestra el estado Pendiente en el filtro y omite Devuelto', () => {
    renderAdminSolicitudes()

    expect(screen.getByRole('heading', { name: 'Solicitudes de préstamo' })).toHaveClass('text-polirent-cyan', 'dark:text-polirent-cyan')
    const region = screen.getByRole('region', { name: 'Tabla de solicitudes de préstamo' })
    expect(region).toHaveAttribute('tabindex', '0')
    expect(region).toHaveClass('max-h-[70vh]', 'overflow-y-auto', 'overflow-x-hidden', 'scroll-tabla')

    const elementoTabla = screen.getByRole('table')
    expect(elementoTabla).toHaveClass('table-fixed')
    const tabla = within(elementoTabla)
    for (const columna of ['ID', 'Usuario', 'Recurso', 'Tipo', 'Fecha solicitud', 'Estado', 'Acciones']) {
      expect(tabla.getByRole('columnheader', { name: columna })).toBeInTheDocument()
    }
    expect(tabla.getByRole('columnheader', { name: 'ID' })).not.toHaveClass('hidden')
    expect(tabla.getByRole('columnheader', { name: 'Estado' })).toHaveClass('text-center')
    expect(tabla.getByRole('columnheader', { name: 'Acciones' })).toHaveClass('text-center')
    const filtroEstado = within(screen.getByRole('combobox', { name: 'Filtrar por estado' }))
    expect(filtroEstado.getByRole('option', { name: 'Pendiente' })).toHaveValue('pendiente')
    expect(filtroEstado.queryByRole('option', { name: 'En revisión' })).not.toBeInTheDocument()
    expect(filtroEstado.queryByRole('option', { name: 'Devuelto' })).not.toBeInTheDocument()

    const filas = tabla.getAllByRole('row')
    expect(filas[1]).toHaveTextContent('Ana')
    expect(within(filas[1]).getByText('En revisión')).toBeInTheDocument()
    expect(filas[1]).toHaveTextContent('Libro de cálculo')
    expect(filas[1]).toHaveTextContent('1')
    expect(filas[1].querySelector('td:nth-child(6)')).toHaveClass('text-center')
    expect(filas[2]).toHaveTextContent('Carlos')
    expect(filas[2]).toHaveTextContent('Laptop')
    const verSolicitud = tabla.getByRole('link', { name: 'Ver solicitud de préstamo de Laptop' })
    expect(verSolicitud.parentElement).toHaveClass('justify-center')
    expect(verSolicitud).toHaveAttribute('href', '/admin/solicitudes/64b0000000000000000000a2')
    for (const accion of [
      verSolicitud,
      tabla.getByRole('button', { name: 'Aprobar solicitud de Ana Pérez para Libro de cálculo' }),
      tabla.getByRole('button', { name: 'Rechazar solicitud de Ana Pérez para Libro de cálculo' }),
    ]) {
      expect(accion).toHaveClass('h-9', 'w-9', 'text-polirent-deep/80', 'hover:bg-polirent-cyan/10')
      expect(accion.querySelector('svg')).toHaveAttribute('stroke-width', '2')
    }
  })

  test('permite aprobar una solicitud pendiente', async () => {
    const user = userEvent.setup()
    renderAdminSolicitudes()

    await user.click(screen.getByRole('button', { name: 'Aprobar solicitud de Ana Pérez para Libro de cálculo' }))

    expect(aprobarPrestamo).toHaveBeenCalledWith('64b0000000000000000000a1')
    expect(await screen.findByRole('status')).toHaveTextContent('Solicitud aprobada correctamente')
    expect(recargar).toHaveBeenCalledOnce()
  })

  test('mantiene el acceso al detalle si el recurso ya no existe', () => {
    useDashboardAdmin.mockReturnValue({
      cargando: false,
      error: '',
      prestamos: [{ _id: 'solicitud-sin-recurso', estado: 'cancelado', recurso: null }],
      recargar,
    })
    renderAdminSolicitudes()

    expect(screen.getByRole('link', { name: 'Ver solicitud de préstamo de Recurso eliminado' }))
      .toHaveAttribute('href', '/admin/solicitudes/solicitud-sin-recurso')
  })

  test('busca por estudiante o recurso sin distinguir tildes y filtra por estado', async () => {
    const user = userEvent.setup()
    renderAdminSolicitudes()
    const tabla = within(screen.getByRole('table'))

    await user.type(screen.getByRole('searchbox', { name: 'Buscar estudiante o recurso...' }), 'calculo')

    expect(tabla.getByText('Libro de cálculo')).toBeInTheDocument()
    expect(tabla.queryByText('Laptop')).not.toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox', { name: 'Buscar estudiante o recurso...' }))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'entregado')

    expect(tabla.getByText('Laptop')).toBeInTheDocument()
    expect(tabla.queryByText('Libro de cálculo')).not.toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\admin\DashboardAdmin.jsx
================================================

import { useCallback, useState } from 'react'
import Alerta from '../../components/Alerta.jsx'
import BienvenidaAdmin from '../../components/admin/BienvenidaAdmin.jsx'
import SolicitudesRecientes from '../../components/admin/SolicitudesRecientes.jsx'
import GraficoCategorias from '../../components/admin/GraficoCategorias.jsx'
import GraficoSolicitudes from '../../components/admin/GraficoSolicitudes.jsx'
import ResumenInventario from '../../components/admin/ResumenInventario.jsx'
import UltimasActividades from '../../components/admin/UltimasActividades.jsx'
import DialogoRechazo from '../../components/admin/DialogoRechazo.jsx'
import { TarjetaResumen } from '../../components/dashboard/Resumen.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import useDashboardAdmin from '../../hooks/useDashboardAdmin.js'
import { aprobarPrestamo } from '../../services/prestamoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import { useAuthStore } from '../../store/authStore.js'
import { inventarioPorCategoria, ultimasActividades } from '../../utils/estadisticas.js'

/* ---------- Panel principal del administrador (HU-003) ---------- */
export default function DashboardAdmin() {
  const usuario = useAuthStore((state) => state.usuario)
  const {
    cargando,
    error,
    errorMetricas,
    prestamos,
    recursos,
    ahora,
    recargar,
  } = useDashboardAdmin()
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: '' })
  const [aprobando, setAprobando] = useState(false)
  const [aRechazar, setARechazar] = useState(null)
  const cerrarRechazo = useCallback(() => setARechazar(null), [])

  const inventario = inventarioPorCategoria(recursos)
  const pendientes = prestamos.filter((p) => p.estado === 'pendiente').length
  const activos = prestamos.filter((p) => p.estado === 'entregado').length

  const aprobar = async (prestamo) => {
    setAprobando(true)
    try {
      const respuesta = await aprobarPrestamo(prestamo._id)
      setAviso({ tipo: 'exito', texto: respuesta.msg })
      recargar()
    } catch (e) {
      setAviso({ tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setAprobando(false)
    }
  }

  const onRechazo = ({ tipo, texto }) => {
    setAviso({ tipo, texto })
    if (tipo === 'exito') recargar()
  }

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <BienvenidaAdmin usuario={usuario} />

      <Alerta tipo={aviso.tipo}>{aviso.texto}</Alerta>
      <Alerta>{error}</Alerta>
      <Alerta>{errorMetricas}</Alerta>

      <section aria-label="Resumen" className="grid gap-4 sm:grid-cols-3">
        <TarjetaResumen
          titulo="Total de Recursos"
          valor={recursos.length}
          detalle="en inventario"
          icono={iconos.recursos}
          tono="bg-polirent-deep text-white shadow-polirent-deep/30"
          tema="admin"
          cargando={cargando}
        />
        <TarjetaResumen
          titulo="Préstamos activos"
          valor={activos}
          detalle="recursos en uso"
          icono={iconos.bolsa}
          tono="bg-polirent-cyan text-polirent-deep shadow-polirent-cyan/30"
          tema="admin"
          cargando={cargando}
        />
        <TarjetaResumen
          titulo="Solicitudes pendientes"
          valor={pendientes}
          detalle="requieren revisión"
          icono={iconos.solicitudes}
          tono="bg-polirent-pink text-polirent-deep shadow-polirent-pink/30"
          tema="admin"
          cargando={cargando}
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-12">
        <div className="min-w-0 space-y-6 xl:col-span-8">
          <SolicitudesRecientes prestamos={prestamos} cargando={cargando} procesando={aprobando} onAprobar={aprobar} onRechazar={setARechazar} />
          <div className="grid gap-6 2xl:grid-cols-2 [&>*]:min-w-0">
            <ResumenInventario inventario={inventario} cargando={cargando} />
            <UltimasActividades actividades={ultimasActividades(prestamos, recursos)} ahora={ahora} cargando={cargando} />
          </div>
        </div>
        <div className="min-w-0 space-y-6 xl:col-span-4">
          <GraficoCategorias inventario={inventario} cargando={cargando} />
          <GraficoSolicitudes prestamos={prestamos} ahora={ahora} cargando={cargando} />
        </div>
      </div>

      <DialogoRechazo prestamo={aRechazar} onCerrar={cerrarRechazo} onResultado={onRechazo} />
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\dashboardAdmin.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import DashboardAdmin from './DashboardAdmin.jsx'
import AppLayout from '../../components/layout/AppLayout.jsx'
import RutaProtegida from '../../components/routes/RutaProtegida.jsx'
import { useAuthStore } from '../../store/authStore.js'
import * as prestamoService from '../../services/prestamoService.js'
import * as recursoService from '../../services/recursoService.js'
import { generarReporteCSV } from '../../utils/reporte.js'

vi.mock('../../services/prestamoService.js', () => ({
  listarPrestamos: vi.fn(),
  aprobarPrestamo: vi.fn(),
  rechazarPrestamo: vi.fn(),
}))
vi.mock('../../services/recursoService.js', () => ({ listarRecursos: vi.fn() }))
vi.mock('../../services/notificacionService.js', () => ({
  listarNotificaciones: vi.fn().mockResolvedValue({ notificaciones: [] }),
  marcarNotificacionLeida: vi.fn(),
  marcarTodasNotificacionesLeidas: vi.fn(),
}))
vi.mock('../../components/recomendaciones/AsistenteFlotante.jsx', () => ({ default: () => null }))

const admin = { id: '9', nombres: 'Ana', apellidos: 'Torres', rol: 'administrador' }

const RECURSOS = [
  { _id: 'r1', nombre: 'Laptop Dell Inspiron 15', categoria: 'tecnico', estado: 'prestado', createdAt: '2026-09-01T10:00:00Z' },
  { _id: 'r2', nombre: 'Multímetro digital', categoria: 'tecnico', estado: 'disponible', createdAt: '2026-09-02T10:00:00Z' },
  { _id: 'r3', nombre: 'Libro de cálculo', categoria: 'academico', estado: 'disponible', createdAt: '2026-09-03T10:00:00Z' },
]

const carlos = { nombres: 'Carlos', apellidos: 'Méndez', correo: 'carlos.mendez@epn.edu.ec' }
const PRESTAMOS = [
  { _id: '64b0000000000000000000a1', estado: 'pendiente', usuario: carlos, recurso: RECURSOS[1], createdAt: '2026-09-12T10:24:00Z', updatedAt: '2026-09-12T10:24:00Z' },
  { _id: '64b0000000000000000000a2', estado: 'entregado', usuario: carlos, recurso: RECURSOS[0], createdAt: '2026-09-10T09:00:00Z', updatedAt: '2026-09-11T09:00:00Z' },
]

const renderAdmin = (ruta = '/admin') =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/" element={<p>Landing</p>} />
        <Route path="/login" element={<p>Login</p>} />
        <Route element={<AppLayout />}>
          <Route element={<RutaProtegida roles={['administrador']} />}>
            <Route path="/admin" element={<DashboardAdmin />} />
          </Route>
        </Route>
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario: admin })
  prestamoService.listarPrestamos.mockResolvedValue({ total: PRESTAMOS.length, prestamos: PRESTAMOS })
  recursoService.listarRecursos.mockResolvedValue({ total: RECURSOS.length, recursos: RECURSOS })
})

describe('Dashboard del administrador (HU-003)', () => {
  test('un estudiante no puede entrar', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario: { ...admin, rol: 'estudiante' } })
    renderAdmin()
    expect(screen.getByText('Landing')).toBeInTheDocument()
  })

  test('muestra cifras, solicitudes recientes e inventario con datos del backend', async () => {
    renderAdmin()

    expect(screen.getByRole('heading', { level: 1, name: '¡Hola, Ana!' })).toBeInTheDocument()
    const solicitudes = within(screen.getByRole('region', { name: 'Solicitudes recientes' }))
    expect(await solicitudes.findByText('Multímetro digital')).toBeInTheDocument()
    expect(solicitudes.getByText('#SR-00A1')).toBeInTheDocument()
    expect(solicitudes.getByRole('columnheader', { name: 'Estado' })).toHaveClass('text-center')
    expect(solicitudes.getByRole('columnheader', { name: 'Acciones' })).toHaveClass('text-center')
    expect(solicitudes.getByRole('columnheader', { name: 'Tipo' })).toHaveClass('text-center')
    for (const accion of [
      solicitudes.getByRole('button', { name: 'Aprobar solicitud de Carlos Méndez para Multímetro digital' }),
      solicitudes.getByRole('button', { name: 'Rechazar solicitud de Carlos Méndez para Multímetro digital' }),
      solicitudes.getByRole('link', { name: 'Ver Multímetro digital' }),
    ]) {
      expect(accion).toHaveClass('h-9', 'w-9', 'text-polirent-deep/80', 'hover:bg-polirent-cyan/10')
      expect(accion.querySelector('svg')).toHaveAttribute('stroke-width', '2')
    }

    expect(screen.queryByRole('region', { name: 'Accesos rápidos' })).not.toBeInTheDocument()

    const resumen = within(screen.getByRole('region', { name: 'Resumen' }))
    const tarjetaTotal = resumen.getByText('Total de Recursos').closest('article')
    expect(tarjetaTotal).toHaveTextContent('3')
    expect(tarjetaTotal).toHaveClass('bg-polirent-surface', 'ring-polirent-cyan/25', 'dark:bg-slate-900')
    expect(tarjetaTotal.querySelector('p.mt-1')).toHaveClass('text-polirent-deep', 'dark:text-polirent-lime', 'tabular-nums')
    expect(resumen.getByText('Préstamos activos').closest('article')).toHaveTextContent('1')
    expect(resumen.getByText('Solicitudes pendientes').closest('article')).toHaveTextContent('1')
    expect(screen.queryByText('Usuarios registrados')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Reporte rápido' })).not.toBeInTheDocument()

    const tecnicos = within(screen.getByRole('region', { name: 'Resumen de inventario' })).getByText('Técnicos').closest('tr')
    // total 2, disponibles 1, en uso 1
    expect(within(tecnicos).getAllByText(/^\d+$/).map((c) => c.textContent)).toEqual(['2', '1', '1'])
  })

  test('aprueba una solicitud pendiente', async () => {
    prestamoService.aprobarPrestamo.mockResolvedValue({ msg: 'Solicitud aprobada correctamente' })
    renderAdmin()

    await userEvent.click(await screen.findByRole('button', { name: /Aprobar solicitud de Carlos Méndez/ }))
    expect(prestamoService.aprobarPrestamo).toHaveBeenCalledWith('64b0000000000000000000a1')
    expect(await screen.findByText('Solicitud aprobada correctamente')).toBeInTheDocument()
    expect(prestamoService.listarPrestamos).toHaveBeenCalledTimes(2)
  })

  test('rechaza una solicitud con motivo', async () => {
    prestamoService.rechazarPrestamo.mockResolvedValue({ msg: 'Solicitud rechazada correctamente' })
    renderAdmin()

    await userEvent.click(await screen.findByRole('button', { name: /Rechazar solicitud de Carlos Méndez/ }))
    const dialogo = within(screen.getByRole('alertdialog'))
    const motivo = 'El recurso no está disponible para esta solicitud'
    await userEvent.type(dialogo.getByLabelText(/Motivo/), motivo)
    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, rechazar' }))

    expect(prestamoService.rechazarPrestamo).toHaveBeenCalledWith('64b0000000000000000000a1', motivo)
    expect(await screen.findByText('Solicitud rechazada correctamente')).toBeInTheDocument()
  })

  test('la barra lateral mantiene los accesos funcionales del administrador', async () => {
    renderAdmin()
    const navegacion = within(screen.getByRole('navigation', { name: 'Principal' }))

    expect(navegacion.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page')
    expect(navegacion.getByRole('link', { name: 'Recursos y usuarios' })).toHaveAttribute('href', '/admin/recursos')
    for (const titulo of ['Gestión de Recursos', 'Solicitudes', 'Reportes', 'Cuenta']) {
      expect(navegacion.queryByText(titulo)).not.toBeInTheDocument()
    }
    expect(navegacion.getByRole('link', { name: 'Penalizaciones' })).toHaveAttribute('href', '/admin/penalizaciones')
    expect(navegacion.queryByRole('link', { name: 'Categorías' })).not.toBeInTheDocument()
    expect(navegacion.queryByRole('link', { name: 'Configuración' })).not.toBeInTheDocument()
    expect((await screen.findAllByText('Multímetro digital')).length).toBeGreaterThan(0)
    expect(screen.queryByRole('table', { name: 'Listado completo de penalizaciones registradas' })).not.toBeInTheDocument()
  })
})

describe('Reporte CSV', () => {
  test('incluye solicitudes e inventario con separador ; y BOM', () => {
    const csv = generarReporteCSV(PRESTAMOS, RECURSOS)
    expect(csv.startsWith('﻿')).toBe(true)
    expect(csv).toContain('SOLICITUDES DE PRÉSTAMO')
    expect(csv).toContain('#SR-00A1;Carlos Méndez;carlos.mendez@epn.edu.ec;Multímetro digital;Técnico;En revisión')
    expect(csv).toContain('INVENTARIO DE RECURSOS')
    expect(csv).toContain('Libro de cálculo;Académico;Disponible')
  })
})


================================================

ARCHIVO: src\pages\admin\FormularioRecurso.jsx
================================================

import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import Icon from '../../components/Icon.jsx'
import IndicadorPasos from '../../components/IndicadorPasos.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import { btnSecondary, icons, inputClass, selectClass } from '../../components/auth/authStyles.jsx'
import {
  botonAdmin,
  subtituloPaginaAdmin,
  tarjetaAdmin,
  tituloPaginaAdmin,
} from '../../components/dashboard/comunes.jsx'
import { actualizarRecurso, crearRecurso, obtenerRecurso } from '../../services/recursoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import {
  CATEGORIAS,
  ESTADOS,
  normalizarEtiquetasRecurso,
  TIPOS_IMAGEN,
  validarDescripcionRecurso,
  validarEtiquetasRecurso,
  validarImagen,
  validarNombreRecurso,
  validarPrecioRecurso,
} from '../../utils/recursos.jsx'
import { regla } from '../../utils/validaciones.js'

const VACIO = {
  nombre: '',
  categoria: '',
  estado: 'disponible',
  descripcion: '',
  cantidad: 1,
  precio: '',
  etiquetas: '',
  imagen: null,
}
const MAX_DESCRIPCION = 500
const PASOS_RECURSO = ['Datos básicos', 'Inventario', 'Detalles', 'Imagen']
const CAMPOS_POR_PASO = [
  ['nombre', 'categoria'],
  ['cantidad'],
  ['descripcion', 'precio', 'etiquetas'],
  ['imagen'],
]
const btnGuardar = `${botonAdmin} w-full sm:w-auto`
const etiqueta = 'mb-1.5 block text-sm font-semibold text-polirent-deep dark:text-slate-100'
const errorTexto = 'mt-1.5 text-xs font-medium text-red-600 dark:text-red-400'

/* ---------- Registrar o actualizar un recurso (HU-003) ---------- */
export default function FormularioRecurso() {
  const { id } = useParams()
  const edicion = Boolean(id)
  const navigate = useNavigate()
  const [errorServidor, setErrorServidor] = useState('')
  const [original, setOriginal] = useState(null)
  const [quitarImagen, setQuitarImagen] = useState(false)
  const [paso, setPaso] = useState(1)
  const dialogoRef = useRef(null)
  const tituloRef = useRef(null)

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: VACIO })

  // En edición carga el recurso y llena el formulario
  useEffect(() => {
    if (!edicion) return
    obtenerRecurso(id)
      .then((r) => {
        setOriginal(r)
        reset({
          nombre: r.nombre,
          categoria: r.categoria,
          estado: r.estado,
          descripcion: r.descripcion ?? '',
          cantidad: r.cantidad ?? 1,
          precio: Number(r.precio) > 0 ? String(r.precio) : '',
          etiquetas: normalizarEtiquetasRecurso(r.etiquetas ?? []).join(', '),
          imagen: null,
        })
      })
      .catch((e) => setErrorServidor(obtenerMensajeError(e)))
  }, [edicion, id, reset])

  const [imagenes, descripcion = '', categoriaElegida, etiquetas = '', nombre = ''] = useWatch({
    control,
    name: ['imagen', 'descripcion', 'categoria', 'etiquetas', 'nombre'],
  })
  const archivo = imagenes?.[0]
  // URL temporal para previsualizar el archivo elegido; se libera al cambiarlo o salir
  const vistaPrevia = useMemo(
    () => (archivo && !validarImagen(archivo) ? URL.createObjectURL(archivo) : ''),
    [archivo],
  )
  useEffect(() => () => vistaPrevia && URL.revokeObjectURL(vistaPrevia), [vistaPrevia])

  const onSubmit = async (form) => {
    setErrorServidor('')
    const datos = {
      nombre: form.nombre.trim(),
      categoria: form.categoria,
      estado: edicion ? form.estado : 'disponible',
      descripcion: form.descripcion.trim(),
      cantidad: Number(form.cantidad),
      precio: form.precio === '' ? undefined : Number(form.precio),
      etiquetas: normalizarEtiquetasRecurso(form.etiquetas),
      imagen: form.imagen?.[0],
      // una cadena vacía le indica al backend que quite la imagen actual
      ...(quitarImagen && !form.imagen?.[0] && { imagen: '' }),
    }
    try {
      const respuesta = edicion ? await actualizarRecurso(id, datos) : await crearRecurso(datos)
      navigate('/admin/recursos', { state: { mensaje: respuesta.msg } })
    } catch (e) {
      setErrorServidor(obtenerMensajeError(e))
    }
  }

  const cargandoEdicion = edicion && !original && !errorServidor
  const imagenActual = !quitarImagen && original?.imagen

  useEffect(() => {
    tituloRef.current?.focus()
  }, [])

  const cerrarFormulario = () => {
    if (!isSubmitting) navigate('/admin/recursos')
  }

  const avanzarPaso = async () => {
    if (await trigger(CAMPOS_POR_PASO[paso - 1])) setPaso((actual) => actual + 1)
  }

  const manejarTeclasDialogo = (evento) => {
    if (evento.key === 'Escape') {
      evento.preventDefault()
      cerrarFormulario()
      return
    }
    if (evento.key !== 'Tab') return

    const elementos = [...(dialogoRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) ?? [])]
    if (!elementos.length) {
      evento.preventDefault()
      return
    }

    const primero = elementos[0]
    const ultimo = elementos[elementos.length - 1]
    if (evento.shiftKey && (document.activeElement === primero || document.activeElement === tituloRef.current)) {
      evento.preventDefault()
      ultimo.focus()
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault()
      primero.focus()
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5 lg:left-64">
      <section
        ref={dialogoRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-formulario-recurso"
        aria-describedby="descripcion-formulario-recurso"
        onKeyDown={manejarTeclasDialogo}
        className={`${tarjetaAdmin} relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto p-5 shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:p-8`}
      >
        <header className="flex flex-col gap-4 border-b border-polirent-cyan/20 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-polirent-cyan/15">
          <div>
            <h1 ref={tituloRef} tabIndex={-1} id="titulo-formulario-recurso" className={tituloPaginaAdmin}>
              {edicion ? 'Editar recurso' : 'Nuevo recurso'}
            </h1>
            <p id="descripcion-formulario-recurso" className={subtituloPaginaAdmin}>
              {edicion
                ? 'Este módulo te permite actualizar la información del recurso en el catálogo.'
                : 'Este módulo te permite registrar un recurso técnico, académico o recreativo.'}
            </p>
          </div>
        </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-busy={cargandoEdicion}
        className="grid gap-5 pt-5 sm:grid-cols-2"
      >
        <Alerta className="sm:col-span-2">{errorServidor}</Alerta>

        <div className="sm:col-span-2">
          <IndicadorPasos pasos={PASOS_RECURSO} actual={paso} />
        </div>

        <div hidden={paso !== 1} className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="nombre" className={etiqueta}>Nombre</label>
            <input
              id="nombre"
              type="text"
              maxLength={30}
              placeholder="Kit Arduino Uno"
              aria-invalid={!!errors.nombre}
              aria-describedby={errors.nombre ? 'nombre-error' : undefined}
              className={inputClass(errors.nombre, false)}
              {...register('nombre', { validate: regla(validarNombreRecurso) })}
            />
            {errors.nombre && <p id="nombre-error" className={errorTexto}>{errors.nombre.message}</p>}
            <p className="mt-1 text-right text-xs text-slate-400">{nombre.length}/30 caracteres</p>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="categoria" className={etiqueta}>Categoría</label>
            <div className="relative">
              <select
                id="categoria"
                aria-invalid={!!errors.categoria}
                aria-describedby={errors.categoria ? 'categoria-error' : undefined}
                className={`${selectClass} ${errors.categoria ? 'border-red-400' : ''}`}
                {...register('categoria', { required: 'Selecciona una categoría.' })}
              >
                <option value="" disabled>Selecciona una categoría</option>
                {CATEGORIAS.map((c) => (
                  <option key={c.valor} value={c.valor}>{c.etiqueta}</option>
                ))}
              </select>
              <Icon size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400">{icons.chevron}</Icon>
            </div>
            {errors.categoria && <p id="categoria-error" className={errorTexto}>{errors.categoria.message}</p>}
          </div>
        </div>

        <div hidden={paso !== 2} className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
          <div>
            <label htmlFor="estado-recurso" className={etiqueta}>Estado</label>
            <div className="relative">
              <select
                id="estado-recurso"
                className={`${selectClass} disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 dark:disabled:bg-slate-800/60 dark:disabled:text-slate-400`}
                disabled={!edicion}
                {...register('estado')}
              >
                {ESTADOS.filter((estado) => edicion || estado.valor === 'disponible').map((e) => (
                  <option key={e.valor} value={e.valor}>{e.etiqueta}</option>
                ))}
              </select>
              <Icon size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400">{icons.chevron}</Icon>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              {edicion ? 'Puedes cambiar el estado del recurso.' : 'Los recursos nuevos siempre se registran como disponibles.'}
            </p>
          </div>

          <div>
            <label htmlFor="cantidad-recurso" className={etiqueta}>Cantidad de unidades</label>
            <input
              id="cantidad-recurso"
              type="number"
              min={1}
              max={1000}
              step={1}
              aria-invalid={!!errors.cantidad}
              aria-describedby={errors.cantidad ? 'cantidad-recurso-error' : undefined}
              className={inputClass(errors.cantidad, false)}
              {...register('cantidad', {
                valueAsNumber: true,
                validate: regla((valor) => {
                  if (!Number.isInteger(valor) || valor < 1) return 'La cantidad debe ser al menos 1.'
                  if (valor > 1000) return 'La cantidad no debe superar las 1000 unidades.'
                  return ''
                }),
              })}
            />
            {errors.cantidad && <p id="cantidad-recurso-error" className={errorTexto}>{errors.cantidad.message}</p>}
          </div>
        </div>

        <div hidden={paso !== 3} className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="descripcion" className={etiqueta}>Descripción <span className="font-normal text-slate-400">(opcional)</span></label>
            <textarea
              id="descripcion"
              rows={4}
              maxLength={MAX_DESCRIPCION}
              placeholder="Características, accesorios incluidos, cuidados…"
              aria-invalid={!!errors.descripcion}
              aria-describedby={errors.descripcion ? 'descripcion-error' : undefined}
              className={`${selectClass} resize-y pr-3`}
              {...register('descripcion', { validate: regla(validarDescripcionRecurso) })}
            />
            {errors.descripcion && <p id="descripcion-error" className={errorTexto}>{errors.descripcion.message}</p>}
            <p className="mt-1 text-right text-xs text-slate-400">{descripcion.length}/{MAX_DESCRIPCION}</p>
          </div>

          <div>
            <label htmlFor="precio-recurso" className={etiqueta}>
              Precio de reposición por unidad{' '}
              <span className="font-normal text-slate-400">{edicion ? '(opcional)' : '(obligatorio)'}</span>
            </label>
            <input
              id="precio-recurso"
              type="number"
              min="0.01"
              max="100000"
              step="0.01"
              inputMode="decimal"
              aria-invalid={!!errors.precio}
              aria-describedby={errors.precio ? 'precio-recurso-error' : 'precio-recurso-ayuda'}
              aria-required={!edicion}
              className={inputClass(errors.precio, false)}
              {...register('precio', {
                validate: regla((valor) => {
                  if (!edicion && !String(valor ?? '').trim()) return 'El precio es obligatorio.'
                  return validarPrecioRecurso(valor)
                }),
              })}
            />
            {errors.precio ? (
              <p id="precio-recurso-error" className={errorTexto}>{errors.precio.message}</p>
            ) : (
              <p id="precio-recurso-ayuda" className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                {edicion
                  ? 'En edición, dejarlo vacío conserva el valor actual.'
                  : 'Ingresa el precio de reposición por unidad.'}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="etiquetas-recurso" className={etiqueta}>
              Etiquetas{' '}
              <span className="font-normal text-slate-400">
                ({edicion ? 'opcional' : 'obligatorias'}, separadas por comas)
              </span>
            </label>
            <input
              id="etiquetas-recurso"
              type="text"
              value={etiquetas}
              aria-invalid={!!errors.etiquetas}
              aria-describedby={errors.etiquetas ? 'etiquetas-recurso-error' : 'etiquetas-recurso-ayuda'}
              aria-required={!edicion}
              className={inputClass(errors.etiquetas, false)}
              {...register('etiquetas', {
                validate: regla((valor) => {
                  if (!edicion && !normalizarEtiquetasRecurso(valor).length) return 'Ingresa al menos una etiqueta.'
                  return validarEtiquetasRecurso(valor)
                }),
              })}
            />
            {errors.etiquetas ? (
              <p id="etiquetas-recurso-error" className={errorTexto}>{errors.etiquetas.message}</p>
            ) : (
              <p id="etiquetas-recurso-ayuda" className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                Máximo 15 etiquetas, de 2 a 30 caracteres cada una y sin repetir.
              </p>
            )}
          </div>
        </div>

        <div hidden={paso !== 4} className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <span className={etiqueta}>
              Imagen{' '}
              <span className="font-normal text-slate-400">
                ({edicion ? 'opcional' : 'obligatoria'}, JPG/PNG/WEBP, máx. 2 MB)
              </span>
            </span>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {vistaPrevia ? (
                <img src={vistaPrevia} alt="Vista previa de la nueva imagen" className="h-28 w-36 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700" />
              ) : (
                <ImagenRecurso
                  recurso={{ nombre: original?.nombre ?? 'Recurso', categoria: categoriaElegida || 'tecnico', imagen: imagenActual }}
                  tamanoIcono={30}
                  className="h-28 w-36 rounded-xl ring-1 ring-slate-200 dark:ring-slate-700"
                />
              )}
              <div className="space-y-2">
                <label htmlFor="imagen" className={`${btnSecondary} cursor-pointer`}>
                  {archivo || imagenActual ? 'Cambiar imagen' : 'Seleccionar imagen'}
                </label>
                <input
                  id="imagen"
                  type="file"
                  accept={TIPOS_IMAGEN.join(',')}
                  className="sr-only"
                  aria-invalid={!!errors.imagen}
                  aria-describedby={errors.imagen ? 'imagen-error' : undefined}
                  aria-required={!edicion}
                  {...register('imagen', {
                    validate: (lista) => {
                      if (!edicion && !lista?.[0]) return 'Selecciona una imagen.'
                      return validarImagen(lista?.[0]) || true
                    },
                  })}
                />
                {archivo && <p className="max-w-56 truncate text-xs text-slate-500 dark:text-slate-400">{archivo.name}</p>}
                {imagenActual && !archivo && (
                  <button type="button" onClick={() => setQuitarImagen(true)} className="block text-xs font-semibold text-red-600 hover:underline dark:text-red-400">
                    Quitar imagen actual
                  </button>
                )}
                {errors.imagen && <p id="imagen-error" className={errorTexto}>{errors.imagen.message}</p>}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={cerrarFormulario} disabled={isSubmitting} className={btnSecondary}>Cancelar</button>
          {paso > 1 && (
            <button type="button" onClick={() => setPaso((actual) => actual - 1)} disabled={isSubmitting} className={btnSecondary}>
              Anterior
            </button>
          )}
          {paso < PASOS_RECURSO.length ? (
            <button type="button" onClick={avanzarPaso} disabled={isSubmitting || cargandoEdicion} className={btnGuardar}>
              Siguiente
            </button>
          ) : (
            <button type="submit" className={btnGuardar} disabled={isSubmitting || cargandoEdicion}>
              {isSubmitting ? 'Guardando…' : edicion ? 'Guardar cambios' : 'Registrar recurso'}
            </button>
          )}
        </div>
      </form>
      </section>
    </div>,
    document.body,
  )
}


================================================

ARCHIVO: src\pages\admin\FormularioRecurso.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import FormularioRecurso from './FormularioRecurso.jsx'
import { actualizarRecurso, crearRecurso, obtenerRecurso } from '../../services/recursoService.js'

vi.mock('../../services/recursoService.js', () => ({
  actualizarRecurso: vi.fn(),
  crearRecurso: vi.fn(),
  obtenerRecurso: vi.fn(),
}))

const renderFormulario = (ruta = '/admin/recursos/nuevo') => render(
  <MemoryRouter initialEntries={[ruta]}>
    <Routes>
      <Route path="/admin/recursos/nuevo" element={<FormularioRecurso />} />
      <Route path="/admin/recursos/:id/editar" element={<FormularioRecurso />} />
      <Route path="/admin/recursos" element={<p>Gestión de recursos</p>} />
    </Routes>
  </MemoryRouter>,
)

const completarCamposMinimos = async (usuario) => {
  await usuario.type(screen.getByLabelText('Nombre'), 'Kit Arduino Uno')
  await usuario.selectOptions(screen.getByLabelText('Categoría'), 'tecnico')
}

beforeEach(() => {
  vi.clearAllMocks()
  crearRecurso.mockResolvedValue({ msg: 'Recurso registrado correctamente' })
  actualizarRecurso.mockResolvedValue({ msg: 'Recurso actualizado correctamente' })
})

describe('Formulario de recursos', () => {
  test('presenta el formulario de registro en una tarjeta modal', () => {
    renderFormulario()

    const dialogo = screen.getByRole('dialog', { name: 'Nuevo recurso' })
    expect(dialogo).toHaveAttribute('aria-modal', 'true')
    expect(dialogo).toHaveClass('max-w-3xl', 'shadow-2xl', 'overflow-y-auto')
    expect(dialogo.parentElement).toHaveClass('fixed', 'inset-0', 'lg:left-64')
  })

  test('cierra el formulario modal con Escape y vuelve a la gestión', async () => {
    const usuario = userEvent.setup()
    renderFormulario()

    await usuario.keyboard('{Escape}')

    expect(await screen.findByText('Gestión de recursos')).toBeInTheDocument()
  })

  test('limita el nombre a 30 caracteres mientras se escribe', async () => {
    const usuario = userEvent.setup()
    renderFormulario()
    const nombre = screen.getByLabelText('Nombre')

    await usuario.type(nombre, 'R'.repeat(85))

    expect(nombre).toHaveValue('R'.repeat(30))
    expect(screen.getByText('30/30 caracteres')).toBeInTheDocument()
  })

  test('envía precio y etiquetas normalizadas al crear un recurso', async () => {
    const usuario = userEvent.setup()
    renderFormulario()
    await completarCamposMinimos(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    const estado = screen.getByLabelText('Estado')
    expect(estado).toBeDisabled()
    expect(within(estado).getAllByRole('option')).toHaveLength(1)
    expect(estado).toHaveValue('disponible')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.type(screen.getByLabelText(/Descripción/), 'Recurso para prácticas')
    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '99.99')
    await usuario.type(screen.getByLabelText(/Etiquetas/), 'Robótica, Arduino')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    const imagen = new File(['imagen'], 'arduino.png', { type: 'image/png' })
    await usuario.upload(screen.getByLabelText('Seleccionar imagen'), imagen)
    await usuario.click(screen.getByRole('button', { name: 'Anterior' }))
    expect(screen.getByLabelText(/Descripción/)).toHaveValue('Recurso para prácticas')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Registrar recurso' }))

    expect(crearRecurso).toHaveBeenCalledWith(expect.objectContaining({
      nombre: 'Kit Arduino Uno',
      categoria: 'tecnico',
      estado: 'disponible',
      descripcion: 'Recurso para prácticas',
      cantidad: 1,
      precio: 99.99,
      etiquetas: ['Robótica', 'Arduino'],
      imagen,
    }))
    expect(await screen.findByText('Gestión de recursos')).toBeInTheDocument()
  })

  test('exige precio, etiquetas e imagen al registrar un recurso', async () => {
    const usuario = userEvent.setup()
    renderFormulario()
    await completarCamposMinimos(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))

    expect(await screen.findByText('El precio es obligatorio.')).toBeInTheDocument()
    expect(screen.getByText('Ingresa al menos una etiqueta.')).toBeInTheDocument()
    expect(crearRecurso).not.toHaveBeenCalled()

    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '12.5')
    await usuario.type(screen.getByLabelText(/Etiquetas/), 'arduino')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Registrar recurso' }))

    expect(await screen.findByText('Selecciona una imagen.')).toBeInTheDocument()
    expect(crearRecurso).not.toHaveBeenCalled()
  })

  test('valida descripción, precio y etiquetas antes de enviar', async () => {
    const usuario = userEvent.setup()
    renderFormulario()
    await completarCamposMinimos(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.type(screen.getByLabelText(/Descripción/), 'Corto')
    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '1.234')
    await usuario.type(screen.getByLabelText(/Etiquetas/), 'Robótica, robotica')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))

    expect(await screen.findByText('La descripción debe tener entre 10 y 500 caracteres, o dejarse vacía.')).toBeInTheDocument()
    expect(screen.getByText('El precio debe tener máximo 2 decimales.')).toBeInTheDocument()
    expect(screen.getByText('Las etiquetas no pueden repetirse.')).toBeInTheDocument()
    expect(screen.getByText('Detalles').closest('li')).toHaveAttribute('aria-current', 'step')
    expect(crearRecurso).not.toHaveBeenCalled()
  })

  test('muestra el error de nombre duplicado devuelto por el backend', async () => {
    const usuario = userEvent.setup()
    crearRecurso.mockRejectedValue({ response: { data: { msg: 'Ya existe un recurso con ese nombre' } } })
    renderFormulario()
    await completarCamposMinimos(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '25')
    await usuario.type(screen.getByLabelText(/Etiquetas/), 'proyector')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.upload(
      screen.getByLabelText('Seleccionar imagen'),
      new File(['imagen'], 'proyector.png', { type: 'image/png' }),
    )
    await usuario.click(screen.getByRole('button', { name: 'Registrar recurso' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Ya existe un recurso con ese nombre')
  })

  test('carga precio y etiquetas existentes y los actualiza al editar', async () => {
    const usuario = userEvent.setup()
    obtenerRecurso.mockResolvedValue({
      _id: 'recurso-1',
      nombre: 'Kit Arduino Uno',
      categoria: 'tecnico',
      estado: 'disponible',
      descripcion: 'Recurso para prácticas',
      cantidad: 3,
      precio: 45.25,
      etiquetas: ['robotica', 'arduino'],
    })
    renderFormulario('/admin/recursos/recurso-1/editar')

    expect(await screen.findByDisplayValue('45.25')).toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(screen.getByLabelText(/Etiquetas/)).toHaveValue('robotica, arduino')
    await usuario.clear(screen.getByLabelText(/Precio de reposición por unidad/))
    await usuario.type(screen.getByLabelText(/Precio de reposición por unidad/), '50.5')
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    await usuario.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(actualizarRecurso).toHaveBeenCalledWith('recurso-1', expect.objectContaining({
      precio: 50.5,
      etiquetas: ['robotica', 'arduino'],
      cantidad: 3,
    }))
    expect(await screen.findByText('Gestión de recursos')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\admin\GestionRecursos.jsx
================================================

import { useCallback, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Alerta from '../../components/Alerta.jsx'
import DialogoConfirmacion from '../../components/DialogoConfirmacion.jsx'
import Icon from '../../components/Icon.jsx'
import EtiquetaEstado from '../../components/recursos/EtiquetaEstado.jsx'
import ImagenRecurso from '../../components/recursos/ImagenRecurso.jsx'
import { ErrorRecursos, SinRecursos } from '../../components/recursos/EstadosLista.jsx'
import {
  botonAdmin,
  cabeceraTablaAdmin,
  Esqueleto,
  tarjetaAdmin,
  subtituloPaginaAdmin,
  tituloPaginaAdmin,
} from '../../components/dashboard/comunes.jsx'
import { iconos } from '../../components/layout/iconos.jsx'
import FiltrosTablaAdmin from '../../components/admin/FiltrosTablaAdmin.jsx'
import GestionUsuarios from '../../components/admin/GestionUsuarios.jsx'
import useFiltrosRecursos from '../../hooks/useFiltrosRecursos.js'
import useRecursos from '../../hooks/useRecursos.js'
import { eliminarRecurso } from '../../services/recursoService.js'
import { obtenerMensajeError } from '../../services/authService.js'
import { buscarCategoria, ESTADOS } from '../../utils/recursos.jsx'

const btnNuevo = `${botonAdmin} w-full sm:w-auto`
const btnIcono =
  'grid h-9 w-9 place-items-center rounded-lg text-polirent-deep/75 transition-colors hover:bg-polirent-cyan/15 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-polirent-cyan dark:text-polirent-cyan dark:hover:bg-polirent-cyan/10 dark:hover:text-white'
const columnas = 'md:grid md:grid-cols-[6rem_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_8rem] md:items-center md:gap-4'

/* ---------- Gestión de recursos y usuarios del administrador ---------- */
export default function GestionRecursos() {
  const location = useLocation()
  const filtros = useFiltrosRecursos({ incluirCategoria: false })
  const { recursos, cargando, error, recargar } = useRecursos(filtros.filtros)
  const [seccion, setSeccion] = useState('recursos')
  const [buscarUsuario, setBuscarUsuario] = useState('')
  const [rolUsuario, setRolUsuario] = useState('')
  const [aEliminar, setAEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: location.state?.mensaje ?? '' })

  const cancelar = useCallback(() => setAEliminar(null), [])

  const confirmarEliminacion = async () => {
    setEliminando(true)
    try {
      const respuesta = await eliminarRecurso(aEliminar._id)
      setAviso({ tipo: 'exito', texto: respuesta.msg })
      recargar()
    } catch (e) {
      setAviso({ tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setEliminando(false)
      setAEliminar(null)
    }
  }

  const nuevo = (
    <Link to="/admin/recursos/nuevo" className={btnNuevo}>
      <Icon size={18}>{iconos.mas}</Icon> Agregar recurso
    </Link>
  )

  let contenido
  if (cargando) {
    contenido = (
      <div className="space-y-3 p-4" role="status" aria-label="Cargando recursos">
        {[0, 1, 2].map((i) => (
          <Esqueleto key={i} className="h-16" />
        ))}
      </div>
    )
  } else if (error) {
    contenido = (
      <div className="p-6">
        <ErrorRecursos mensaje={error} onReintentar={recargar} />
      </div>
    )
  } else if (!recursos.length) {
    contenido = (
      <div className="p-6">
        <SinRecursos hayFiltros={filtros.hayFiltros} onLimpiar={filtros.limpiar}>
          {!filtros.hayFiltros && nuevo}
        </SinRecursos>
      </div>
    )
  } else {
    contenido = (
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {recursos.map((r, i) => {
          const noSePuedeEliminar = r.estado !== 'disponible'
          return (
            <li
              key={r._id}
              className={`flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 motion-safe:animate-aparecer sm:px-6 ${columnas}`}
              style={{ animationDelay: `${Math.min(i, 11) * 35}ms` }}
            >
              <span className="w-20 shrink-0 font-mono text-xs text-slate-500 sm:w-24 md:w-auto dark:text-slate-400">
                {i + 1}
              </span>
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <ImagenRecurso recurso={r} tamanoIcono={18} className="h-12 w-12 shrink-0 rounded-lg" />
                <span className="min-w-0">
                  <Link
                    to={`/recursos/${r._id}`}
                    className="block truncate text-sm font-semibold text-polirent-deep hover:text-[#01384f] hover:underline dark:text-white dark:hover:text-polirent-cyan"
                  >
                    {r.nombre}
                  </Link>
                  <span className="block truncate text-xs text-slate-600 dark:text-slate-300">{r.descripcion || 'Sin descripción'}</span>
                </span>
              </div>
              <span className="min-w-0 truncate text-center text-sm text-slate-600 dark:text-slate-300">{buscarCategoria(r.categoria).etiqueta}</span>
              <span className="flex justify-center">
                <EtiquetaEstado estado={r.estado} />
              </span>
              <div className="ml-auto flex gap-1 md:ml-0 md:justify-center">
                <Link to={`/recursos/${r._id}`} className={btnIcono} aria-label={`Ver ${r.nombre}`} title="Ver en el catálogo">
                  <Icon size={18}>{iconos.ojo}</Icon>
                </Link>
                <Link to={`/admin/recursos/${r._id}/editar`} className={btnIcono} aria-label={`Editar ${r.nombre}`} title="Editar">
                  <Icon size={18}>{iconos.lapiz}</Icon>
                </Link>
                <button
                  type="button"
                  onClick={() => setAEliminar(r)}
                  disabled={noSePuedeEliminar}
                  title={noSePuedeEliminar ? 'Solo se puede eliminar un recurso disponible' : 'Eliminar'}
                  aria-label={`Eliminar ${r.nombre}`}
                  className={`${btnIcono} hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-red-500/10 dark:hover:text-red-400`}
                >
                  <Icon size={18}>{iconos.papelera}</Icon>
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <div>
        <h1 className={tituloPaginaAdmin}>Gestión de Recursos y Usuarios</h1>
        <p className={subtituloPaginaAdmin}>Administra el inventario de recursos y consulta las cuentas de estudiantes.</p>
      </div>

      <Alerta tipo={aviso.tipo}>{aviso.texto}</Alerta>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {seccion === 'recursos' ? (
          <FiltrosTablaAdmin
            busqueda={filtros.buscar}
            onBusqueda={filtros.onBuscar}
            estado={filtros.estado}
            onEstado={filtros.onEstado}
            estados={ESTADOS}
            etiquetaBusqueda="Buscar recurso..."
          />
        ) : (
          <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-1 sm:flex-row sm:items-center">
            <div className="relative w-full min-w-0 flex-1 sm:max-w-xl">
              <Icon size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
                {iconos.buscar}
              </Icon>
              <input
                type="search"
                value={buscarUsuario}
                onChange={(evento) => setBuscarUsuario(evento.target.value)}
                placeholder="Nombre, correo o cédula..."
                aria-label="Buscar usuarios"
                className="w-full rounded-xl border border-polirent-cyan/35 bg-white py-2.5 pr-4 pl-10 text-sm text-polirent-deep placeholder:text-slate-400 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none dark:border-polirent-cyan/25 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <select
              value={rolUsuario}
              onChange={(evento) => setRolUsuario(evento.target.value)}
              aria-label="Filtrar usuarios por rol"
              className="w-full appearance-none rounded-xl border border-polirent-cyan/35 bg-white px-3 py-2.5 text-sm text-polirent-deep focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/20 focus:outline-none sm:w-48 dark:border-polirent-cyan/25 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="">Todos los roles</option>
              <option value="estudiante">Estudiantes</option>
              <option value="administrador">Administradores</option>
            </select>
          </div>
        )}
        <button
          type="button"
          onClick={() => setSeccion((actual) => (actual === 'recursos' ? 'usuarios' : 'recursos'))}
          aria-pressed={seccion === 'usuarios'}
          className={btnNuevo}
        >
          <Icon size={18}>{seccion === 'recursos' ? iconos.usuarios : iconos.recursos}</Icon>
          {seccion === 'recursos' ? 'Usuarios' : 'Recursos'}
        </button>
        {seccion === 'recursos' && nuevo}
      </div>

      {seccion === 'recursos' ? (
        <section aria-label="Recursos" className={`${tarjetaAdmin} overflow-hidden`}>
          <div
            className="scroll-tabla max-h-[70vh] overflow-y-auto overflow-x-hidden"
            role="region"
            aria-label="Lista de herramientas"
            tabIndex={0}
          >
            <div className="scroll-progreso sticky top-0 z-20 -mb-[3px] h-[3px] bg-polirent-cyan" aria-hidden="true" />
            <div
              className={`sticky top-[3px] z-10 hidden border-b border-polirent-cyan/20 px-6 py-3 text-xs font-bold tracking-wide uppercase md:grid dark:border-polirent-cyan/15 ${cabeceraTablaAdmin} ${columnas}`}
              aria-hidden="true"
            >
              <span>ID</span>
              <span>Recurso</span>
              <span className="text-center">Categoría</span>
              <span className="text-center">Estado</span>
              <span className="text-center">Acciones</span>
            </div>
            {contenido}
          </div>
        </section>
      ) : (
        <GestionUsuarios
          buscar={buscarUsuario}
          rol={rolUsuario}
        />
      )}

      <DialogoConfirmacion
        abierto={Boolean(aEliminar)}
        titulo="Eliminar recurso"
        textoConfirmar="Sí, eliminar"
        procesando={eliminando}
        onConfirmar={confirmarEliminacion}
        onCancelar={cancelar}
      >
        ¿Seguro que deseas eliminar <strong className="text-slate-800 dark:text-slate-100">{aEliminar?.nombre}</strong>? Esta acción no se puede deshacer.
      </DialogoConfirmacion>
    </div>
  )
}


================================================

ARCHIVO: src\pages\admin\GestionRecursos.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import GestionRecursos from './GestionRecursos.jsx'
import useRecursos from '../../hooks/useRecursos.js'
import * as usuarioService from '../../services/usuarioService.js'

vi.mock('../../hooks/useRecursos.js', () => ({ default: vi.fn() }))
vi.mock('../../services/usuarioService.js', () => ({
  listarUsuarios: vi.fn(),
  eliminarUsuario: vi.fn(),
}))

beforeEach(() => {
  vi.clearAllMocks()
  useRecursos.mockReturnValue({ recursos: [], cargando: false, error: '', recargar: vi.fn() })
  usuarioService.listarUsuarios.mockResolvedValue({ total: 0, usuarios: [] })
  usuarioService.eliminarUsuario.mockResolvedValue({ msg: 'Alumno eliminado correctamente' })
})

const renderGestionRecursos = (initialEntries = ['/admin/recursos']) => render(
  <MemoryRouter initialEntries={initialEntries}>
    <GestionRecursos />
  </MemoryRouter>,
)

describe('Gestión de herramientas', () => {
  test('muestra la columna ID en la lista de recursos', () => {
    useRecursos.mockReturnValue({
      recursos: [{ _id: 'r1', nombre: 'Multímetro', categoria: 'tecnico', estado: 'disponible' }],
      cargando: false,
      error: '',
      recargar: vi.fn(),
    })
    renderGestionRecursos()

    expect(screen.getByText('ID')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('Categoría')).toHaveClass('text-center')
    expect(screen.getByText('Estado')).toHaveClass('text-center')
    expect(screen.getByText('Acciones')).toHaveClass('text-center')
    expect(screen.getByText('Técnico')).toHaveClass('text-center')
    const estado = screen.getByText('Disponible', { selector: 'span' })
    expect(estado.parentElement).toHaveClass('flex', 'justify-center')
    const encabezado = screen.getByText('Categoría').parentElement
    const fila = screen.getByRole('link', { name: 'Ver Multímetro' }).closest('li')
    expect(encabezado).toHaveClass('md:grid-cols-[6rem_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_8rem]')
    expect(fila).toHaveClass('md:grid-cols-[6rem_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_8rem]')
    const acciones = screen.getByRole('link', { name: 'Ver Multímetro' }).parentElement
    expect(acciones).toHaveClass('md:justify-center')
  })

  test('permite recorrer la lista con scroll y muestra el indicador de progreso', () => {
    const { container } = render(
      <MemoryRouter>
        <GestionRecursos />
      </MemoryRouter>,
    )

    const region = screen.getByRole('region', { name: 'Lista de herramientas' })
    expect(region).toHaveAttribute('tabindex', '0')
    expect(region).toHaveClass('max-h-[70vh]', 'overflow-y-auto', 'overflow-x-hidden', 'scroll-tabla')
    expect(container.querySelector('.scroll-progreso')).toBeInTheDocument()
  })

  test('elimina el filtro de categoría y lo excluye de la consulta', () => {
    renderGestionRecursos(['/admin/recursos?categoria=tecnico'])

    expect(screen.queryByRole('group', { name: 'Filtrar por categoría' })).not.toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Filtrar por estado' })).toBeInTheDocument()
    expect(useRecursos).toHaveBeenCalledWith({ categoria: '', estado: '', buscar: '' })
  })

  test('solo habilita eliminar para recursos disponibles', () => {
    useRecursos.mockReturnValue({
      recursos: [
        { _id: 'r1', nombre: 'Multímetro', categoria: 'tecnico', estado: 'disponible' },
        { _id: 'r2', nombre: 'Cámara', categoria: 'tecnico', estado: 'prestado' },
        { _id: 'r3', nombre: 'Proyector', categoria: 'tecnico', estado: 'mantenimiento' },
      ],
      cargando: false,
      error: '',
      recargar: vi.fn(),
    })
    renderGestionRecursos()

    expect(screen.getByRole('button', { name: 'Eliminar Multímetro' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Eliminar Cámara' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Eliminar Proyector' })).toBeDisabled()
  })

  test('consulta, filtra y elimina estudiantes desde la sección de usuarios', async () => {
    const usuario = userEvent.setup()
    const usuarios = [
      {
        id: 'u1',
        nombres: 'Ana',
        apellidos: 'Paz',
        correo: 'ana.paz@epn.edu.ec',
        cedula: '1712345678',
        telefono: '0991234567',
        facultad: 'Ciencias',
        rol: 'estudiante',
      },
      {
        id: 'u2',
        nombres: 'Jairo',
        apellidos: 'Maigua',
        correo: 'jairo@epn.edu.ec',
        cedula: '1712345679',
        telefono: '0991234568',
        facultad: null,
        rol: 'administrador',
      },
    ]
    usuarioService.listarUsuarios.mockImplementation(async ({ rol } = {}) => {
      const lista = rol ? usuarios.filter((persona) => persona.rol === rol) : usuarios
      return { total: lista.length, usuarios: lista }
    })
    renderGestionRecursos()

    await usuario.click(screen.getByRole('button', { name: 'Usuarios' }))
    const tabla = await screen.findByRole('table', { name: 'Usuarios registrados' })
    expect(within(tabla).getByText('Ana Paz')).toBeInTheDocument()
    expect(within(tabla).getByText('ana.paz@epn.edu.ec')).toBeInTheDocument()
    expect(within(tabla).getByText('1712345678')).toBeInTheDocument()
    expect(usuarioService.listarUsuarios).toHaveBeenCalledWith({}, expect.objectContaining({ signal: expect.anything() }))
    expect(screen.queryByRole('link', { name: 'Agregar recurso' })).not.toBeInTheDocument()

    const filaAdministrador = within(tabla).getByRole('row', { name: /Jairo Maigua/ })
    expect(within(filaAdministrador).queryByRole('button', { name: /Eliminar usuario/ })).not.toBeInTheDocument()

    const busqueda = screen.getByRole('searchbox', { name: 'Buscar usuarios' })
    await usuario.type(busqueda, 'ana')
    expect(within(tabla).queryByText('Jairo Maigua')).not.toBeInTheDocument()
    await usuario.clear(busqueda)

    await usuario.selectOptions(screen.getByRole('combobox', { name: 'Filtrar usuarios por rol' }), 'estudiante')
    await waitFor(() => {
      expect(usuarioService.listarUsuarios).toHaveBeenLastCalledWith(
        { rol: 'estudiante' },
        expect.objectContaining({ signal: expect.anything() }),
      )
      const tablaActualizada = screen.getByRole('table', { name: 'Usuarios registrados' })
      expect(within(tablaActualizada).queryByText('Jairo Maigua')).not.toBeInTheDocument()
    })
    const tablaEstudiantes = screen.getByRole('table', { name: 'Usuarios registrados' })
    await usuario.click(within(tablaEstudiantes).getByRole('button', { name: 'Eliminar usuario Ana Paz' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    expect(dialogo.getByText(/su historial de préstamos y notificaciones/)).toBeInTheDocument()
    await usuario.click(dialogo.getByRole('button', { name: 'Sí, eliminar usuario' }))

    expect(usuarioService.eliminarUsuario).toHaveBeenCalledWith('u1')
    expect(await screen.findByRole('status')).toHaveTextContent('Alumno eliminado correctamente')
    expect(within(tablaEstudiantes).queryByText('Ana Paz')).not.toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Recursos' }))
    expect(screen.getByRole('region', { name: 'Lista de herramientas' })).toBeInTheDocument()
  })

  test('muestra el error del backend y conserva el estudiante si no se puede eliminar', async () => {
    const usuario = userEvent.setup()
    usuarioService.listarUsuarios.mockResolvedValue({
      total: 1,
      usuarios: [{
        id: 'u1',
        nombres: 'Ana',
        apellidos: 'Paz',
        correo: 'ana.paz@epn.edu.ec',
        cedula: '1712345678',
        telefono: '0991234567',
        facultad: 'Ciencias',
        rol: 'estudiante',
      }],
    })
    usuarioService.eliminarUsuario.mockRejectedValue({
      response: { data: { msg: 'El alumno tiene recursos entregados sin devolver' } },
    })
    renderGestionRecursos()

    await usuario.click(screen.getByRole('button', { name: 'Usuarios' }))
    const tabla = await screen.findByRole('table', { name: 'Usuarios registrados' })
    await usuario.click(within(tabla).getByRole('button', { name: 'Eliminar usuario Ana Paz' }))
    await usuario.click(screen.getByRole('button', { name: 'Sí, eliminar usuario' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('El alumno tiene recursos entregados sin devolver')
    expect(within(tabla).getByText('Ana Paz')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\auth.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Login from './Login.jsx'
import Register from './Register.jsx'
import RecuperarClave from './RecuperarClave.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as authService from '../services/authService.js'

vi.mock('../services/authService.js', async (importOriginal) => ({
  ...(await importOriginal()),
  iniciarSesion: vi.fn(),
  registrarUsuario: vi.fn(),
  obtenerFacultades: vi.fn(),
  solicitarRecuperacion: vi.fn(),
}))

const facultades = [
  { codigo: 'ESFOT', nombre: 'Escuela de Formación de Tecnólogos' },
  { codigo: 'FIS', nombre: 'Ingeniería de Sistemas' },
  { codigo: 'FIEE', nombre: 'Ingeniería Eléctrica y Electrónica' },
  { codigo: 'FIM', nombre: 'Ingeniería Mecánica' },
  { codigo: 'FICA', nombre: 'Ingeniería Civil y Ambiental' },
  { codigo: 'FIQA', nombre: 'Ingeniería Química y Agroindustria' },
  { codigo: 'FIGP', nombre: 'Ingeniería en Geología y Petróleos' },
  { codigo: 'FC', nombre: 'Ciencias' },
  { codigo: 'FCA', nombre: 'Ciencias Administrativas' },
]

const renderEn = (ruta, elemento) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path={ruta} element={elemento} />
        <Route path="/" element={<p>Página de inicio</p>} />
        <Route path="/dashboard" element={<p>Panel del estudiante</p>} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  authService.obtenerFacultades.mockResolvedValue(facultades)
})

describe('Login', () => {
  test('limita el correo y la contraseña a la longitud aceptada por la API', () => {
    renderEn('/login', <Login />)

    expect(screen.getByLabelText('Correo electrónico')).toHaveAttribute('maxLength', '100')
    expect(screen.getByLabelText('Contraseña')).toHaveAttribute('maxLength', '72')
  })

  test('muestra errores de validación sin llamar al backend', async () => {
    renderEn('/login', <Login />)
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByText('El campo correo es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('El campo contraseña es obligatorio')).toBeInTheDocument()
    expect(authService.iniciarSesion).not.toHaveBeenCalled()
  })

  test('guarda la sesión y redirige al panel del estudiante', async () => {
    const usuario = { id: '1', nombres: 'Juan', rol: 'estudiante' }
    authService.iniciarSesion.mockResolvedValue({ token: 'jwt-123', usuario })
    renderEn('/login', <Login />)

    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'juan.perez@epn.edu.ec')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByText('Panel del estudiante')).toBeInTheDocument()
    expect(authService.iniciarSesion).toHaveBeenCalledWith({ correo: 'juan.perez@epn.edu.ec', password: 'Clave1234' })
    expect(useAuthStore.getState()).toMatchObject({ token: 'jwt-123', usuario })
  })

  test('muestra el mensaje de error del backend', async () => {
    authService.iniciarSesion.mockRejectedValue({ response: { data: { msg: 'Contraseña incorrecta' } } })
    renderEn('/login', <Login />)

    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'admin@epn.edu.ec')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Mala1234')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Contraseña incorrecta')
    expect(authService.iniciarSesion).toHaveBeenCalledWith({ correo: 'admin@epn.edu.ec', password: 'Mala1234' })
    expect(useAuthStore.getState().token).toBeNull()
  })

  test('muestra el error de correo no registrado del backend', async () => {
    authService.iniciarSesion.mockRejectedValue({ response: { data: { msg: 'Correo no registrado' } } })
    renderEn('/login', <Login />)

    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'admin@epn.edu.ec')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Correo no registrado')
  })

  test('rechaza correos no institucionales antes de llamar al backend', async () => {
    renderEn('/login', <Login />)

    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'admin@ejemplo.com')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByText('Usa tu correo institucional @epn.edu.ec')).toBeInTheDocument()
    expect(authService.iniciarSesion).not.toHaveBeenCalled()
  })
})

describe('Registro', () => {
  test('carga las facultades oficiales desde el servicio', async () => {
    renderEn('/registro', <Register />)
    expect(await screen.findByRole('option', { name: 'Escuela de Formación de Tecnólogos' })).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(10)
    expect(authService.obtenerFacultades).toHaveBeenCalled()
  })

  test('rechaza un correo no institucional antes de registrar la cuenta', async () => {
    renderEn('/registro', <Register />)
    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })

    await userEvent.type(screen.getByLabelText('Correo institucional'), 'juan@gmail.com')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByText('Usa tu correo institucional @epn.edu.ec')).toBeInTheDocument()
    expect(authService.registrarUsuario).not.toHaveBeenCalled()
  })

  test('envía los datos completos y redirige al login con el mensaje', async () => {
    authService.registrarUsuario.mockResolvedValue({ msg: 'Usuario registrado correctamente, ya puedes iniciar sesión' })
    renderEn('/registro', <Register />)

    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })
    await userEvent.type(screen.getByLabelText('Nombres'), 'Juan Carlos')
    await userEvent.type(screen.getByLabelText('Apellidos'), 'Pérez López')
    await userEvent.type(screen.getByLabelText('Cédula'), '17-1234-5675')
    await userEvent.type(screen.getByLabelText('Teléfono'), '0991234567')
    await userEvent.type(screen.getByLabelText('Correo institucional'), 'juan.perez@epn.edu.ec')
    await userEvent.selectOptions(screen.getByLabelText('Facultad'), 'FIS')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.type(screen.getByLabelText('Confirmar contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByRole('status')).toHaveTextContent('Usuario registrado correctamente')
    expect(authService.registrarUsuario).toHaveBeenCalledWith({
      nombres: 'Juan Carlos',
      apellidos: 'Pérez López',
      cedula: '1712345675',
      correo: 'juan.perez@epn.edu.ec',
      telefono: '0991234567',
      facultad: 'FIS',
      password: 'Clave1234',
    })
  })

  describe('Recuperar contraseña', () => {
    test('muestra el mensaje de confirmación sin exponer el token de desarrollo', async () => {
      authService.solicitarRecuperacion.mockResolvedValue({
        msg: 'Si el correo esta registrado, enviaremos un enlace de recuperacion',
        token: 'token-de-prueba',
      })
      renderEn('/recuperar-clave', <RecuperarClave />)

      await userEvent.type(screen.getByLabelText('Correo electrónico'), 'camachodeivid5678@gmail.com')
      await userEvent.click(screen.getByRole('button', { name: 'Solicitar recuperación' }))

      expect(await screen.findByRole('status')).toHaveTextContent('Si el correo esta registrado')
      expect(screen.queryByText(/Modo desarrollo/i)).not.toBeInTheDocument()
      expect(screen.queryByText('token-de-prueba')).not.toBeInTheDocument()
      expect(authService.solicitarRecuperacion).toHaveBeenCalledWith('camachodeivid5678@gmail.com')
    })
  })

  test('detecta contraseñas que no coinciden', async () => {
    renderEn('/registro', <Register />)
    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.type(screen.getByLabelText('Confirmar contraseña'), 'Clave9999')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByText('Las contraseñas no coinciden.')).toBeInTheDocument()
    expect(authService.registrarUsuario).not.toHaveBeenCalled()
  })

  test('limita todos los campos de registro a la longitud aceptada por la API', () => {
    renderEn('/registro', <Register />)
    expect(screen.getByLabelText('Nombres')).toHaveAttribute('maxLength', '50')
    expect(screen.getByLabelText('Apellidos')).toHaveAttribute('maxLength', '50')
    expect(screen.getByLabelText('Cédula')).toHaveAttribute('maxLength', '10')
    expect(screen.getByLabelText('Teléfono')).toHaveAttribute('maxLength', '10')
    expect(screen.getByLabelText('Correo institucional')).toHaveAttribute('maxLength', '100')
    expect(screen.getByLabelText('Contraseña')).toHaveAttribute('maxLength', '72')
    expect(screen.getByLabelText('Confirmar contraseña')).toHaveAttribute('maxLength', '72')
  })
})


================================================

ARCHIVO: src\pages\Catalogo.jsx
================================================

import { Navigate, useLocation } from 'react-router-dom'

/* ---------- El catálogo vive en la sección "Recursos" de la landing: /recursos?x -> /?x#recursos ---------- */
export default function Catalogo() {
  const { search } = useLocation()
  return <Navigate to={`/${search}#recursos`} replace />
}


================================================

ARCHIVO: src\pages\Dashboard.jsx
================================================

import Alerta from '../components/Alerta.jsx'
import Bienvenida from '../components/dashboard/Bienvenida.jsx'
import Resumen from '../components/dashboard/Resumen.jsx'
import RecomendacionesParaTi from '../components/dashboard/RecomendacionesParaTi.jsx'
import TarjetaPerfil from '../components/dashboard/TarjetaPerfil.jsx'
import UltimosMovimientos from '../components/dashboard/UltimosMovimientos.jsx'
import useDashboard from '../hooks/useDashboard.js'
import { useAuthStore } from '../store/authStore.js'
import { devolucionesProximas, ESTADOS_ACTIVOS } from '../utils/prestamos.js'

/* ---------- Panel principal del estudiante (HU-007 / HU-009) ---------- */
export default function Dashboard() {
  const usuario = useAuthStore((state) => state.usuario)
  const { prestamos, recomendaciones } = useDashboard(usuario?.facultad)
  const lista = prestamos.lista

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <Bienvenida usuario={usuario} />
      <Alerta>{prestamos.error}</Alerta>

      <div className="grid gap-6 xl:grid-cols-12">
        <div className="min-w-0 space-y-6 xl:col-span-8">
          <Resumen
            cargando={prestamos.cargando}
            cargandoRecomendaciones={recomendaciones.cargando}
            activas={lista.filter((p) => ESTADOS_ACTIVOS.includes(p.estado)).length}
            enPrestamo={lista.filter((p) => p.estado === 'entregado').length}
            recomendaciones={recomendaciones.lista.length}
            devoluciones={devolucionesProximas(lista, prestamos.ahora).length}
          />
          <RecomendacionesParaTi {...recomendaciones} />
        </div>
        <div className="min-w-0 space-y-6 xl:col-span-4">
          <TarjetaPerfil usuario={usuario} />
          <UltimosMovimientos prestamos={lista} cargando={prestamos.cargando} />
        </div>
      </div>
    </div>
  )
}


================================================

ARCHIVO: src\pages\dashboard.test.jsx
================================================

import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard.jsx'
import Catalogo from './Catalogo.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import PublicLayout from '../components/layout/PublicLayout.jsx'
import RutaProtegida from '../components/routes/RutaProtegida.jsx'
import { iniciales } from '../utils/usuario.js'
import { useAuthStore } from '../store/authStore.js'
import { useConsultasStore } from '../store/consultasStore.js'
import * as prestamoService from '../services/prestamoService.js'
import * as recomendacionService from '../services/recomendacionService.js'
import * as asistenteService from '../services/asistenteService.js'
import * as notificacionService from '../services/notificacionService.js'

vi.mock('../services/prestamoService.js', () => ({ listarMisPrestamos: vi.fn() }))
vi.mock('../services/recomendacionService.js', () => ({ obtenerRecomendaciones: vi.fn() }))
vi.mock('../services/asistenteService.js', () => ({ conversarConAsistente: vi.fn() }))
vi.mock('../services/notificacionService.js', () => ({
  listarNotificaciones: vi.fn().mockResolvedValue({ notificaciones: [] }),
  marcarNotificacionLeida: vi.fn(),
  marcarTodasNotificacionesLeidas: vi.fn(),
}))

const usuario = {
  id: '1',
  nombres: 'Jairo Andrés',
  apellidos: 'Maigua Pérez',
  correo: 'jairo.maigua@epn.edu.ec',
  facultad: 'Escuela de Formación de Tecnólogos',
  rol: 'estudiante',
}

const laptop = { _id: '64b000000000000000000a01', nombre: 'Laptop Dell Inspiron 15', categoria: 'tecnico', imagen: 'https://res.cloudinary.com/demo/laptop.jpg' }
const kit = { _id: '64b000000000000000000a02', nombre: 'Kit de herramientas básicas', categoria: 'tecnico', imagen: '' }

const PRESTAMOS = [
  { _id: 'p1', estado: 'entregado', recurso: laptop, fechaEntrega: '2026-09-15T10:00:00Z', fechaDevolucion: '2099-09-22T10:00:00Z', createdAt: '2026-09-10T10:00:00Z', updatedAt: '2026-09-15T10:00:00Z' },
  { _id: 'p2', estado: 'pendiente', recurso: kit, fechaDevolucion: '2099-10-01T10:00:00Z', createdAt: '2026-09-14T10:00:00Z', updatedAt: '2026-09-14T10:00:00Z' },
  { _id: 'p3', estado: 'rechazado', recurso: kit, fechaDevolucion: '2026-09-01T10:00:00Z', createdAt: '2026-08-01T10:00:00Z', updatedAt: '2026-08-08T10:00:00Z' },
]

const renderPanel = (ruta = '/dashboard') =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/" element={<p>Landing</p>} />
        <Route path="/login" element={<p>Login</p>} />
        <Route element={<AppLayout />}>
          <Route element={<RutaProtegida roles={['estudiante']} />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/recomendaciones" element={<p>Pantalla de recomendaciones</p>} />
          </Route>
        </Route>
        <Route path="/recursos" element={<Catalogo />} />
        <Route element={<PublicLayout />}>
          <Route path="/recursos/:id" element={<p>Ficha del recurso</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  useConsultasStore.setState({ porUsuario: {} })
  prestamoService.listarMisPrestamos.mockResolvedValue({ total: PRESTAMOS.length, prestamos: PRESTAMOS })
  recomendacionService.obtenerRecomendaciones.mockResolvedValue({
    total: 1,
    recomendaciones: [{ recurso: { _id: 'r9', nombre: 'Microscopio óptico', descripcion: 'Para laboratorios', categoria: 'academico', imagen: 'https://res.cloudinary.com/demo/micro.jpg' }, razon: 'Coincide con tu facultad' }],
  })
  asistenteService.conversarConAsistente.mockResolvedValue({
    tipo: 'recomendacion',
    respuesta: 'Encontré recursos relacionados con tu consulta:',
    enlaces: [],
    recomendaciones: [{ recurso: { _id: 'r9', nombre: 'Microscopio óptico', descripcion: 'Para laboratorios', categoria: 'academico', imagen: 'https://res.cloudinary.com/demo/micro.jpg' }, razon: 'Coincide con tu facultad' }],
  })
})

afterEach(() => {
  vi.useRealTimers()
})

describe('Dashboard del estudiante', () => {
  test('no muestra el lema en la barra lateral del estudiante', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    expect(screen.queryByText('“La tecnología y el conocimiento también se prestan”')).not.toBeInTheDocument()
  })

  test('sin sesión redirige al login', () => {
    renderPanel()
    expect(screen.getByText('Login')).toBeInTheDocument()
  })

  test('un administrador no entra al panel del estudiante', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario: { ...usuario, rol: 'administrador' } })
    renderPanel()
    expect(screen.getByText('Landing')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Abrir asistente PoliRent' })).not.toBeInTheDocument()
  })

  test('actualiza las notificaciones automáticamente cada 30 segundos', async () => {
    vi.useFakeTimers()
    const notificacion = { _id: 'n1', leida: false, mensaje: 'Tu solicitud fue aprobada', createdAt: '2026-11-11T12:00:00Z' }
    notificacionService.listarNotificaciones
      .mockResolvedValueOnce({ notificaciones: [], noLeidas: 0 })
      .mockResolvedValueOnce({
        notificaciones: [notificacion],
        noLeidas: 1,
      })
      .mockResolvedValue({ notificaciones: [notificacion], noLeidas: 1 })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await act(async () => {
      await Promise.resolve()
    })
    expect(notificacionService.listarNotificaciones).toHaveBeenCalledTimes(1)

    await act(async () => {
      await vi.advanceTimersByTimeAsync(30_000)
    })
    expect(notificacionService.listarNotificaciones).toHaveBeenCalledTimes(2)
    expect(within(screen.getByRole('button', { name: 'Notificaciones' })).getByText('1')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Notificaciones' }))
    expect(screen.getByText('Tu solicitud fue aprobada')).toBeInTheDocument()
  })

  test('diferencia visualmente recordatorios, vencimientos, cancelaciones y penalizaciones', async () => {
    notificacionService.listarNotificaciones.mockResolvedValue({
      notificaciones: [
        { _id: 'n1', tipo: 'recordatorio', leida: false, mensaje: 'Recuerda devolver el proyector', createdAt: '2026-11-11T12:00:00Z' },
        { _id: 'n2', tipo: 'vencido', leida: false, mensaje: 'Tu préstamo venció', createdAt: '2026-11-11T11:00:00Z' },
        { _id: 'n3', tipo: 'cancelado', leida: false, mensaje: 'Ana canceló una solicitud', createdAt: '2026-11-11T10:00:00Z' },
        { _id: 'n4', tipo: 'penalizacion', leida: false, mensaje: 'Se registró una penalización', createdAt: '2026-11-11T09:00:00Z' },
      ],
      noLeidas: 4,
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    fireEvent.click(await screen.findByRole('button', { name: 'Notificaciones' }))

    expect(screen.getByText('Recordatorio de devolución')).toBeInTheDocument()
    expect(screen.getByText('Préstamo vencido')).toBeInTheDocument()
    expect(screen.getByText('Solicitud cancelada')).toBeInTheDocument()
    expect(screen.getByText('Penalización')).toBeInTheDocument()
  })

  test('muestra el saludo, los movimientos y las recomendaciones con su reserva', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    expect(screen.getByRole('heading', { level: 1, name: /¡Hola, Jairo!/ })).toBeInTheDocument()
    expect(screen.getByText('Grandes proyectos comienzan con los recursos adecuados')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Recomendaciones para ti' })).toHaveClass(
      'text-polirent-cyan',
      'dark:text-polirent-cyan',
    )
    expect(screen.getByRole('heading', { level: 2, name: 'Tu perfil' })).toHaveClass('text-polirent-cyan')
    expect(screen.getByRole('heading', { name: 'Mis solicitudes' }).closest('article')).toHaveClass(
      'ring-polirent-cyan/25',
    )
    expect(screen.getByRole('button', { name: 'Abrir asistente PoliRent' })).toBeInTheDocument()
    const movimientos = within(screen.getByRole('region', { name: 'Últimos movimientos' }))
    expect(await movimientos.findByText('Préstamo entregado')).toBeInTheDocument()
    expect(movimientos.getByText('Laptop Dell Inspiron 15')).toBeInTheDocument()
    expect(movimientos.getByText('Solicitud en revisión')).toBeInTheDocument()
    expect(movimientos.getByText('Solicitud rechazada')).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Tu préstamo activo' })).not.toBeInTheDocument()

    const recomendaciones = within(screen.getByRole('region', { name: 'Recomendaciones para ti' }))
    expect(await recomendaciones.findByText('Microscopio óptico')).toBeInTheDocument()
    // la foto del recurso se toma de recurso.imagen (Cloudinary)
    expect(recomendaciones.getByRole('img', { name: 'Microscopio óptico' })).toHaveAttribute('src', 'https://res.cloudinary.com/demo/micro.jpg')
    // en el panel no se reserva: el botón lleva a la ficha pública del recurso
    expect(screen.queryByRole('link', { name: /Reservar/ })).not.toBeInTheDocument()
    await userEvent.click(recomendaciones.getByRole('link', { name: 'Ver Microscopio óptico en recursos' }))
    expect(screen.getByText('Ficha del recurso')).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Principal' })).not.toBeInTheDocument()
    expect(recomendacionService.obtenerRecomendaciones).toHaveBeenCalledWith(
      expect.objectContaining({ contexto: expect.stringContaining('Escuela de Formación de Tecnólogos') }),
      expect.anything(),
    )
  })

  test('el avatar usa las iniciales y el menú permite cerrar sesión', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    expect(iniciales(usuario)).toBe('JM')
    expect(screen.getAllByText('JM').length).toBeGreaterThan(0)
    await userEvent.click(screen.getByRole('button', { name: /Jairo Maigua/ }))
    expect(screen.getByRole('menuitem', { name: /Cerrar sesión/ })).toBeInTheDocument()
    // desde el avatar se vuelve a la landing para seguir explorando
    expect(screen.getByRole('menuitem', { name: /Página principal/ })).toHaveAttribute('href', '/')
    expect(screen.getByRole('menuitem', { name: /Mi panel/ })).toHaveAttribute('href', '/dashboard')
  })

  test('un invitado ve la ficha del recurso con el navbar del sitio, sin panel', () => {
    renderPanel('/recursos/r9')

    expect(screen.getByText('Ficha del recurso')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Sitio' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Principal' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/login')
    expect(screen.getByRole('link', { name: 'Registrarse' })).toHaveAttribute('href', '/registro')
  })

  test('con sesión, la ficha usa el mismo navbar de la landing con acceso al panel', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel('/recursos/r9')

    expect(screen.getByText('Ficha del recurso')).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Principal' })).not.toBeInTheDocument()
    // las secciones del navbar vuelven a la landing
    expect(screen.getByRole('link', { name: 'Recursos' })).toHaveAttribute('href', '/#recursos')
    expect(screen.getByRole('link', { name: /Jairo/ })).toHaveAttribute('href', '/dashboard')
    expect(screen.queryByRole('link', { name: 'Registrarse' })).not.toBeInTheDocument()
  })

  test('la barra lateral no incluye el catálogo de recursos', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    const navegacion = within(screen.getByRole('navigation', { name: 'Principal' }))
    expect(navegacion.getByRole('link', { name: 'Recomendaciones inteligentes' })).toBeInTheDocument()
    expect(navegacion.queryByRole('link', { name: 'Recursos' })).not.toBeInTheDocument()
  })

  test('oculta el asistente flotante en recomendaciones inteligentes', () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel('/recomendaciones')

    expect(screen.getByText('Pantalla de recomendaciones')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Abrir asistente PoliRent' })).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Chat de ayuda PoliRent' })).not.toBeInTheDocument()
    expect(asistenteService.conversarConAsistente).not.toHaveBeenCalled()
  })

  test('el chat envía una pregunta al servicio del asistente', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await userEvent.click(screen.getByRole('button', { name: 'Abrir asistente PoliRent' }))
    await userEvent.type(screen.getByRole('textbox', { name: 'Escribe una pregunta o describe tu proyecto' }), '¿Qué recursos sirven para electrónica?')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(asistenteService.conversarConAsistente).toHaveBeenCalledWith(
      { mensaje: '¿Qué recursos sirven para electrónica?', historial: [] },
    )
    expect(await screen.findByText('Encontré recursos relacionados con tu consulta:')).toBeInTheDocument()
    expect(screen.getByText('Recomendación')).toBeInTheDocument()
  })

  test('el chat flotante no muestra el modal de carga de recomendaciones', async () => {
    let resolver
    asistenteService.conversarConAsistente.mockReturnValueOnce(
      new Promise((resolve) => {
        resolver = resolve
      }),
    )
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await userEvent.click(screen.getByRole('button', { name: 'Abrir asistente PoliRent' }))
    await userEvent.type(screen.getByRole('textbox', { name: 'Escribe una pregunta o describe tu proyecto' }), 'Necesito ayuda con mi proyecto')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(await screen.findByText('Consultando al asistente…')).toBeInTheDocument()
    expect(screen.queryByRole('dialog', { name: 'Buscando recursos para ti' })).not.toBeInTheDocument()
    await act(async () => resolver({ tipo: 'ayuda', respuesta: 'Aquí tienes ayuda.' }))
  })

  test('envía consultas cortas con el historial y muestra los enlaces de ayuda del backend', async () => {
    const user = userEvent.setup()
    asistenteService.conversarConAsistente
      .mockResolvedValueOnce({
        tipo: 'ayuda',
        respuesta: 'Puedes iniciar sesión desde aquí.',
        recomendaciones: [],
        enlaces: [{ texto: 'Iniciar sesión', ruta: '/login' }],
      })
      .mockResolvedValueOnce({
        tipo: 'ayuda',
        respuesta: 'Escribe tu correo institucional.',
        recomendaciones: [],
        enlaces: [],
      })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await user.click(screen.getByRole('button', { name: 'Abrir asistente PoliRent' }))
    expect(screen.getByRole('note')).toHaveTextContent(
      'La IA puede cometer errores; verifica la información y usa un criterio crítico antes de tomar una decisión.',
    )
    const entrada = screen.getByRole('textbox', { name: 'Escribe una pregunta o describe tu proyecto' })
    await user.type(entrada, 'hola')
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(await screen.findByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/login')

    await user.type(entrada, '¿Cómo ingreso?')
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(asistenteService.conversarConAsistente).toHaveBeenLastCalledWith({
      mensaje: '¿Cómo ingreso?',
      historial: [
        { rol: 'usuario', texto: 'hola' },
        { rol: 'asistente', texto: 'Puedes iniciar sesión desde aquí.' },
      ],
    })
    expect(await screen.findByText('Escribe tu correo institucional.')).toBeInTheDocument()
  })

  test('confirma el borrado del chat y de las consultas guardadas', async () => {
    const user = userEvent.setup()
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await user.click(screen.getByRole('button', { name: 'Abrir asistente PoliRent' }))
    const entrada = screen.getByRole('textbox', { name: 'Escribe una pregunta o describe tu proyecto' })
    await user.type(entrada, '¿Qué recursos sirven para electrónica?')
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }))
    expect(await screen.findByText('Encontré recursos relacionados con tu consulta:')).toBeInTheDocument()
    expect(useConsultasStore.getState().porUsuario[usuario.correo]).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Borrar historial del asistente' }))
    const dialogo = within(screen.getByRole('alertdialog', { name: 'Borrar historial del asistente' }))
    await user.click(dialogo.getByRole('button', { name: 'Sí, borrar historial' }))

    expect(screen.getByText('¡Hola! ¿En qué te ayudo?')).toBeInTheDocument()
    expect(screen.queryByText('Encontré recursos relacionados con tu consulta:')).not.toBeInTheDocument()
    expect(useConsultasStore.getState().porUsuario[usuario.correo]).toBeUndefined()
  })

  test('/recursos redirige a la sección Recursos de la landing', () => {
    renderPanel('/recursos?categoria=tecnico')
    expect(screen.getByText('Landing')).toBeInTheDocument()
  })

  test('el buscador superior lleva al catálogo de la landing', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPanel()

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar recursos' }), 'arduino{Enter}')
    expect(screen.getByText('Landing')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\DetallePenalizacionEstudiante.jsx
================================================

import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import DialogoComprobante from '../components/DialogoComprobante.jsx'
import ImagenRecurso from '../components/recursos/ImagenRecurso.jsx'
import SelectorSeccionesPenalizacion from '../components/SelectorSeccionesPenalizacion.jsx'
import {
  cabeceraTablaPanel,
  botonAccionPanel,
  subtituloPaginaPanel,
  tarjetaPanel,
  tituloPaginaPanel,
  tituloSeccionPanel,
} from '../components/dashboard/comunes.jsx'
import { iconos } from '../components/layout/iconos.jsx'
import { obtenerMensajeError } from '../services/authService.js'
import { consultarMisPenalizaciones } from '../services/penalizacionService.js'
import { useAuthStore } from '../store/authStore.js'
import { etiquetaTipoPenalizacion, tieneEstadoPenalizacion } from '../utils/penalizaciones.js'

const ETIQUETAS_ESTADO = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  pagada: 'Pagada',
  anulada: 'Anulada',
  parcial: 'Parcial',
}

const SECCIONES = [
  { id: 'detalle', etiqueta: 'Detalle' },
  { id: 'recurso', etiqueta: 'Recurso' },
  { id: 'comprobante', etiqueta: 'Comprobante' },
]

const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

const formatearFechaHora = (fecha) => {
  if (!fecha) return '—'
  const valor = new Date(fecha)
  return Number.isNaN(valor.getTime())
    ? '—'
    : new Intl.DateTimeFormat('es-EC', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'America/Guayaquil',
    }).format(valor)
}

function DatoDetalle({ etiqueta, valor }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{etiqueta}</dt>
      <dd className="mt-1 break-words text-sm font-medium text-polirent-deep dark:text-white">{valor ?? '—'}</dd>
    </div>
  )
}

export default function DetallePenalizacionEstudiante() {
  const { id } = useParams()
  const { state } = useLocation()
  const usuario = useAuthStore((store) => store.usuario)
  const coincideId = useCallback(
    (item) => item?._id === id || item?.componentes?.some((componente) => componente.idOriginal === id),
    [id],
  )
  const penalizacionInicial = coincideId(state?.penalizacion) ? state.penalizacion : null
  const [datos, setDatos] = useState({
    cargando: !penalizacionInicial,
    error: '',
    penalizacion: penalizacionInicial,
  })
  const [penalizacionComprobante, setPenalizacionComprobante] = useState(null)
  const [mensajeExito, setMensajeExito] = useState('')
  const [seccionActiva, setSeccionActiva] = useState('detalle')

  useEffect(() => {
    const controlador = new AbortController()
    if (penalizacionInicial) {
      return () => controlador.abort()
    }

    consultarMisPenalizaciones({}, { signal: controlador.signal })
      .then((respuesta) => {
        if (!controlador.signal.aborted) {
          const encontrada = respuesta.penalizaciones?.find(coincideId) ?? null
          setDatos({
            cargando: false,
            error: encontrada ? '' : 'No se encontró la penalización solicitada.',
            penalizacion: encontrada,
          })
        }
      })
      .catch((error) => {
        if (!controlador.signal.aborted) {
          setDatos({ cargando: false, error: obtenerMensajeError(error), penalizacion: null })
        }
      })

    return () => controlador.abort()
  }, [id, penalizacionInicial, coincideId])

  const penalizacion = datos.penalizacion
  const recurso = penalizacion?.recurso

  return (
    <div className="mx-auto max-w-5xl space-y-6 motion-safe:animate-aparecer">
      <header className="space-y-4">
        <Link
          to="/penalizaciones"
          className="inline-flex items-center gap-2 text-sm font-semibold text-polirent-deep hover:text-polirent-cyan dark:text-slate-400 dark:hover:text-polirent-cyan"
        >
          <Icon size={18} className="rotate-180">{iconos.derecha}</Icon>
          Volver a mis penalizaciones
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className={tituloPaginaPanel}>Detalle de penalización</h1>
            <p className={subtituloPaginaPanel}>Este módulo te permite consultar el cálculo, estado y comprobantes relacionados con esta penalización.</p>
          </div>
          {penalizacion && (
            <SelectorSeccionesPenalizacion
              secciones={SECCIONES}
              activa={seccionActiva}
              onCambiar={setSeccionActiva}
              idBase="penalizacion-estudiante"
            />
          )}
        </div>
      </header>

      {mensajeExito && <Alerta tipo="exito">{mensajeExito}</Alerta>}
      {datos.cargando && <p role="status" className="text-sm text-slate-500 dark:text-slate-400">Cargando detalle…</p>}
      {datos.error && <Alerta>{datos.error}</Alerta>}

      {penalizacion && (
        <div
          id="penalizacion-estudiante-panel"
          role="tabpanel"
          aria-labelledby={`penalizacion-estudiante-tab-${seccionActiva}`}
          tabIndex={0}
          className="space-y-6 focus-visible:outline-2 focus-visible:outline-polirent-cyan"
        >
          {seccionActiva === 'detalle' && (
            <>
          <section aria-labelledby="titulo-detalle-penalizacion" className={`${tarjetaPanel} p-5 sm:p-7`}>
            <h2 id="titulo-detalle-penalizacion" className={tituloSeccionPanel}>Detalle de penalización</h2>
            <div className="mt-5">
              <h3 className="text-sm font-bold text-polirent-deep dark:text-slate-100">Datos del estudiante</h3>
              <dl className="mt-3 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                <DatoDetalle etiqueta="Estudiante" valor={[usuario?.nombres, usuario?.apellidos].filter(Boolean).join(' ') || 'No disponible'} />
                <DatoDetalle etiqueta="Correo" valor={usuario?.correo ?? 'No disponible'} />
                <DatoDetalle etiqueta="Cédula" valor={usuario?.cedula ?? 'No disponible'} />
              </dl>
            </div>
            <hr role="separator" className="my-5 border-polirent-cyan/20 dark:border-polirent-cyan/15" />
            <div>
              <h3 className="text-sm font-bold text-polirent-deep dark:text-slate-100">Datos de la penalización</h3>
              <dl className="mt-3 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              <DatoDetalle etiqueta="ID" valor={penalizacion._id} />
              <DatoDetalle etiqueta="Fecha de registro" valor={formatearFechaHora(penalizacion.fechaRegistro ?? penalizacion.createdAt)} />
              <DatoDetalle etiqueta="Tipo" valor={etiquetaTipoPenalizacion(penalizacion)} />
              <DatoDetalle etiqueta="Días de atraso" valor={penalizacion.diasAtraso ?? 'No aplica'} />
              <DatoDetalle etiqueta="Horas de atraso" valor={penalizacion.horasAtraso ?? 'No aplica'} />
              <DatoDetalle etiqueta="Monto" valor={formatearMoneda(penalizacion.monto)} />
              {penalizacion.componentes?.length > 0 && (
                <DatoDetalle etiqueta="Saldo pendiente o en revisión" valor={formatearMoneda(penalizacion.montoPendiente)} />
              )}
              <DatoDetalle etiqueta="Estado" valor={ETIQUETAS_ESTADO[penalizacion.estado] ?? penalizacion.estado} />
              <DatoDetalle etiqueta="Fecha de pago" valor={penalizacion.fechaPago ? formatearFechaHora(penalizacion.fechaPago) : 'No registrada'} />
              <DatoDetalle etiqueta="Motivo de anulación" valor={penalizacion.motivoAnulacion || 'No aplica'} />
              <DatoDetalle etiqueta="Motivo de rechazo del comprobante" valor={penalizacion.motivoRechazoComprobante || 'No aplica'} />
              <div className="sm:col-span-2 lg:col-span-3">
                <DatoDetalle etiqueta="Descripción" valor={penalizacion.descripcion || 'Sin descripción'} />
              </div>
            </dl>
            </div>
          </section>

            </>
          )}

          {seccionActiva === 'recurso' && (
          <section aria-labelledby="titulo-recurso-penalizacion" className={`${tarjetaPanel} p-5 sm:p-7`}>
            <h2 id="titulo-recurso-penalizacion" className={tituloSeccionPanel}>Recurso asociado</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
              <ImagenRecurso recurso={recurso} className="h-48 w-full rounded-xl" />
              <dl className="grid content-start gap-4 sm:grid-cols-2">
                <DatoDetalle etiqueta="Recurso" valor={recurso?.nombre ?? 'Recurso eliminado'} />
                <DatoDetalle etiqueta="Precio del recurso" valor={Number(recurso?.precio) > 0 ? formatearMoneda(recurso.precio) : 'Sin precio registrado'} />
              </dl>
            </div>
          </section>
          )}

          {seccionActiva === 'comprobante' && <section aria-labelledby="titulo-comprobante-penalizacion" className={`${tarjetaPanel} p-5 sm:p-7`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="titulo-comprobante-penalizacion" className={tituloSeccionPanel}>Comprobante de pago</h2>
              {tieneEstadoPenalizacion(penalizacion, ['pendiente', 'en_revision']) && (
                <button
                  type="button"
                  onClick={() => setPenalizacionComprobante(penalizacion)}
                  className={botonAccionPanel}
                >
                  Subir comprobante
                </button>
              )}
            </div>
            {penalizacion.componentes?.length > 0 ? (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className={`text-xs font-bold ${cabeceraTablaPanel}`}>
                    <tr>
                      {['Concepto', 'Estado', 'Monto', 'Comprobante'].map((columna) => (
                        <th key={columna} scope="col" className="px-5 py-3">{columna}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {penalizacion.componentes.map((componente, indice) => (
                      <tr key={componente.idOriginal ?? `${componente.tipo}-${indice}`} className="text-slate-700 dark:text-slate-300">
                        <td className="px-5 py-3 font-semibold">{etiquetaTipoPenalizacion(componente)}</td>
                        <td className="px-5 py-3">{ETIQUETAS_ESTADO[componente.estado] ?? componente.estado}</td>
                        <td className="whitespace-nowrap px-5 py-3">{formatearMoneda(componente.monto)}</td>
                        <td className="max-w-64 px-5 py-3">
                          {componente.comprobante?.url ? (
                            <div className="space-y-1">
                              <a className="font-semibold text-polirent-deep underline dark:text-polirent-cyan" href={componente.comprobante.url} target="_blank" rel="noopener noreferrer">
                                Ver comprobante
                              </a>
                              <p className="text-xs">Método: {componente.comprobante.metodoPago === 'transferencia' ? 'Transferencia' : 'Depósito'}</p>
                              <p className="break-words text-xs">Referencia: {componente.comprobante.referencia || 'No indicada'}</p>
                              <p className="text-xs">Enviado: {formatearFechaHora(componente.comprobante.subidoEn)}</p>
                              <p className="break-words text-xs">Observaciones: {componente.comprobante.observaciones || 'No indicadas'}</p>
                            </div>
                          ) : 'No hay comprobante registrado.'}
                          {componente.motivoRechazoComprobante && (
                            <p className="mt-1 break-words text-xs text-amber-700 dark:text-amber-300">
                              Rechazado: {componente.motivoRechazoComprobante}
                            </p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : penalizacion.comprobante?.url ? (
              <div className="mt-5 grid gap-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
                <a
                  href={penalizacion.comprobante.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir comprobante de pago en una pestaña nueva"
                  className="block overflow-hidden rounded-xl ring-1 ring-slate-200 dark:ring-slate-700"
                >
                  <img
                    src={penalizacion.comprobante.url}
                    alt="Comprobante de pago"
                    className="h-48 w-full object-cover"
                  />
                </a>
                <dl className="grid content-start gap-4 sm:grid-cols-2">
                  <DatoDetalle etiqueta="Referencia" valor={penalizacion.comprobante.referencia || 'No indicada'} />
                  <DatoDetalle etiqueta="Método de pago" valor={penalizacion.comprobante.metodoPago === 'transferencia' ? 'Transferencia' : 'Depósito'} />
                  <DatoDetalle etiqueta="Enviado el" valor={formatearFechaHora(penalizacion.comprobante.subidoEn)} />
                  <div className="sm:col-span-2">
                    <DatoDetalle etiqueta="Observaciones" valor={penalizacion.comprobante.observaciones || 'Sin observaciones'} />
                  </div>
                </dl>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                {penalizacion.motivoRechazoComprobante
                  ? `Comprobante rechazado: ${penalizacion.motivoRechazoComprobante}`
                  : 'No hay un comprobante registrado.'}
              </p>
            )}
          </section>}
        </div>
      )}

      <DialogoComprobante
        penalizacion={penalizacionComprobante}
        onCerrar={() => setPenalizacionComprobante(null)}
        onExito={(mensaje) => {
          setMensajeExito(mensaje || 'Comprobante enviado para revisión')
          setPenalizacionComprobante(null)
          setDatos((actuales) => ({ ...actuales, cargando: true }))
          consultarMisPenalizaciones()
            .then((respuesta) => {
              const encontrada = respuesta.penalizaciones?.find(coincideId) ?? null
              setDatos({ cargando: false, error: '', penalizacion: encontrada })
            })
            .catch((error) => setDatos({ cargando: false, error: obtenerMensajeError(error), penalizacion }))
        }}
      />
    </div>
  )
}


================================================

ARCHIVO: src\pages\DetallePrestamo.jsx
================================================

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


================================================

ARCHIVO: src\pages\DetalleRecurso.jsx
================================================

import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import FormularioSolicitud from '../components/prestamos/FormularioSolicitud.jsx'
import DialogoReserva from '../components/prestamos/DialogoReserva.jsx'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import EtiquetaEstado from '../components/recursos/EtiquetaEstado.jsx'
import ImagenRecurso from '../components/recursos/ImagenRecurso.jsx'
import { icons } from '../components/auth/authStyles.jsx'
import { obtenerRecurso } from '../services/recursoService.js'
import { obtenerTerminosPrestamo } from '../services/prestamoService.js'
import { obtenerMensajeError } from '../services/authService.js'
import { esAdministrador, useAuthStore } from '../store/authStore.js'
import { buscarCategoria } from '../utils/recursos.jsx'
import useMisPrestamos from '../hooks/useMisPrestamos.js'
import {
  ESTADOS_ACTIVOS,
  mensajeMaximoSolicitudes,
  mensajeSolicitudesActivas,
} from '../utils/prestamos.js'

const fecha = (iso) => (iso ? new Date(iso).toLocaleDateString('es-EC', { dateStyle: 'long' }) : '—')
const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

/* ---------- Bloque de reserva: formulario, aviso de no disponible o acceso para invitados ---------- */
function Reserva({ recurso, conSesion }) {
  const location = useLocation()
  if (!conSesion) {
    return (
      <div className="space-y-3 text-sm text-slate-500 dark:text-slate-300">
        <p className="font-semibold text-polirent-deep dark:text-white">¿Deseas realizar una reserva?</p>
        <p>Inicia sesión con tu cuenta institucional o regístrate si aún no tienes una.</p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/login"
            state={{ desde: `${location.pathname}#solicitar` }}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-polirent-cyan/50 px-4 py-2 text-sm font-semibold text-polirent-deep transition-colors hover:bg-polirent-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:text-polirent-cyan dark:hover:bg-slate-800"
          >
            Iniciar sesión para reservar
          </Link>
          <Link
            to="/registro"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-polirent-cyan/50 px-4 py-2 text-sm font-semibold text-polirent-deep transition-colors hover:bg-polirent-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:text-polirent-cyan dark:hover:bg-slate-800"
          >
            Registrarse
          </Link>
        </div>
      </div>
    )
  }
  if (recurso.estado === 'mantenimiento') {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-300">
        Este recurso no está disponible en este momento porque está en mantenimiento. Vuelve a consultarlo más tarde.
      </p>
    )
  }
  return <ReservaEstudiante recurso={recurso} />
}

function ReservaEstudiante({ recurso }) {
  const { cargando, error, prestamos, recargar } = useMisPrestamos()
  const [reservaAbierta, setReservaAbierta] = useState(false)
  const [terminos, setTerminos] = useState(null)
  const [errorTerminos, setErrorTerminos] = useState('')
  const [reintentosTerminos, setReintentosTerminos] = useState(0)
  const botonReservarRef = useRef(null)
  const cerrarReserva = useCallback(() => setReservaAbierta(false), [])

  useEffect(() => {
    const controlador = new AbortController()
    obtenerTerminosPrestamo({ signal: controlador.signal })
      .then((datos) => {
        if (!controlador.signal.aborted) setTerminos(datos)
      })
      .catch((e) => {
        if (!controlador.signal.aborted) setErrorTerminos(obtenerMensajeError(e))
      })
    return () => controlador.abort()
  }, [reintentosTerminos])

  const maximo = Number(terminos?.maxSolicitudesActivas) || 5
  const activas = prestamos.filter((prestamo) => ESTADOS_ACTIVOS.includes(prestamo.estado)).length
  let contenidoReserva

  if (cargando || (!terminos && !errorTerminos)) {
    contenidoReserva = <p role="status" className="text-sm text-slate-500 dark:text-slate-400">Verificando tus solicitudes…</p>
  } else if (errorTerminos) {
    contenidoReserva = (
      <div className="space-y-3" role="alert">
        <Alerta>{errorTerminos}</Alerta>
        <button
          type="button"
          onClick={() => {
            setErrorTerminos('')
            setTerminos(null)
            setReintentosTerminos((actual) => actual + 1)
          }}
          className="text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan"
        >
          Reintentar carga
        </button>
      </div>
    )
  } else if (error) {
    contenidoReserva = (
      <div className="space-y-3">
        <Alerta>{`No pudimos verificar si tienes solicitudes activas. ${error || errorTerminos}`}</Alerta>
        <button type="button" onClick={recargar} className="text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
          Reintentar verificación
        </button>
      </div>
    )
  } else if (activas >= maximo) {
    const prestamoActivo = prestamos.find((prestamo) => ESTADOS_ACTIVOS.includes(prestamo.estado))
    contenidoReserva = (
      <div className="space-y-3">
        <Alerta>{mensajeMaximoSolicitudes(maximo)}</Alerta>
        <Link
          to={prestamoActivo?._id ? `/solicitudes/${prestamoActivo._id}` : '/solicitudes'}
          className="inline-flex text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan"
        >
          Ver mis solicitudes activas
        </Link>
      </div>
    )
  } else {
    contenidoReserva = <FormularioSolicitud recurso={recurso} terminosInicial={terminos} onCancelar={cerrarReserva} />
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 rounded-2xl border border-polirent-cyan/25 bg-polirent-cyan/5 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-polirent-cyan/20 dark:bg-slate-900/60">
        <div>
          <h3 className="font-semibold text-polirent-deep dark:text-white">¿Deseas realizar una reserva?</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            La disponibilidad se comprueba para las fechas que elijas.
          </p>
          {!cargando && !error && !errorTerminos && terminos && activas > 0 && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{mensajeSolicitudesActivas(activas, maximo)}</p>
          )}
        </div>
        <button
          ref={botonReservarRef}
          type="button"
          onClick={() => setReservaAbierta(true)}
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-polirent-deep px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
        >
          Realizar reserva
        </button>
      </div>
      {reservaAbierta && (
        <DialogoReserva recurso={recurso} onCerrar={cerrarReserva} botonActivadorRef={botonReservarRef}>
          {contenidoReserva}
        </DialogoReserva>
      )}
    </div>
  )
}

/* ---------- Detalle de un recurso del catálogo ---------- */
export default function DetalleRecurso() {
  const { id } = useParams()
  const { hash } = useLocation()
  const token = useAuthStore((state) => state.token)
  const usuario = useAuthStore((state) => state.usuario)
  const [{ recurso, error }, setResultado] = useState({ recurso: null, error: '' })
  const [imagenAmpliada, setImagenAmpliada] = useState(false)
  const botonImagen = useRef(null)
  const botonCerrarImagen = useRef(null)

  useEffect(() => {
    let vigente = true
    obtenerRecurso(id)
      .then((recurso) => vigente && setResultado({ recurso, error: '' }))
      .catch((e) => vigente && setResultado({ recurso: null, error: obtenerMensajeError(e) }))
    return () => {
      vigente = false
    }
  }, [id])

  // "Reservar" desde las recomendaciones llega con #solicitar
  useEffect(() => {
    if (recurso && hash === '#solicitar') document.getElementById('solicitar')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
  }, [recurso, hash])

  useEffect(() => {
    if (!imagenAmpliada) return undefined
    const overflowAnterior = document.body.style.overflow
    const imagenActivadora = botonImagen.current
    document.body.style.overflow = 'hidden'
    botonCerrarImagen.current?.focus()
    return () => {
      document.body.style.overflow = overflowAnterior
      imagenActivadora?.focus()
    }
  }, [imagenAmpliada])

  const volver = (
    <Link to="/#recursos" className="inline-flex items-center gap-2 text-sm font-semibold text-polirent-deep hover:text-polirent-cyan dark:text-slate-400 dark:hover:text-polirent-cyan">
      <Icon size={18}>{icons.back}</Icon> Volver al catálogo
    </Link>
  )

  if (error) {
    return (
      <div className="space-y-4">
        {volver}
        <Alerta>{error}</Alerta>
      </div>
    )
  }
  if (!recurso) {
    return (
      <div role="status" aria-label="Cargando recurso" className="mx-auto w-full max-w-5xl animate-pulse overflow-hidden rounded-3xl bg-polirent-surface shadow-sm ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:ring-polirent-cyan/20">
        <div className="grid gap-6 p-5 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.75fr)] md:items-center md:p-8">
          <div className="space-y-4">
            <div className="h-4 w-1/4 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-8 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-20 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="border-t border-polirent-cyan/20 p-5 dark:border-polirent-cyan/15 md:p-8">
          <div className="mx-auto h-64 max-w-3xl rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    )
  }

  const categoria = buscarCategoria(recurso.categoria)
  return (
    <div className="space-y-6">
      {volver}
      <article className="mx-auto w-full max-w-5xl overflow-hidden rounded-3xl bg-polirent-surface shadow-sm ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:ring-polirent-cyan/20">
        <section aria-label="Información del recurso" className="grid gap-6 p-5 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.75fr)] md:items-center md:gap-8 md:p-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-polirent-cyan/10 px-2.5 py-1 text-xs font-bold tracking-wider text-polirent-deep uppercase ring-1 ring-polirent-cyan/25 dark:text-polirent-cyan">
                <Icon size={14}>{categoria.icono}</Icon>
                {categoria.etiqueta}
              </span>
              <EtiquetaEstado estado={recurso.estado} />
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-polirent-cyan">{recurso.nombre}</h1>
            <p className="mt-4 leading-relaxed whitespace-pre-line text-slate-500 dark:text-slate-300">
              {recurso.descripcion || 'Este recurso aún no tiene descripción.'}
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-polirent-cyan/20 pt-6 text-sm dark:border-polirent-cyan/15">
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Unidades disponibles</dt>
                <dd className="mt-1 font-semibold text-polirent-deep dark:text-white">
                  {recurso.cantidadDisponible ?? recurso.cantidad ?? 1}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Registrado</dt>
                <dd className="mt-1 font-semibold text-polirent-deep dark:text-white">{fecha(recurso.createdAt)}</dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Precio de reposición</dt>
                <dd className="mt-1 font-semibold text-polirent-deep dark:text-polirent-lime">
                  {Number(recurso.precio) > 0 ? formatearMoneda(recurso.precio) : 'Sin precio registrado'}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Última actualización</dt>
                <dd className="mt-1 font-semibold text-polirent-deep dark:text-white">{fecha(recurso.updatedAt)}</dd>
              </div>
            </dl>
            {esAdministrador(usuario) && (
              <Link
                to={`/admin/recursos/${recurso._id}/editar`}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-polirent-cyan/50 px-4 py-2 text-sm font-semibold text-polirent-deep transition-colors hover:bg-polirent-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:text-polirent-cyan dark:hover:bg-slate-800"
              >
                Editar recurso
              </Link>
            )}
          </div>
          {recurso.imagen ? (
            <button
              ref={botonImagen}
              type="button"
              onClick={() => setImagenAmpliada(true)}
              aria-label={`Ampliar imagen de ${recurso.nombre}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-polirent-cyan"
            >
              <ImagenRecurso recurso={recurso} tamanoIcono={72} ajusteImagen="contain" className="aspect-[4/3] w-full rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-transform duration-300 group-hover:scale-[1.02] dark:bg-slate-800 dark:ring-slate-800" />
              <span className="absolute right-3 bottom-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-semibold text-white">
                Toca para ampliar
              </span>
            </button>
          ) : (
            <ImagenRecurso recurso={recurso} tamanoIcono={72} ajusteImagen="contain" className="aspect-[4/3] w-full rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-800" />
          )}
        </section>
        {!esAdministrador(usuario) && (
          <section
            id="solicitar"
            aria-label="Reserva del recurso"
            className="scroll-mt-24 border-t border-polirent-cyan/20 p-5 dark:border-polirent-cyan/15 md:p-8"
          >
            <div className="mx-auto max-w-3xl">
              <Reserva recurso={recurso} conSesion={Boolean(token)} />
            </div>
          </section>
        )}
      </article>
      {imagenAmpliada && recurso.imagen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ampliada de ${recurso.nombre}`}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-4 bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={(evento) => {
            if (evento.target === evento.currentTarget) setImagenAmpliada(false)
          }}
          onKeyDown={(evento) => {
            if (evento.key === 'Escape') setImagenAmpliada(false)
            if (evento.key === 'Tab') {
              evento.preventDefault()
              botonCerrarImagen.current?.focus()
            }
          }}
        >
          <button
            ref={botonCerrarImagen}
            type="button"
            onClick={() => setImagenAmpliada(false)}
            aria-label="Cerrar imagen ampliada"
            className="absolute top-4 right-4 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Cerrar
          </button>
          <img
            src={recurso.imagen}
            alt={`Imagen ampliada: ${recurso.nombre}`}
            className="max-h-[85dvh] max-w-[min(90vw,80rem)] rounded-2xl object-contain shadow-2xl"
          />
          <p className="text-sm text-slate-200">Presiona Escape o toca fuera de la imagen para cerrar.</p>
        </div>
      )}
    </div>
  )
}


================================================

ARCHIVO: src\pages\Home.jsx
================================================

import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import NavbarSitio, { container, Logo } from '../components/layout/NavbarSitio.jsx'
import CatalogoRecursos from '../components/recursos/CatalogoRecursos.jsx'
import { useAuthStore } from '../store/authStore.js'

/* ---------- Iconos propios de la landing ---------- */
const icons = {
  sparkles: <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  book: (
    <>
      <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
      <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="4" width="16" height="11" rx="2" />
      <path d="M2 19h20" />
    </>
  ),
  brain: (
    <>
      <path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 1 5 3 3 0 0 0 4 4 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z" />
      <path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-1 5 3 3 0 0 1-4 4 3 3 0 0 1-3-3" />
      <path d="M9 8h1M14 8h1M8 13h2M14 13h2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16 14a5 5 0 0 1 5 5" />
    </>
  ),
  check: <path d="m5 12 5 5L20 7" />,
  form: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  box: (
    <>
      <path d="M12 2 3 7v10l9 5 9-5V7z" />
      <path d="m3 7 9 5 9-5M12 12v10" />
    </>
  ),
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" />
      <path d="m8 12 3 3 5-6" stroke="#fff" />
    </>
  ),
  cap: (
    <>
      <path d="M2 9 12 4l10 5-10 5z" />
      <path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  login: (
    <>
      <path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" />
      <path d="M10 17l5-5-5-5M15 12H3" />
    </>
  ),
}

const SOCIAL_PATHS = {
  facebook:
    'M12 2a10 10 0 0 0-1.6 19.9V14.9H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2z',
  instagram:
    'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21 7.6c-.1-1.6-.4-3-1.6-4.1C18.3 2.4 16.9 2 15.3 2H8.7c-1.6.1-3 .4-4.1 1.6C3.4 4.6 3 6 3 7.6v8.8c.1 1.6.4 3 1.6 4.1 1.1 1.1 2.5 1.5 4.1 1.5h6.6c1.6 0 3-.4 4.1-1.5 1.1-1.1 1.5-2.5 1.6-4.1zm-2 9.9a3.3 3.3 0 0 1-1.9 1.9c-1.3.5-4.4.4-5.1.4s-3.9.1-5.1-.4a3.3 3.3 0 0 1-1.9-1.9C4.5 16.2 4.6 13 4.6 12s-.1-4.2.4-5.5A3.3 3.3 0 0 1 6.9 4.6C8.2 4.1 11.3 4.2 12 4.2s3.9-.1 5.1.4a3.3 3.3 0 0 1 1.9 1.9c.5 1.3.4 4.4.4 5.5s.1 4.2-.4 5.5z',
  youtube:
    'M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z',
  x: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z',
  linkedin:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z',
}

/* ---------- Clases reutilizables ---------- */
const btn =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan'
const btnPrimary = `${btn} bg-polirent-cyan text-[#012434] shadow-lg shadow-polirent-cyan/25 hover:bg-[#68d2e3]`
const btnOutline = `${btn} border border-polirent-cyan/60 text-polirent-deep hover:bg-polirent-cyan/10 dark:text-polirent-cyan`
const btnGhost = `${btn} border border-white/40 text-white hover:bg-white/10`

/* ---------- Datos ---------- */
const FEATURES = [
  {
    icon: 'laptop',
    tone: 'bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-cyan',
    title: 'Recursos variados',
    text: 'Recursos técnicos, académicos y recreativos en un solo catálogo.',
  },
  {
    icon: 'brain',
    tone: 'bg-polirent-pink/15 text-polirent-deep dark:bg-polirent-pink/10 dark:text-polirent-pink',
    title: 'Recomendaciones inteligentes',
    text: 'Encuentra lo que necesitas según tu perfil y proyectos.',
  },
  {
    icon: 'shield',
    tone: 'bg-polirent-lime/50 text-polirent-deep dark:bg-polirent-lime/15 dark:text-polirent-lime',
    title: 'Proceso seguro y fácil',
    text: 'Solicita, recibe y devuelve de forma rápida y confiable.',
  },
  {
    icon: 'users',
    tone: 'bg-polirent-deep/10 text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-cyan',
    title: 'Asociaciones estudiantiles',
    text: 'Recursos administrados por las asociaciones de estudiantes de la EPN.',
  },
]

const BENEFITS = [
  'Ahorra tiempo en la búsqueda de recursos.',
  'Aprovecha al máximo los recursos disponibles.',
  'Impulsa tus ideas y proyectos.',
]

const STEPS = [
  { icon: 'search', title: 'Explora', text: 'Busca entre nuestros recursos disponibles.' },
  { icon: 'form', title: 'Solicita', text: 'Completa el formulario de préstamo.' },
  { icon: 'box', title: 'Recibe', text: 'Confirma la disponibilidad y recoge tu recurso.' },
  { icon: 'checkCircle', title: 'Devuelve', text: 'Finaliza el proceso y ayuda a otros estudiantes.' },
]

/* ---------- Componente ---------- */
export default function Home() {
  const { hash } = useLocation()
  const autenticado = useAuthStore((state) => Boolean(state.token))
  const esEstudiante = useAuthStore((state) => Boolean(state.token) && state.usuario?.rol === 'estudiante')

  // Al llegar desde otra página con /#seccion (navbar, "Volver al catálogo", buscador del panel)
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView?.({ block: 'start' })
  }, [hash])

  return (
    <div className="min-h-screen bg-polirent-surface dark:bg-slate-950">
      <NavbarSitio />

      <main>
        {/* HERO */}
        <section
          id="inicio"
          className="relative isolate overflow-hidden bg-polirent-deep bg-[url('/images/hero-campus.jpg')] bg-cover bg-center"
        >
          {/* Capa de degradado para legibilidad */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#012434] via-polirent-deep/90 to-[#026580]/40" />
          <div className="absolute -top-24 right-0 -z-10 h-96 w-96 rounded-full bg-polirent-pink/20 blur-3xl" />

          <div className={`${container} grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-12`}>
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-polirent-cyan/15 px-4 py-2 text-sm font-semibold text-polirent-cyan ring-1 ring-polirent-cyan/40">
                <Icon size={16}>{icons.book}</Icon>
                Préstamo de Recursos EPN
              </span>
              <h1 className="mt-4 text-4xl leading-tight font-extrabold tracking-tight text-polirent-cyan sm:text-5xl">
                Tu proyecto, nuestras <span className="block text-polirent-lime">herramientas</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
                Gestiona el préstamo de recursos técnicos, académicos y recreativos de
                las asociaciones estudiantiles de la Escuela Politécnica Nacional y recibe
                recomendaciones inteligentes según tus necesidades académicas.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link to={autenticado ? '/perfil' : '/registro'} className={`${btnPrimary} px-6 py-3`}>
                  Comenzar ahora <Icon size={18}>{icons.arrow}</Icon>
                </Link>
                {/* Baja a la sección "Recursos" de esta misma página (la del menú superior) */}
                <a href="#recursos" className={`${btnGhost} px-6 py-3`}>
                  Explorar recursos <Icon size={18}>{icons.search}</Icon>
                </a>
              </div>
            </div>

            {/* Ilustración decorativa */}
            <div className="relative hidden h-72 lg:block" aria-hidden="true">
              <p className="absolute top-0 right-0 -rotate-6 font-script text-4xl leading-tight font-bold text-white">
                ¡Haz realidad
                <br />
                <span className="ml-4 border-b-2 border-white pb-1">tus ideas!</span>
              </p>
              <div className="absolute right-8 bottom-0 flex flex-col items-end gap-1">
                {['INNOVACIÓN', 'APRENDIZAJE', 'DESARROLLO'].map((t, i) => (
                  <span
                    key={t}
                    className="rounded-md bg-gradient-to-r from-polirent-cyan to-polirent-deep px-6 py-2 text-sm font-bold tracking-wider text-[#012434] shadow-xl ring-1 ring-white/20"
                    style={{ transform: `rotate(${4 - i * 2}deg)`, marginRight: `${i * 12}px` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-6 left-10 grid h-28 w-28 place-items-center rounded-3xl bg-white/10 text-white ring-1 ring-white/20 backdrop-blur">
                <Icon size={56} stroke={1.4}>{icons.laptop}</Icon>
              </div>
              <div className="absolute top-20 left-40 grid h-20 w-20 place-items-center rounded-2xl bg-polirent-lime text-polirent-deep shadow-xl">
                <Icon size={40} stroke={1.6}>{icons.cap}</Icon>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-10">
          <div className={`${container} grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0`}>
            {FEATURES.map((f, i) => (
              <article
                key={f.title}
                className={`flex items-start gap-5 ${i > 0 ? 'lg:border-l lg:border-slate-200 lg:pl-8 dark:lg:border-slate-800' : ''} ${
                  i < FEATURES.length - 1 ? 'lg:pr-6' : ''
                }`}
              >
                <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${f.tone}`}>
                  <Icon size={30} stroke={1.8}>{icons[f.icon]}</Icon>
                </div>
                <div>
                  <h3 className="mt-1 text-[15px] font-bold text-polirent-cyan">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{f.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* RECURSOS: catálogo completo del backend */}
        <section id="recursos" aria-labelledby="titulo-recursos" className="scroll-mt-16 py-10">
          <div className={container}>
            <h2 id="titulo-recursos" className="text-2xl font-extrabold text-polirent-cyan">
              Recursos
            </h2>
            <p className="mt-2 mb-6 text-sm text-slate-500 dark:text-slate-400">
              Recursos técnicos, académicos y recreativos de las asociaciones estudiantiles, con su disponibilidad en tiempo real.
            </p>
            <CatalogoRecursos />
          </div>
        </section>

        {/* POR QUÉ + CÓMO FUNCIONA */}
        <section className="pb-6">
          <div className={`${container} grid gap-5 xl:grid-cols-2`}>
            {/* ¿Por qué usar el sistema? */}
            <article
              id="sobre"
              className="grid gap-6 rounded-2xl bg-polirent-surface p-4 ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:ring-polirent-cyan/15 md:grid-cols-[1fr_1.1fr] md:p-4"
            >
              <div className="relative min-h-52 overflow-hidden rounded-xl bg-gradient-to-br from-polirent-deep to-polirent-cyan bg-[url('/images/students.jpg')] bg-cover bg-center">
                <div className="absolute inset-0 bg-gradient-to-br from-[#012434]/70 to-transparent" />
                <p className="absolute top-6 left-5 -rotate-12 font-script text-3xl leading-tight font-bold text-white">
                  Más recursos,
                  <br />
                  <span className="border-b-4 border-polirent-lime">más aprendizaje</span>
                </p>
              </div>
              <div className="py-2 pr-2">
                <h2 className="text-xl font-extrabold text-polirent-cyan">¿Por qué usar el sistema?</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Sabemos que cada proyecto académico necesita herramientas diferentes.
                  Por eso, te ofrecemos una plataforma que te permite acceder a recursos
                  de forma fácil, rápida y con recomendaciones personalizadas.
                </p>
                <ul className="mt-5 space-y-3">
                  {BENEFITS.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                      <Icon size={18} stroke={2.5} className="shrink-0 text-polirent-cyan">
                        {icons.check}
                      </Icon>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* ¿Cómo funciona? */}
            <article
              id="como-funciona"
              className="rounded-2xl bg-polirent-surface p-5 ring-1 ring-polirent-cyan/25 dark:bg-slate-900 dark:ring-polirent-cyan/15"
            >
              <h2 className="text-xl font-extrabold text-polirent-cyan">¿Cómo funciona?</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                En pocos pasos podrás acceder a los recursos que necesitas.
              </p>
              <ol className="mt-7 grid grid-cols-2 gap-y-8 sm:grid-cols-4">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="relative flex flex-col items-center px-2 text-center">
                    <div className="relative grid h-16 w-16 place-items-center rounded-full bg-polirent-cyan/15 text-polirent-deep dark:bg-polirent-cyan/10 dark:text-polirent-cyan">
                      <span className="absolute -top-1 -left-1 grid h-5 w-5 place-items-center rounded-full bg-polirent-lime text-[11px] font-bold text-polirent-deep">
                        {i + 1}
                      </span>
                      <Icon size={30} stroke={2.2}>{icons[s.icon]}</Icon>
                    </div>
                    <h4 className="mt-4 text-sm font-bold text-polirent-cyan">{s.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.text}</p>
                    {i < STEPS.length - 1 && (
                      <Icon
                        size={20}
                        className="absolute top-6 -right-2.5 hidden text-polirent-cyan sm:block"
                      >
                        {icons.arrow}
                      </Icon>
                    )}
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </section>

        {/* RECOMENDACIONES */}
        <section id="recomendaciones" className="scroll-mt-16 pb-10">
          <div className={container}>
            <div className="grid items-center gap-6 rounded-2xl bg-polirent-surface p-6 shadow-sm ring-1 ring-polirent-cyan/25 md:grid-cols-[auto_1fr] md:p-8 dark:bg-slate-900 dark:ring-polirent-cyan/15">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-polirent-deep text-polirent-cyan">
                <Icon size={34} stroke={1.8}>{icons.sparkles}</Icon>
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-polirent-cyan">Recomendaciones inteligentes</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Describe tu proyecto académico o práctica y el sistema te sugerirá recursos similares o
                  complementarios disponibles en las asociaciones, para que no se te escape ninguna herramienta útil.
                </p>
                {esEstudiante ? (
                  <Link to="/recomendaciones" className={`${btnOutline} mt-4 px-5 py-2 text-sm`}>
                    Probar recomendaciones <Icon size={16}>{icons.arrow}</Icon>
                  </Link>
                ) : (
                  !autenticado && (
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/login" className="font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
                      Inicia sesión
                    </Link>{' '}
                    o{' '}
                    <Link to="/registro" className="font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
                      regístrate
                    </Link>{' '}
                    para recibir recomendaciones y reservar recursos.
                  </p>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-polirent-deep">
          {/* Silueta de montaña decorativa */}
          <svg
            className="pointer-events-none absolute right-0 bottom-0 h-24 w-80 text-polirent-cyan/20"
            viewBox="0 0 320 100"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 100 70 60l30 12 60-50 25 15 20-12 55 40 60 15v20z" />
          </svg>
          <div className={`${container} relative flex flex-col gap-6 py-7 md:flex-row md:items-center md:justify-between`}>
            <div className="flex items-start gap-5">
              <Icon size={40} stroke={1.6} className="shrink-0 text-polirent-cyan">
                {icons.cap}
              </Icon>
              <div>
                <h2 className="text-xl font-extrabold text-polirent-cyan">Sé parte de esta iniciativa</h2>
                <p className="mt-1 text-sm text-slate-300">
                  La innovación también se construye con las herramientas adecuadas.
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Únete y aprovecha todo lo que el sistema tiene para ti.
                </p>
              </div>
            </div>
            {!autenticado && (
              <div className="flex flex-wrap gap-4 md:mr-24">
                <Link to="/registro" className={`${btnPrimary} px-8 py-2.5 text-sm`}>
                  <Icon size={16}>{icons.user}</Icon> Registrarse
                </Link>
                <Link to="/login" className={`${btnGhost} border-polirent-cyan/60 px-6 py-2.5 text-sm`}>
                  <Icon size={16}>{icons.login}</Icon> Iniciar sesión
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contacto" className="bg-[#012434]">
        <div className={`${container} flex flex-col items-center gap-6 py-6 text-center md:flex-row md:justify-between md:text-left`}>
          <Logo light />
          <p className="text-xs leading-relaxed text-slate-300 md:text-center">
            Sistema de Préstamo de Recursos – EPN
            <br />
            Más recursos, más aprendizaje.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex gap-4">
              {Object.entries(SOCIAL_PATHS).map(([name, d]) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="text-white transition-colors hover:text-polirent-cyan"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={d} />
                  </svg>
                </a>
              ))}
            </div>
            <span className="hidden h-6 w-px bg-white/20 sm:block" />
            <span className="text-[11px] text-slate-400">
              © {new Date().getFullYear()} EPN. Todos los derechos reservados.
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}


================================================

ARCHIVO: src\pages\Login.jsx
================================================

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout, { Field } from '../components/auth/AuthLayout.jsx'
import { btnPrimary, inputClass } from '../components/auth/authStyles.jsx'
import PasswordInput from '../components/auth/PasswordInput.jsx'
import Alerta from '../components/Alerta.jsx'
import { regla, validarContrasenaLogin, validarCorreoLogin } from '../utils/validaciones.js'
import { iniciarSesion, obtenerMensajeError } from '../services/authService.js'
import { rutaInicio, useAuthStore } from '../store/authStore.js'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const guardarSesion = useAuthStore((state) => state.iniciarSesion)
  const [errorServidor, setErrorServidor] = useState('')
  // Mensaje que llega desde el registro o el restablecimiento de clave
  const mensajeExito = location.state?.mensaje

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: { correo: '', contrasena: '' } })

  const onSubmit = async ({ correo, contrasena }) => {
    setErrorServidor('')
    try {
      const respuesta = await iniciarSesion({ correo: correo.trim(), password: contrasena })
      if (!respuesta.token) {
        setErrorServidor('El servidor no devolvió un token de sesión. Inténtalo nuevamente.')
        return
      }
      guardarSesion({ token: respuesta.token, usuario: respuesta.usuario })
      navigate(location.state?.desde || rutaInicio(respuesta.usuario), { replace: true })
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  return (
    <AuthLayout
      title="Iniciar sesión"
      subtitle="Ingresa con tu cuenta de PoliRent para gestionar tus préstamos."
      footer={
        <>
          ¿Aún no tienes cuenta?{' '}
          <Link to="/registro" className="font-semibold text-brand-600 hover:underline">
            Regístrate
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 dark:bg-slate-900 dark:ring-slate-800"
      >
        {!errorServidor && <Alerta tipo="exito">{mensajeExito}</Alerta>}
        <Alerta>{errorServidor}</Alerta>

        <Field id="correo" label="Correo electrónico" icon="mail" error={errors.correo?.message}>
          <input
            id="correo"
            type="email"
            autoComplete="email"
            placeholder="usuario@epn.edu.ec"
            maxLength={100}
            aria-invalid={!!errors.correo}
            aria-describedby={errors.correo ? 'correo-error' : undefined}
            className={inputClass(errors.correo)}
            {...register('correo', { validate: regla(validarCorreoLogin) })}
          />
        </Field>

        <Field id="contrasena" label="Contraseña" icon="lock" error={errors.contrasena?.message}>
          <PasswordInput
            id="contrasena"
            autoComplete="current-password"
            placeholder="••••••••"
            error={errors.contrasena?.message}
            {...register('contrasena', { validate: regla(validarContrasenaLogin) })}
            maxLength={72}
          />
        </Field>

        <div className="-mt-2 text-right">
          <Link to="/recuperar-clave" className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <button type="submit" className={btnPrimary} disabled={isSubmitting}>
          {isSubmitting ? 'Ingresando…' : 'Iniciar sesión'}
        </button>
      </form>
    </AuthLayout>
  )
}


================================================

ARCHIVO: src\pages\MisPenalizaciones.jsx
================================================

import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import { TarjetaResumen } from '../components/dashboard/Resumen.jsx'
import {
  cabeceraTablaPanel,
  Esqueleto,
  subtituloPaginaPanel,
  tarjetaPanel,
  tituloPaginaPanel,
  tituloSeccionPanel,
} from '../components/dashboard/comunes.jsx'
import { iconos } from '../components/layout/iconos.jsx'
import DialogoComprobante from '../components/DialogoComprobante.jsx'
import { obtenerMensajeError } from '../services/authService.js'
import { consultarMisPenalizaciones } from '../services/penalizacionService.js'
import { etiquetaTipoPenalizacion } from '../utils/penalizaciones.js'

const ETIQUETAS_ESTADO = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  pagada: 'Pagada',
  anulada: 'Anulada',
  parcial: 'Parcial',
}

const formatearMoneda = (monto) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(monto) || 0)

const formatearFecha = (fecha) => {
  if (!fecha) return '—'
  const valor = new Date(fecha)
  return Number.isNaN(valor.getTime())
    ? '—'
    : new Intl.DateTimeFormat('es-EC', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(valor)
}

export default function MisPenalizaciones() {
  const [version, setVersion] = useState(0)
  const [datos, setDatos] = useState({
    cargando: true,
    error: '',
    total: 0,
    totalAdeudado: 0,
    totalEnRevision: 0,
    totalAtrasoEnCurso: 0,
    atrasoEnCurso: [],
    penalizaciones: [],
  })
  const [penalizacionComprobante, setPenalizacionComprobante] = useState(null)
  const [mensajeExito, setMensajeExito] = useState('')

  useEffect(() => {
    const controlador = new AbortController()
    const { signal } = controlador

    consultarMisPenalizaciones({}, { signal })
      .then((respuesta) => {
        if (!signal.aborted) {
          setDatos({
            cargando: false,
            error: '',
            total: respuesta.total ?? respuesta.penalizaciones?.length ?? 0,
            totalAdeudado: respuesta.totalAdeudado ?? 0,
            totalEnRevision: respuesta.totalEnRevision ?? 0,
            totalAtrasoEnCurso: respuesta.totalAtrasoEnCurso ?? 0,
            atrasoEnCurso: respuesta.atrasoEnCurso ?? [],
            penalizaciones: respuesta.penalizaciones ?? [],
          })
        }
      })
      .catch((error) => {
        if (!signal.aborted) {
          setDatos((actuales) => ({
            ...actuales,
            cargando: false,
            error: obtenerMensajeError(error),
          }))
        }
      })

    return () => controlador.abort()
  }, [version])

  const reintentar = useCallback(() => {
    setDatos((actuales) => ({ ...actuales, cargando: true, error: '' }))
    setVersion((actual) => actual + 1)
  }, [])

  const metricas = [
    {
      titulo: 'Total adeudado',
      valor: formatearMoneda(datos.totalAdeudado),
      detalle: 'pendientes y en revisión',
      icono: iconos.bolsa,
      tono: 'bg-polirent-deep text-white shadow-polirent-deep/30',
    },
    {
      titulo: 'Atraso en curso',
      valor: formatearMoneda(datos.totalAtrasoEnCurso),
      detalle: `${datos.atrasoEnCurso.length} ${datos.atrasoEnCurso.length === 1 ? 'préstamo vencido' : 'préstamos vencidos'}`,
      icono: iconos.reloj,
      tono: 'bg-polirent-cyan text-[#012434] shadow-polirent-cyan/30',
    },
    {
      titulo: 'Penalizaciones registradas',
      valor: datos.total,
      detalle: 'en tu historial',
      icono: iconos.historial,
      tono: 'bg-polirent-pink text-polirent-deep shadow-polirent-pink/30',
    },
    {
      titulo: 'En revisión',
      valor: formatearMoneda(datos.totalEnRevision),
      detalle: 'comprobantes pendientes de verificación',
      icono: iconos.reloj,
      tono: 'bg-polirent-lime text-polirent-deep shadow-polirent-lime/30',
    },
  ]

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <header>
        <h1 className={tituloPaginaPanel}>Mis penalizaciones</h1>
        <p className={subtituloPaginaPanel}>
          Este módulo te permite revisar tus saldos pendientes, atrasos en curso y el historial de penalizaciones.
        </p>
      </header>

      {mensajeExito && <Alerta tipo="exito">{mensajeExito}</Alerta>}

      {datos.error ? (
        <div className="space-y-3">
          <Alerta>{datos.error}</Alerta>
          <button
            type="button"
            onClick={reintentar}
            className="rounded-lg bg-polirent-deep px-4 py-2 text-sm font-semibold text-white hover:bg-[#01384f] focus-visible:outline-2 focus-visible:outline-polirent-cyan dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
          >
            Reintentar
          </button>
        </div>
      ) : (
        <>
          <section aria-label="Resumen de penalizaciones" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metricas.map((metrica) => (
              <TarjetaResumen key={metrica.titulo} {...metrica} cargando={datos.cargando} />
            ))}
          </section>

          <section aria-labelledby="titulo-atrasos-en-curso" className={`${tarjetaPanel} overflow-hidden`}>
            <div className="p-5">
              <h2 id="titulo-atrasos-en-curso" className={tituloSeccionPanel}>
                Atrasos en curso
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Montos calculados al día de hoy para préstamos que aún no se han devuelto.
              </p>
            </div>

            {datos.cargando ? (
              <div className="space-y-2 px-5 pb-5" role="status" aria-label="Cargando atrasos">
                {[0, 1].map((fila) => <Esqueleto key={fila} className="h-12" />)}
              </div>
            ) : !datos.atrasoEnCurso.length ? (
              <p className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400">No tienes atrasos en curso.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <caption className="sr-only">Préstamos con atraso y monto acumulado</caption>
                  <thead className={`text-xs font-bold ${cabeceraTablaPanel}`}>
                    <tr>
                      {['Recurso', 'Precio del recurso', 'Días de atraso', 'Monto acumulado'].map((columna) => (
                        <th key={columna} scope="col" className="px-5 py-3">{columna}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {datos.atrasoEnCurso.map((atraso) => (
                      <tr key={atraso.prestamo} className="text-slate-700 dark:text-slate-300">
                        <td className="px-5 py-3 font-medium text-polirent-deep dark:text-white">
                          {atraso.recurso?.nombre ?? 'Recurso eliminado'}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3">
                          {Number(atraso.recurso?.precio) > 0
                            ? formatearMoneda(atraso.recurso.precio)
                            : 'Sin precio registrado'}
                        </td>
                        <td className="px-5 py-3">{atraso.diasAtraso}</td>
                        <td className="px-5 py-3 font-semibold">{formatearMoneda(atraso.montoAcumulado)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section aria-labelledby="titulo-historial-penalizaciones" className={`${tarjetaPanel} overflow-hidden`}>
            <div className="p-5">
              <h2 id="titulo-historial-penalizaciones" className={tituloSeccionPanel}>
                Historial de penalizaciones
              </h2>
            </div>

            {datos.cargando ? (
              <div className="space-y-2 px-5 pb-5" role="status" aria-label="Cargando penalizaciones">
                {[0, 1, 2].map((fila) => <Esqueleto key={fila} className="h-12" />)}
              </div>
            ) : !datos.penalizaciones.length ? (
              <p className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400">Aún no tienes penalizaciones registradas.</p>
            ) : (
              <div className="max-h-[36rem] overflow-y-auto overflow-x-hidden">
                <table className="w-full table-fixed text-left text-xs">
                  <caption className="sr-only">Historial de penalizaciones del estudiante</caption>
                  <colgroup>
                    <col className="w-[4%]" />
                    <col className="w-[10%]" />
                    <col className="w-[12%]" />
                    <col className="w-[9%]" />
                    <col className="w-[11%]" />
                    <col className="w-[19%]" />
                    <col className="w-[8%]" />
                    <col className="w-[9%]" />
                    <col className="w-[10%]" />
                    <col className="w-[8%]" />
                  </colgroup>
                  <thead className={`sticky top-0 text-xs font-bold ${cabeceraTablaPanel}`}>
                    <tr>
                      {['ID', 'Fecha', 'Recurso', 'Precio del recurso', 'Tipo', 'Descripción', 'Monto', 'Estado', 'Fecha de pago', 'Acciones'].map((columna) => (
                        <th
                          key={columna}
                          scope="col"
                          className={`break-words px-1 py-3 ${columna === 'Acciones' ? 'whitespace-nowrap' : ''}`}
                        >
                          {columna}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {datos.penalizaciones.map((penalizacion, indice) => (
                      <tr key={penalizacion._id} className="align-top text-slate-700 dark:text-slate-300">
                        <td className="break-words px-1 py-3">{indice + 1}</td>
                        <td className="whitespace-nowrap px-1 py-3">{formatearFecha(penalizacion.fechaRegistro ?? penalizacion.createdAt)}</td>
                        <td className="break-words px-1 py-3 font-medium text-polirent-deep dark:text-white">
                          {penalizacion.recurso?.nombre ?? 'Recurso eliminado'}
                        </td>
                        <td className="break-words px-1 py-3">
                          {Number(penalizacion.recurso?.precio) > 0
                            ? formatearMoneda(penalizacion.recurso.precio)
                            : 'Sin precio registrado'}
                        </td>
                        <td className="break-words px-1 py-3">{etiquetaTipoPenalizacion(penalizacion)}</td>
                        <td className="break-words px-1 py-3">{penalizacion.descripcion || '—'}</td>
                        <td className="break-words px-1 py-3 font-semibold">{formatearMoneda(penalizacion.monto)}</td>
                        <td className="break-words px-1 py-3">
                          {ETIQUETAS_ESTADO[penalizacion.estado] ?? penalizacion.estado}
                        </td>
                        <td className="whitespace-nowrap px-1 py-3">{formatearFecha(penalizacion.fechaPago)}</td>
                        <td className="px-1 py-3">
                          <div className="flex justify-center">
                            <Link
                              to={`/penalizaciones/${penalizacion._id}`}
                              state={{ penalizacion }}
                              aria-label={`Ver detalle de la penalización de ${penalizacion.recurso?.nombre ?? 'el recurso'}`}
                              title="Ver detalle"
                              className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-polirent-cyan/30 text-polirent-deep transition-colors hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polirent-cyan dark:border-polirent-cyan/20 dark:text-slate-300 dark:hover:bg-polirent-cyan/10 dark:hover:text-polirent-cyan"
                            >
                              <Icon size={17}>{iconos.ojo}</Icon>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
      <DialogoComprobante
        penalizacion={penalizacionComprobante}
        onCerrar={() => setPenalizacionComprobante(null)}
        onExito={(mensaje) => {
          setMensajeExito(mensaje || 'Comprobante enviado para revisión')
          setPenalizacionComprobante(null)
          setDatos((actuales) => ({ ...actuales, cargando: true, error: '' }))
          setVersion((actual) => actual + 1)
        }}
      />
    </div>
  )
}


================================================

ARCHIVO: src\pages\MisPenalizaciones.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import MisPenalizaciones from './MisPenalizaciones.jsx'
import DetallePenalizacionEstudiante from './DetallePenalizacionEstudiante.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import RutaProtegida from '../components/routes/RutaProtegida.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as penalizacionService from '../services/penalizacionService.js'

vi.mock('../services/penalizacionService.js', () => ({
  consultarMisPenalizaciones: vi.fn(),
  listarPenalizaciones: vi.fn(),
  pagarPenalizacion: vi.fn(),
  anularPenalizacion: vi.fn(),
  enviarComprobante: vi.fn(),
}))
vi.mock('../services/notificacionService.js', () => ({
  listarNotificaciones: vi.fn().mockResolvedValue({ notificaciones: [] }),
  marcarNotificacionLeida: vi.fn(),
  marcarTodasNotificacionesLeidas: vi.fn(),
}))
vi.mock('../components/recomendaciones/AsistenteFlotante.jsx', () => ({ default: () => null }))

const usuario = {
  id: '1',
  nombres: 'Jairo',
  apellidos: 'Maigua',
  correo: 'jairo.maigua@epn.edu.ec',
  cedula: '1712345675',
  rol: 'estudiante',
}
const respuesta = {
  total: 1,
  totalAdeudado: 12,
  totalAtrasoEnCurso: 3,
  atrasoEnCurso: [
    {
      prestamo: 'prestamo-1',
      recurso: { _id: 'recurso-1', nombre: 'Laptop de laboratorio', precio: 600 },
      diasAtraso: 2,
      montoAcumulado: 3,
    },
  ],
  penalizaciones: [
    {
      _id: 'penalizacion-1',
      tipo: 'danio',
      monto: 12,
      dias: undefined,
      descripcion: 'Daño en el equipo',
      estado: 'pendiente',
      createdAt: '2026-11-10T10:00:00.000Z',
      recurso: { _id: 'recurso-1', nombre: 'Laptop de laboratorio', precio: 600 },
      prestamo: 'prestamo-1',
    },
  ],
}
const respuestaConComprobante = {
  ...respuesta,
  totalEnRevision: 12,
  penalizaciones: [
    {
      ...respuesta.penalizaciones[0],
      estado: 'en_revision',
      comprobante: {
        url: 'https://ejemplo.test/comprobante.png',
        referencia: 'TRX-123',
        metodoPago: 'transferencia',
        observaciones: 'Transferencia del día',
        subidoEn: '2026-11-11T10:00:00.000Z',
      },
    },
  ],
}
const respuestaCompuesta = {
  total: 1,
  totalAdeudado: 4,
  totalEnRevision: 0,
  penalizaciones: [{
    _id: 'pen-compuesta',
    tipo: 'compuesta',
    monto: 10,
    montoPendiente: 4,
    montoPagado: 6,
    descripcion: 'Recurso dañado; atraso',
    estado: 'parcial',
    createdAt: '2026-11-10T10:00:00.000Z',
    recurso: { _id: 'recurso-1', nombre: 'Laptop de laboratorio', precio: 600 },
    componentes: [
      { idOriginal: 'pen-antigua', tipo: 'danio', monto: 6, estado: 'pagada', descripcion: 'Daño reportado' },
      { idOriginal: 'pen-atraso', tipo: 'atraso', monto: 4, estado: 'pendiente', descripcion: 'Atraso de 1 hora' },
    ],
  }],
}

const renderEn = (ruta = '/penalizaciones') =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/login" element={<p>Iniciar sesión</p>} />
        <Route element={<AppLayout />}>
          <Route element={<RutaProtegida roles={['estudiante']} />}>
            <Route path="/penalizaciones" element={<MisPenalizaciones />} />
            <Route path="/penalizaciones/:id" element={<DetallePenalizacionEstudiante />} />
          </Route>
        </Route>
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
  penalizacionService.consultarMisPenalizaciones.mockResolvedValue(respuesta)
  penalizacionService.enviarComprobante.mockResolvedValue({ msg: 'Comprobante enviado, el administrador lo revisará' })
})

describe('Mis penalizaciones', () => {
  test('muestra el estado parcial y el saldo pendiente al subir un comprobante', async () => {
    const user = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones.mockResolvedValue(respuestaCompuesta)
    renderEn()

    const historial = within(await screen.findByRole('table', { name: 'Historial de penalizaciones del estudiante' }))
    expect(historial.getByText('Daño + Atraso')).toBeInTheDocument()
    expect(historial.getByText('Parcial')).toBeInTheDocument()
    expect(historial.queryByRole('button', { name: 'Subir comprobante' })).not.toBeInTheDocument()
    await user.click(historial.getByRole('link', { name: 'Ver detalle de la penalización de Laptop de laboratorio' }))
    await user.click(await screen.findByRole('tab', { name: 'Comprobante' }))
    await user.click(await screen.findByRole('button', { name: 'Subir comprobante' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    expect(dialogo.getByText(/\$.*4,00/)).toBeInTheDocument()
  })

  test('omite el desglose por concepto en el detalle de la penalización', async () => {
    const user = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones.mockResolvedValue(respuestaCompuesta)
    renderEn()

    await user.click(await screen.findByRole('link', { name: 'Ver detalle de la penalización de Laptop de laboratorio' }))
    expect(screen.queryByRole('heading', { name: 'Desglose por concepto' })).not.toBeInTheDocument()
    expect(screen.queryByText('Daño reportado')).not.toBeInTheDocument()
    expect(screen.queryByText('Atraso de 1 hora')).not.toBeInTheDocument()
  })

  test('muestra los comprobantes de cada concepto en la sección de pago', async () => {
    const user = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones.mockResolvedValue({
      ...respuestaCompuesta,
      penalizaciones: [{
        ...respuestaCompuesta.penalizaciones[0],
        componentes: [
          {
            ...respuestaCompuesta.penalizaciones[0].componentes[0],
            comprobante: {
              url: 'https://ejemplo.test/danio.png',
              referencia: 'TRX-DANIO',
              metodoPago: 'transferencia',
              subidoEn: '2026-11-11T10:00:00.000Z',
            },
          },
          respuestaCompuesta.penalizaciones[0].componentes[1],
        ],
      }],
    })
    renderEn()

    await user.click(await screen.findByRole('link', { name: 'Ver detalle de la penalización de Laptop de laboratorio' }))
    await user.click(await screen.findByRole('tab', { name: 'Comprobante' }))

    expect(await screen.findByRole('link', { name: 'Ver comprobante' }))
      .toHaveAttribute('href', 'https://ejemplo.test/danio.png')
    expect(screen.getByText(/TRX-DANIO/)).toBeInTheDocument()
    expect(screen.getByText('No hay comprobante registrado.')).toBeInTheDocument()
  })

  test('muestra la deuda, el atraso en curso y el historial personal', async () => {
    renderEn()

    expect(screen.getByRole('heading', { level: 1, name: 'Mis penalizaciones' })).toBeInTheDocument()
    const resumen = within(await screen.findByRole('region', { name: 'Resumen de penalizaciones' }))
    expect(resumen.getByText('Total adeudado').closest('article')).toHaveTextContent('$12,00')
    expect(resumen.getByText('Atraso en curso').closest('article')).toHaveTextContent('$3,00')

    const atrasos = within(screen.getByRole('table', { name: 'Préstamos con atraso y monto acumulado' }))
    expect(atrasos.getByText('Laptop de laboratorio')).toBeInTheDocument()
    expect(atrasos.getAllByText('$600,00').length).toBeGreaterThan(0)
    expect(atrasos.getByText('2')).toBeInTheDocument()

    const tablaHistorial = screen.getByRole('table', { name: 'Historial de penalizaciones del estudiante' })
    expect(tablaHistorial).toHaveClass('table-fixed')
    expect(tablaHistorial.parentElement).toHaveClass('overflow-x-hidden')
    const historial = within(tablaHistorial)
    expect(historial.getByText('Daño')).toBeInTheDocument()
    expect(historial.getByText('Daño en el equipo')).toBeInTheDocument()
    expect(historial.getByText('Pendiente')).toBeInTheDocument()
    expect(historial.getByText('10/11/2026')).toBeInTheDocument()
    expect(historial.getAllByText('$600,00').length).toBeGreaterThan(0)
    expect(historial.getAllByRole('columnheader').map((header) => header.textContent))
      .not.toContain('Días')
    expect(historial.getAllByRole('columnheader').map((header) => header.textContent))
      .not.toContain('Motivo de anulación')
    expect(historial.getAllByRole('columnheader').map((header) => header.textContent))
      .not.toContain('Comprobante')
    expect(historial.getByRole('link', { name: 'Ver detalle de la penalización de Laptop de laboratorio' }))
      .toHaveAttribute('href', '/penalizaciones/penalizacion-1')
    expect(penalizacionService.consultarMisPenalizaciones).toHaveBeenCalledWith(
      {},
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
  })

  test('incluye el acceso en la barra lateral y lo marca como activo', () => {
    renderEn()
    const enlace = within(screen.getByRole('navigation', { name: 'Principal' }))
      .getByRole('link', { name: 'Mis penalizaciones' })
    expect(enlace).toHaveAttribute('href', '/penalizaciones')
    expect(enlace).toHaveAttribute('aria-current', 'page')
  })

  test('abre el detalle completo desde el ojito de acciones', async () => {
    const usuarioInterfaz = userEvent.setup()
    renderEn()

    await usuarioInterfaz.click(await screen.findByRole(
      'link',
      { name: 'Ver detalle de la penalización de Laptop de laboratorio' },
    ))

    expect(await screen.findByRole('heading', { level: 1, name: 'Detalle de penalización' })).toBeInTheDocument()
    expect(screen.getByText('Días de atraso')).toBeInTheDocument()
    expect(screen.getByText('Motivo de anulación')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Datos del estudiante' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Datos de la penalización' })).toBeInTheDocument()
    expect(screen.getAllByText('Jairo Maigua')).toHaveLength(2)
    expect(screen.getByText('jairo.maigua@epn.edu.ec')).toBeInTheDocument()
    expect(screen.getAllByRole('separator')).toHaveLength(1)
    const pestanas = screen.getByRole('tablist', { name: 'Secciones de la penalización' })
    expect(within(pestanas).getAllByRole('tab')).toHaveLength(3)
    expect(within(pestanas).getAllByRole('tab').map((pestana) => pestana.textContent))
      .toEqual(['Detalle', 'Recurso', 'Comprobante'])

    const pestanaDetalle = within(pestanas).getByRole('tab', { name: 'Detalle' })
    const pestanaRecurso = within(pestanas).getByRole('tab', { name: 'Recurso' })
    await usuarioInterfaz.click(pestanaDetalle)
    await usuarioInterfaz.keyboard('{ArrowRight}')
    expect(pestanaRecurso).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('heading', { name: 'Recurso asociado' })).toBeInTheDocument()
    expect(screen.getByText('Laptop de laboratorio')).toBeInTheDocument()

    await usuarioInterfaz.click(within(pestanas).getByRole('tab', { name: 'Comprobante' }))
    expect(screen.getByRole('heading', { name: 'Comprobante de pago' })).toBeInTheDocument()
    expect(screen.getByText('No hay un comprobante registrado.')).toBeInTheDocument()
  })

  test('permite enviar un comprobante sin referencia y muestra el estado y el total en revisión', async () => {
    const usuarioInterfaz = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones
      .mockResolvedValueOnce(respuesta)
      .mockResolvedValueOnce(respuestaConComprobante)
    renderEn()

    await usuarioInterfaz.click(await screen.findByRole(
      'link',
      { name: 'Ver detalle de la penalización de Laptop de laboratorio' },
    ))
    await usuarioInterfaz.click(await screen.findByRole('tab', { name: 'Comprobante' }))
    await usuarioInterfaz.click(await screen.findByRole('button', { name: 'Subir comprobante' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    expect(dialogo.getByText('Monto a depositar o transferir')).toBeInTheDocument()
    expect(dialogo.getByText(/\$.*12,00/)).toBeInTheDocument()
    await usuarioInterfaz.click(dialogo.getByRole('radio', { name: 'Transferencia' }))
    expect(dialogo.getByText('QR para transferencia')).toBeInTheDocument()
    await usuarioInterfaz.selectOptions(dialogo.getByRole('combobox', { name: 'Cuenta disponible' }), 'maigua')
    expect(dialogo.getByText('2212123186')).toBeInTheDocument()
    expect(dialogo.getAllByText('Maigua Aimacana Jairo Efrain')).toHaveLength(2)
    expect(dialogo.getByRole('img', { name: 'Código QR de pago para Maigua Aimacana Jairo Efrain' }))
      .toHaveAttribute('src', '/images/qr-pago-maigua.png')
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Siguiente' }))
    const progreso = within(dialogo.getByRole('navigation', { name: 'Progreso del formulario' }))
    expect(progreso.getByText('Comprobante').parentElement).toHaveAttribute('aria-current', 'step')
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Siguiente' }))
    expect(dialogo.getByRole('alert')).toHaveTextContent('Adjunta el comprobante de pago')
    const archivo = new File(['imagen'], 'pago.png', { type: 'image/png' })
    await usuarioInterfaz.upload(dialogo.getByLabelText(/Comprobante/), archivo)
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Siguiente' }))
    expect(progreso.getByText('Observaciones').parentElement).toHaveAttribute('aria-current', 'step')
    expect(dialogo.queryByLabelText(/Referencia/)).not.toBeInTheDocument()
    await usuarioInterfaz.type(dialogo.getByLabelText(/Observaciones/), 'Transferencia del día')
    await usuarioInterfaz.click(dialogo.getByRole('button', { name: 'Enviar comprobante' }))

    expect(penalizacionService.enviarComprobante).toHaveBeenCalledWith('penalizacion-1', {
      comprobante: archivo,
      metodoPago: 'transferencia',
      observaciones: 'Transferencia del día',
    })
    expect(await screen.findByText('TRX-123')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Comprobante de pago' }))
      .toHaveAttribute('src', 'https://ejemplo.test/comprobante.png')
  })

  test('muestra el motivo de rechazo para que el estudiante pueda corregir el comprobante', async () => {
    const usuarioInterfaz = userEvent.setup()
    penalizacionService.consultarMisPenalizaciones.mockResolvedValue({
      ...respuesta,
      penalizaciones: [{
        ...respuesta.penalizaciones[0],
        motivoRechazoComprobante: 'La imagen no es legible',
      }],
    })
    renderEn()

    await usuarioInterfaz.click(await screen.findByRole(
      'link',
      { name: 'Ver detalle de la penalización de Laptop de laboratorio' },
    ))
    expect(await screen.findByText('La imagen no es legible')).toBeInTheDocument()
    await usuarioInterfaz.click(screen.getByRole('tab', { name: 'Comprobante' }))
    expect(screen.getByRole('button', { name: 'Subir comprobante' })).toBeInTheDocument()
  })

  test('requiere sesión de estudiante para entrar', () => {
    useAuthStore.getState().cerrarSesion()
    renderEn()
    expect(screen.getByText('Iniciar sesión')).toBeInTheDocument()
    expect(penalizacionService.consultarMisPenalizaciones).not.toHaveBeenCalled()
  })
})


================================================

ARCHIVO: src\pages\MisSolicitudes.jsx
================================================

import { useCallback, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import FiltrosTablaAdmin from '../components/admin/FiltrosTablaAdmin.jsx'
import ImagenRecurso from '../components/recursos/ImagenRecurso.jsx'
import EtiquetaPrestamo from '../components/prestamos/EtiquetaPrestamo.jsx'
import DialogoCancelarPrestamo from '../components/prestamos/DialogoCancelarPrestamo.jsx'
import {
  cabeceraTablaPanel,
  Esqueleto,
  subtituloPaginaPanel,
  tarjetaPanel,
  tituloPaginaPanel,
} from '../components/dashboard/comunes.jsx'
import { iconos } from '../components/layout/iconos.jsx'
import useMisPrestamos from '../hooks/useMisPrestamos.js'
import {
  filtrarPrestamosAdmin,
  formatearFecha,
  PESTANAS_SOLICITUDES,
  puedeCancelar,
} from '../utils/prestamos.js'

const btnIcono =
  'grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-polirent-cyan/10 hover:text-polirent-deep focus-visible:outline-2 focus-visible:outline-polirent-cyan dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-polirent-cyan'
const btnCancelar =
  'hover:bg-red-50 hover:text-red-600 focus-visible:outline-red-500 dark:hover:bg-red-500/10 dark:hover:text-red-400'

const columnas = 'lg:grid lg:grid-cols-[6rem_minmax(0,1fr)_9rem_8rem_10rem] lg:items-center lg:gap-4'

/* ---------- Solicitudes del estudiante con su estado (HU-007) ---------- */
export default function MisSolicitudes() {
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const { cargando, error, prestamos, recargar } = useMisPrestamos()
  const [aCancelar, setACancelar] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  // el mensaje llega al crear una solicitud desde el detalle del recurso
  const [aviso, setAviso] = useState({ tipo: 'exito', texto: location.state?.mensaje ?? '' })

  const activa = PESTANAS_SOLICITUDES.some((p) => p.valor === params.get('estado')) ? params.get('estado') : 'todas'
  const estadosIncluidos = PESTANAS_SOLICITUDES.find((p) => p.valor === activa)?.estados
  const visibles = filtrarPrestamosAdmin(prestamos, { busqueda, estadosIncluidos: estadosIncluidos ?? undefined })
  const cerrarDialogo = useCallback(() => setACancelar(null), [])

  const onResultado = ({ tipo, texto }) => {
    setAviso({ tipo, texto })
    if (tipo === 'exito') recargar()
  }

  const elegir = (valor) => setParams(valor === 'todas' ? {} : { estado: valor }, { replace: true })
  const cambiarEstado = (valor) => elegir(valor || 'todas')

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <div>
        <h1 className={tituloPaginaPanel}>Mis Solicitudes</h1>
        <p className={subtituloPaginaPanel}>Este módulo te permite consultar el estado de tus solicitudes y gestionar tus préstamos.</p>
      </div>

      <Alerta tipo={aviso.tipo}>{aviso.texto}</Alerta>
      <Alerta>{error}</Alerta>

      <FiltrosTablaAdmin
        busqueda={busqueda}
        onBusqueda={setBusqueda}
        estado={activa === 'todas' ? '' : activa}
        onEstado={cambiarEstado}
        estados={PESTANAS_SOLICITUDES.filter((p) => p.valor !== 'todas')}
        etiquetaBusqueda="Buscar recurso..."
      />

      <section aria-label="Solicitudes" className={`${tarjetaPanel} overflow-hidden`}>
        <div
          className="scroll-tabla max-h-[70vh] overflow-y-auto overflow-x-hidden"
          role="region"
          aria-label="Lista de solicitudes"
          tabIndex={0}
        >
          <div className="scroll-progreso sticky top-0 z-20 -mb-[3px] h-[3px] bg-polirent-cyan" aria-hidden="true" />
          <div
            className={`sticky top-[3px] z-10 hidden border-b border-polirent-cyan/20 px-6 py-3 text-xs font-bold tracking-wide uppercase lg:grid dark:border-polirent-cyan/15 ${cabeceraTablaPanel} ${columnas}`}
            aria-hidden="true"
          >
            <span>ID</span>
            <span>Recurso</span>
            <span>Fecha solicitud</span>
            <span className="text-center">Estado</span>
            <span className="text-center">Acciones</span>
          </div>

          {cargando ? (
            <div className="space-y-3 p-4" role="status" aria-label="Cargando solicitudes">
              {[0, 1, 2, 3].map((i) => <Esqueleto key={i} className="h-16" />)}
            </div>
          ) : !visibles.length ? (
            <div className="px-6 py-14 text-center">
              <p className="font-script text-3xl font-bold text-polirent-cyan">
                {prestamos.length ? 'Nada por aquí…' : 'Aún no tienes solicitudes'}
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {prestamos.length
                  ? 'No hay solicitudes que coincidan con los filtros.'
                  : 'Explora el catálogo y solicita tu primer recurso.'}
              </p>
              {!prestamos.length && (
                <Link to="/#recursos" className="mt-4 inline-block text-sm font-semibold text-polirent-deep hover:underline dark:text-polirent-cyan">
                  Ir al catálogo
                </Link>
              )}
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibles.map((p, i) => {
                const recurso = p.recurso ?? { nombre: 'Recurso eliminado' }
                return (
                  <li
                    key={p._id}
                    className={`flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 motion-safe:animate-aparecer sm:px-6 ${columnas}`}
                    style={{ animationDelay: `${Math.min(i, 11) * 35}ms` }}
                  >
                    <span className="w-20 shrink-0 font-mono text-xs text-slate-500 sm:w-24 lg:w-auto dark:text-slate-400">
                      {i + 1}
                    </span>
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <ImagenRecurso recurso={recurso} tamanoIcono={18} className="h-12 w-12 shrink-0 rounded-lg" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-polirent-deep dark:text-white">{recurso.nombre}</span>
                        <span className="block text-xs text-slate-500 lg:hidden dark:text-slate-400">{formatearFecha(p.createdAt)}</span>
                      </span>
                    </div>
                    <span className="hidden whitespace-nowrap text-sm text-slate-500 lg:block dark:text-slate-400">{formatearFecha(p.createdAt)}</span>
                    <span className="flex justify-center">
                      <EtiquetaPrestamo estado={p.estado} />
                    </span>
                    <div className="ml-auto flex gap-1 lg:ml-0 lg:justify-center">
                      <Link
                        to={`/solicitudes/${p._id}`}
                        className={btnIcono}
                        aria-label={`Ver solicitud de ${recurso.nombre}`}
                        title="Ver solicitud"
                      >
                        <Icon size={18}>{iconos.ojo}</Icon>
                      </Link>
                      {puedeCancelar(p) && (
                        <button
                          type="button"
                          onClick={() => setACancelar(p)}
                          className={`${btnIcono} ${btnCancelar}`}
                          aria-label={`Cancelar solicitud de ${recurso.nombre}`}
                          title="Cancelar solicitud"
                        >
                          <Icon size={18}>{iconos.cerrar}</Icon>
                        </button>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>

      {!cargando && prestamos.length > 0 && (
        <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Icon size={14}>{iconos.reloj}</Icon>
          Puedes cancelar una solicitud mientras esté pendiente de revisión.
        </p>
      )}

      <DialogoCancelarPrestamo prestamo={aCancelar} onCerrar={cerrarDialogo} onResultado={onResultado} />
    </div>
  )
}


================================================

ARCHIVO: src\pages\Perfil.jsx
================================================

import { useEffect, useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { Field } from '../components/auth/AuthLayout.jsx'
import { btnSecondary, icons, inputClass } from '../components/auth/authStyles.jsx'
import {
  botonPanel,
  subtituloPaginaPanel,
  tarjetaPanel,
  tituloPaginaPanel,
  tituloSeccionPanel,
} from '../components/dashboard/comunes.jsx'
import PasswordInput from '../components/auth/PasswordInput.jsx'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import Avatar from '../components/Avatar.jsx'
import useFacultades from '../hooks/useFacultades.js'
import {
  codigoFacultad,
  regla,
  validarConfirmacion,
  validarContrasena,
  validarNombre,
  validarTelefono,
} from '../utils/validaciones.js'
import { actualizarPerfil, obtenerMensajeError, obtenerPerfil } from '../services/authService.js'
import { esAdministrador, useAuthStore } from '../store/authStore.js'

const tarjetaPerfil = `${tarjetaPanel} p-6 sm:p-8`
const btnGuardarPanel = `${botonPanel} w-full sm:w-auto`
const pestanaPanel = (activa) =>
  `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    activa
      ? 'bg-polirent-deep text-white shadow-sm dark:bg-polirent-cyan dark:text-[#012434]'
      : 'bg-polirent-cyan/10 text-polirent-deep hover:bg-polirent-cyan/20 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
  }`

const datosEditables = (u, facultades) => ({
  nombres: u?.nombres ?? '',
  apellidos: u?.apellidos ?? '',
  telefono: u?.telefono ?? '',
  facultad: codigoFacultad(u?.facultad, facultades),
})

const SECCIONES = [
  { valor: 'perfil', etiqueta: 'Perfil' },
  { valor: 'seguridad', etiqueta: 'Seguridad' },
  { valor: 'notificaciones', etiqueta: 'Notificaciones' },
]

/* ---------- Configuración de cuenta: ver y modificar perfil (HU-002) ---------- */
export default function Perfil() {
  const usuario = useAuthStore((state) => state.usuario)
  const actualizarUsuario = useAuthStore((state) => state.actualizarUsuario)
  const [errorCarga, setErrorCarga] = useState('')
  const [params, setParams] = useSearchParams()
  const seccion = SECCIONES.some((s) => s.valor === params.get('seccion')) ? params.get('seccion') : 'perfil'

  // Refresca los datos desde el backend al entrar (pueden haber cambiado en otro dispositivo)
  useEffect(() => {
    obtenerPerfil()
      .then(({ usuario }) => actualizarUsuario(usuario))
      .catch((error) => setErrorCarga(obtenerMensajeError(error)))
  }, [actualizarUsuario])

  return (
    <div className="mx-auto max-w-4xl space-y-6 motion-safe:animate-aparecer">
      <div>
        <h1 className={tituloPaginaPanel}>Configuración de cuenta</h1>
        <p className={subtituloPaginaPanel}>Este módulo te permite gestionar tu información personal y preferencias.</p>
      </div>

      <Alerta>{errorCarga}</Alerta>

      <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Secciones de la cuenta">
        {SECCIONES.map((s) => (
          <button
            key={s.valor}
            type="button"
            role="tab"
            id={`pestana-${s.valor}`}
            aria-selected={seccion === s.valor}
            aria-controls="panel-cuenta"
            onClick={() => setParams(s.valor === 'perfil' ? {} : { seccion: s.valor }, { replace: true })}
            className={pestanaPanel(seccion === s.valor)}
          >
            {s.etiqueta}
          </button>
        ))}
      </div>

      <div id="panel-cuenta" role="tabpanel" aria-labelledby={`pestana-${seccion}`}>
        {seccion === 'perfil' && <FormularioDatos usuario={usuario} onActualizado={actualizarUsuario} />}
        {seccion === 'seguridad' && <FormularioClave />}
        {seccion === 'notificaciones' && <PreferenciasNotificaciones />}
      </div>
    </div>
  )
}

function FormularioDatos({ usuario, onActualizado }) {
  const [errorServidor, setErrorServidor] = useState('')
  const [mensajeExito, setMensajeExito] = useState('')
  const { facultades, cargando: cargandoFacultades, error: errorFacultades, reintentar } = useFacultades()
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting, isDirty, dirtyFields },
  } = useForm({
    mode: 'onTouched',
    values: datosEditables(usuario, facultades),
    resetOptions: { keepDirtyValues: true },
  })
  const [nombres = '', apellidos = ''] = useWatch({
    control,
    name: ['nombres', 'apellidos'],
  })
  // `values` sincroniza el formulario cuando el usuario del store cambia (carga inicial o guardado)

  const onSubmit = async (form) => {
    setErrorServidor('')
    setMensajeExito('')
    try {
      const cambios = {}
      if (dirtyFields.nombres) cambios.nombres = form.nombres.trim()
      if (dirtyFields.apellidos) cambios.apellidos = form.apellidos.trim()
      if (dirtyFields.telefono) cambios.telefono = form.telefono
      const respuesta = await actualizarPerfil(cambios)
      onActualizado(respuesta.usuario)
      reset(datosEditables(respuesta.usuario, facultades))
      setMensajeExito(respuesta.msg)
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  const campo = (name, validador) => ({
    id: name,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: inputClass(errors[name]),
    ...register(name, { validate: regla(validador) }),
  })
  const facultadActual = datosEditables(usuario, facultades).facultad
  const facultadActualOficial = facultades.some((facultad) => facultad.codigo === facultadActual)

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={tarjetaPerfil} aria-labelledby="titulo-datos">
      <h2 id="titulo-datos" className={tituloSeccionPanel}>
        Información personal
      </h2>
      <div className="mt-5 grid gap-8 md:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="grid content-start gap-5 sm:grid-cols-2">
          <Alerta className="sm:col-span-2">{errorServidor}</Alerta>
          <Alerta tipo="exito" className="sm:col-span-2">{mensajeExito}</Alerta>
          {errorFacultades && (
            <div className="sm:col-span-2">
              <Alerta>{errorFacultades}</Alerta>
              <button type="button" onClick={reintentar} className="mt-2 text-sm font-semibold text-brand-600 hover:underline">
                Reintentar carga de facultades
              </button>
            </div>
          )}

          <Field id="nombres" label="Nombres" icon="user" tema="panel" error={errors.nombres?.message} hint={`${nombres.length}/30 caracteres`}>
            <input {...campo('nombres', (v) => validarNombre(v, 'El nombre', 30))} type="text" maxLength={30} autoComplete="given-name" />
          </Field>
          <Field id="apellidos" label="Apellidos" icon="user" tema="panel" error={errors.apellidos?.message} hint={`${apellidos.length}/30 caracteres`}>
            <input {...campo('apellidos', (v) => validarNombre(v, 'El apellido', 30))} type="text" maxLength={30} autoComplete="family-name" />
          </Field>
          <div className="sm:col-span-2">
            <Field id="correo" label="Correo electrónico" icon="mail" tema="panel" hint="El correo institucional no se puede modificar.">
              <input
                id="correo"
                type="email"
                value={usuario?.correo ?? ''}
                readOnly
                className={`${inputClass(false)} cursor-not-allowed bg-slate-50! text-slate-500! dark:bg-slate-800/60! dark:text-slate-400!`}
              />
            </Field>
          </div>
          <Field id="telefono" label="Teléfono" icon="phone" tema="panel" error={errors.telefono?.message}>
            <input {...campo('telefono', validarTelefono)} type="tel" inputMode="numeric" maxLength={10} autoComplete="tel" />
          </Field>
          <Field
            id="facultad"
            label="Facultad"
            icon="cap"
            tema="panel"
            hint={cargandoFacultades
              ? 'Cargando la facultad…'
              : facultadActual
                ? 'La facultad asociada a tu cuenta es de solo lectura.'
                : 'No hay una facultad registrada para esta cuenta.'}
          >
            <Controller
              name="facultad"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  id="facultad"
                  disabled
                  className={`${inputClass(false, true, true)} disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 dark:disabled:bg-slate-800/60 dark:disabled:text-slate-400`}
                >
                  <option value="" disabled>
                    Facultad no asignada
                  </option>
                  {facultadActual && !facultadActualOficial && (
                    <option value={facultadActual}>{usuario?.facultad}</option>
                  )}
                  {facultades.map((facultad) => (
                    <option key={facultad.codigo} value={facultad.codigo}>
                      {facultad.nombre}
                    </option>
                  ))}
                </select>
              )}
            />
            <Icon size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400">
              {icons.chevron}
            </Icon>
          </Field>
        </div>

        <aside className="order-first flex flex-col items-center gap-4 md:order-none">
          <div className="grid h-36 w-36 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
            <Avatar usuario={usuario} tamano="xl" />
          </div>
          <dl className="w-full space-y-3 rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-800/60">
            {[
              ['Cédula', usuario?.cedula],
              ['Rol', esAdministrador(usuario) ? 'Administrador' : 'Estudiante'],
            ].map(([titulo, valor]) => (
              <div key={titulo}>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">{titulo}</dt>
                <dd className="break-all font-semibold text-polirent-deep dark:text-white">{valor || '—'}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end dark:border-slate-800">
        <button type="button" onClick={() => reset()} disabled={isSubmitting || !isDirty} className={`${btnSecondary} disabled:opacity-50`}>
          Cancelar
        </button>
        <button type="submit" className={btnGuardarPanel} disabled={isSubmitting || !isDirty}>
          {isSubmitting ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </div>
    </form>
  )
}

function FormularioClave() {
  const setToken = useAuthStore((state) => state.setToken)
  const [errorServidor, setErrorServidor] = useState('')
  const [mensajeExito, setMensajeExito] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: { passwordActual: '', password: '', confirmarPassword: '' } })

  const password = register('password', { validate: regla(validarContrasena) })
  const onChangePassword = async (e) => {
    await password.onChange(e)
    if (getValues('confirmarPassword')) trigger('confirmarPassword')
  }

  const onSubmit = async ({ passwordActual, password }) => {
    setErrorServidor('')
    setMensajeExito('')
    try {
      const respuesta = await actualizarPerfil({ passwordActual, password })
      // el backend cierra las demás sesiones y entrega un token nuevo para esta
      if (respuesta.token) setToken(respuesta.token)
      reset()
      setMensajeExito('Contraseña actualizada. Se cerró la sesión en tus otros dispositivos.')
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={tarjetaPerfil} aria-labelledby="titulo-clave">
      <h2 id="titulo-clave" className={tituloSeccionPanel}>
        Cambiar contraseña
      </h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Alerta className="sm:col-span-2">{errorServidor}</Alerta>
        <Alerta tipo="exito" className="sm:col-span-2">{mensajeExito}</Alerta>

        <div className="sm:col-span-2">
          <Field id="passwordActual" label="Contraseña actual" icon="lock" tema="panel" error={errors.passwordActual?.message}>
            <PasswordInput
              id="passwordActual"
              autoComplete="current-password"
              error={errors.passwordActual?.message}
              {...register('passwordActual', { required: 'Ingresa tu contraseña actual.' })}
            />
          </Field>
        </div>
        <Field
          id="password"
          label="Nueva contraseña"
          icon="lock"
          tema="panel"
          error={errors.password?.message}
          hint="Mín. 8 y máx. 72 caracteres, con mayúscula, minúscula y número."
        >
          <PasswordInput
            id="password"
            autoComplete="new-password"
            error={errors.password?.message}
            {...password}
            maxLength={72}
            onChange={onChangePassword}
          />
        </Field>
        <Field id="confirmarPassword" label="Confirmar contraseña" icon="lock" tema="panel" error={errors.confirmarPassword?.message}>
          <PasswordInput
            id="confirmarPassword"
            autoComplete="new-password"
            error={errors.confirmarPassword?.message}
            {...register('confirmarPassword', { validate: regla(validarConfirmacion('password')) })}
          />
        </Field>
      </div>
      <div className="mt-6 flex justify-end">
        <button type="submit" className={btnGuardarPanel} disabled={isSubmitting}>
          {isSubmitting ? 'Actualizando…' : 'Actualizar contraseña'}
        </button>
      </div>
    </form>
  )
}

/* ---------- Preferencias de notificaciones (provisional: aún no existen en el backend) ---------- */
function PreferenciasNotificaciones() {
  const administrador = esAdministrador(useAuthStore((state) => state.usuario))
  const opciones = administrador
    ? [
      'Avisarme cuando se registre una penalización por un recurso prestado.',
      'Avisarme cuando se confirme o rechace el comprobante de pago de una penalización.',
    ]
    : [
      'Avisarme por correo cuando cambie el estado de una solicitud.',
      'Recordarme un día antes de la fecha de devolución.',
    ]
  return (
    <section className={tarjetaPerfil} aria-labelledby="titulo-notificaciones">
      <h2 id="titulo-notificaciones" className={tituloSeccionPanel}>
        Notificaciones
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {administrador
          ? 'Estas preferencias de pagos estarán disponibles próximamente. Mientras tanto, recibirás los avisos en la campana y por correo según la configuración del sistema.'
          : 'Estas preferencias estarán disponibles próximamente.'}
      </p>
      <ul className="mt-5 space-y-3">
        {opciones.map((opcion) => (
          <li key={opcion}>
            <label className="flex cursor-not-allowed items-start gap-3 text-sm text-slate-500 dark:text-slate-400">
              <input type="checkbox" disabled defaultChecked className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand-500" />
              {opcion}
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}


================================================

ARCHIVO: src\pages\Recomendaciones.jsx
================================================

import { useEffect, useRef, useState } from 'react'
import { ThinkingOrb } from 'thinking-orbs'
import Icon from '../components/Icon.jsx'
import DialogoConfirmacion from '../components/DialogoConfirmacion.jsx'
import { iconos } from '../components/layout/iconos.jsx'
import {
  subtituloPaginaPanel,
  tarjetaPanel,
  tituloPaginaPanel,
} from '../components/dashboard/comunes.jsx'
import PanelFiltros from '../components/recomendaciones/PanelFiltros.jsx'
import { ConsejosRapidos, ConsultasRecientes } from '../components/recomendaciones/PanelLateral.jsx'
import ModalCargaRecomendaciones from '../components/recomendaciones/ModalCargaRecomendaciones.jsx'
import { MensajeAsistente, MensajeUsuario } from '../components/recomendaciones/Mensajes.jsx'
import { obtenerRecomendaciones } from '../services/recomendacionService.js'
import { obtenerMensajeError } from '../services/authService.js'
import { useAuthStore } from '../store/authStore.js'
import { useConsultasStore } from '../store/consultasStore.js'
import { buscarCategoria } from '../utils/recursos.jsx'
import { CONTEXTO_MAX, horaActual, LIMITE_RECOMENDACIONES, validarContexto } from '../utils/recomendaciones.js'

const SIN_CONSULTAS = []

// Términos que el backend encontró en la consulta (sin repetir, máximo 6)
const terminosDetectados = (recomendaciones) =>
  [...new Set(recomendaciones.flatMap((r) => r.terminosCoincidentes ?? []))].slice(0, 6)

const respuestaAsistente = (recomendaciones, categoria) => {
  const filtro = categoria ? ` de tipo ${buscarCategoria(categoria).etiqueta.toLowerCase()}` : ''
  if (!recomendaciones.length) {
    return `No encontré recursos disponibles${filtro} relacionados con tu proyecto. Prueba a describirlo con otras palabras o menciona las herramientas que necesitas.`
  }
  const cuantos = recomendaciones.length === 1 ? 'el siguiente recurso' : `los siguientes ${recomendaciones.length} recursos`
  return `¡Perfecto! Para tu proyecto te recomiendo ${cuantos}${filtro}. Están ordenados del más al menos relevante:`
}

const mensajeBienvenida = () => ({ id: 0, autor: 'asistente', tipo: 'bienvenida', hora: horaActual() })

/* ---------- Asistente de recomendaciones (HU-009) ---------- */
export default function Recomendaciones() {
  const usuario = useAuthStore((state) => state.usuario)
  const claveUsuario = usuario?.correo ?? usuario?.id ?? 'anonimo'
  const consultas = useConsultasStore((state) => state.porUsuario[claveUsuario] ?? SIN_CONSULTAS)
  const agregarConsulta = useConsultasStore((state) => state.agregarConsulta)
  const borrarConsultas = useConsultasStore((state) => state.borrarConsultas)

  const [mensajes, setMensajes] = useState(() => [mensajeBienvenida()])
  const [texto, setTexto] = useState('')
  const [errorTexto, setErrorTexto] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [confirmarBorrado, setConfirmarBorrado] = useState(false)
  const [categoria, setCategoria] = useState('')
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false)
  const [ahora, setAhora] = useState(() => Date.now())

  const siguienteId = useRef(1)
  const conversacion = useRef(null)
  const entrada = useRef(null)
  const hayHistorial = mensajes.some((mensaje) => mensaje.autor === 'usuario') || consultas.length > 0

  // Mantiene visible el último mensaje
  useEffect(() => {
    const el = conversacion.current
    if (el) el.scrollTop = el.scrollHeight
  }, [mensajes.length, enviando])

  const agregar = (mensaje) => setMensajes((prev) => [...prev, { id: siguienteId.current++, hora: horaActual(), ...mensaje }])

  const borrarHistorial = () => {
    setMensajes([mensajeBienvenida()])
    siguienteId.current = 1
    setTexto('')
    setErrorTexto('')
    borrarConsultas(claveUsuario)
    setAhora(Date.now())
    setConfirmarBorrado(false)
  }

  const consultar = async (consulta) => {
    const error = validarContexto(consulta)
    setErrorTexto(error)
    if (error || enviando) return

    const contexto = consulta.trim()
    agregar({ autor: 'usuario', texto: contexto, categoria })
    setTexto('')
    setEnviando(true)
    try {
      const { recomendaciones = [] } = await obtenerRecomendaciones({ contexto, limite: LIMITE_RECOMENDACIONES })
      const filtradas = categoria ? recomendaciones.filter((r) => r.recurso.categoria === categoria) : recomendaciones
      agregar({
        autor: 'asistente',
        tipo: 'resultados',
        texto: respuestaAsistente(filtradas, categoria),
        recomendaciones: filtradas,
        terminos: terminosDetectados(filtradas),
      })
      agregarConsulta(claveUsuario, contexto)
      setAhora(Date.now())
    } catch (e) {
      agregar({ autor: 'asistente', tipo: 'error', texto: obtenerMensajeError(e) })
    } finally {
      setEnviando(false)
      entrada.current?.focus()
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    consultar(texto)
  }

  // Enter envía; Shift+Enter agrega un salto de línea
  const onTecla = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      consultar(texto)
    }
  }

  const usarEjemplo = (ejemplo) => {
    setTexto(ejemplo)
    setErrorTexto('')
    entrada.current?.focus()
  }

  const nombre = usuario?.nombres?.split(' ')[0] ?? 'estudiante'
  const categoriaActiva = categoria ? buscarCategoria(categoria) : null

  return (
    <div className="space-y-6 motion-safe:animate-aparecer">
      <header>
        <h1 className={tituloPaginaPanel}>Recomendaciones inteligentes</h1>
        <p className={subtituloPaginaPanel}>Este módulo te permite describir tu proyecto y explorar recursos sugeridos para tus necesidades.</p>
      </header>

      <div className="grid items-start gap-6 xl:grid-cols-12">
        <section aria-label="Conversación con el asistente" className={`${tarjetaPanel} flex min-w-0 flex-col xl:col-span-9`}>
          <header className="mb-3 flex items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-polirent-deep text-polirent-cyan overflow-hidden dark:bg-slate-800">
                <ThinkingOrb state={enviando ? 'searching' : 'breathing'} size={20} />
              </span>
              <div>
                <h2 className="font-bold text-polirent-cyan">Asistente de recomendaciones</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Tu conversación actual</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setConfirmarBorrado(true)}
              disabled={!hayHistorial || enviando}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-red-500/10 dark:hover:text-red-300"
            >
              <Icon size={16}>{iconos.papelera}</Icon>
              Borrar historial
            </button>
          </header>
          <ol ref={conversacion} className="max-h-[calc(100vh-21rem)] min-h-72 flex-1 space-y-6 overflow-y-auto p-4 sm:p-6" aria-live="polite">
            {mensajes.map((m) =>
              m.autor === 'usuario' ? (
                <MensajeUsuario key={m.id} mensaje={m} usuario={usuario} />
              ) : (
                <MensajeAsistente key={m.id} mensaje={m} nombre={nombre} onEjemplo={usarEjemplo} />
              ),
            )}
          </ol>

          <form onSubmit={onSubmit} className="mt-auto space-y-3 border-t border-slate-200 p-4 dark:border-slate-800">
            {filtrosAbiertos && <PanelFiltros id="filtros-recomendaciones" categoria={categoria} onCategoria={setCategoria} />}
            <p
              role="note"
              className="border-l-2 border-amber-400/60 pl-2 text-xs leading-relaxed text-slate-500 dark:border-amber-500/50 dark:text-slate-400"
            >
              La IA puede cometer errores; verifica la información y usa un criterio crítico antes de tomar una decisión.
            </p>
            <div className="flex items-end gap-3">
              <button
                type="button"
                onClick={() => setFiltrosAbiertos((v) => !v)}
                aria-expanded={filtrosAbiertos}
                aria-controls="filtros-recomendaciones"
                aria-label={categoriaActiva ? `Filtros (${categoriaActiva.plural})` : 'Filtros'}
                title="Filtros de búsqueda"
                className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-xl ring-1 transition-colors ${
                  filtrosAbiertos || categoriaActiva
                    ? 'bg-polirent-cyan/10 text-polirent-deep ring-polirent-cyan/40 dark:text-polirent-cyan'
                    : 'text-slate-500 ring-slate-200 hover:bg-polirent-cyan/10 dark:text-slate-400 dark:ring-slate-700 dark:hover:bg-slate-800'
                }`}
              >
                <Icon size={20}>{iconos.filtros}</Icon>
                {categoriaActiva && <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-polirent-pink" aria-hidden="true" />}
              </button>
              <div className="relative min-w-0 flex-1">
                <label htmlFor="consulta" className="sr-only">
                  Describe tu proyecto
                </label>
                <textarea
                  id="consulta"
                  ref={entrada}
                  rows={1}
                  value={texto}
                  maxLength={CONTEXTO_MAX}
                  onChange={(e) => setTexto(e.target.value)}
                  onKeyDown={onTecla}
                  aria-invalid={Boolean(errorTexto)}
                  aria-describedby={errorTexto ? 'error-consulta' : undefined}
                  placeholder="Escribe tu consulta o describe tu proyecto..."
                  className="block max-h-40 min-h-12 w-full resize-y rounded-xl border border-slate-300 bg-white py-3 pr-14 pl-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-polirent-cyan focus:ring-4 focus:ring-polirent-cyan/15 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
                <button
                  type="submit"
                  disabled={enviando}
                  aria-label="Enviar consulta"
                  className="absolute right-2 bottom-1.5 grid h-9 w-9 place-items-center rounded-full bg-polirent-deep text-white shadow-md shadow-polirent-deep/30 transition-colors hover:bg-[#01384f] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-polirent-cyan dark:text-[#012434] dark:hover:bg-[#68d2e3]"
                >
                  <Icon size={16}>{iconos.enviar}</Icon>
                </button>
              </div>
            </div>
            <div className="flex justify-between gap-3 text-xs">
              <p id="error-consulta" className="text-red-600 dark:text-red-400">
                {errorTexto}
              </p>
              {texto.length > CONTEXTO_MAX - 100 && (
                <p className="shrink-0 text-slate-400">
                  {texto.length}/{CONTEXTO_MAX}
                </p>
              )}
            </div>
          </form>
        </section>

        <aside className="min-w-0 space-y-6 xl:col-span-3">
          <ConsejosRapidos />
          <ConsultasRecientes consultas={consultas} ahora={ahora} onRepetir={consultar} deshabilitado={enviando} />
        </aside>
      </div>
      {enviando && <ModalCargaRecomendaciones />}
      <DialogoConfirmacion
        abierto={confirmarBorrado}
        titulo="Borrar historial del asistente"
        textoConfirmar="Sí, borrar historial"
        onConfirmar={borrarHistorial}
        onCancelar={() => setConfirmarBorrado(false)}
      >
        Se borrarán los mensajes de esta conversación y las consultas recientes guardadas para tu cuenta.
      </DialogoConfirmacion>
    </div>
  )
}


================================================

ARCHIVO: src\pages\recomendaciones.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Recomendaciones from './Recomendaciones.jsx'
import RutaProtegida from '../components/routes/RutaProtegida.jsx'
import { useAuthStore } from '../store/authStore.js'
import { useConsultasStore } from '../store/consultasStore.js'
import * as recomendacionService from '../services/recomendacionService.js'

vi.mock('../services/recomendacionService.js', () => ({ obtenerRecomendaciones: vi.fn() }))

const usuario = { id: '1', nombres: 'Jairo', apellidos: 'Maigua', correo: 'jairo.maigua@epn.edu.ec', rol: 'estudiante' }

const RESPUESTA = {
  total: 2,
  recomendaciones: [
    {
      recurso: {
         _id: 'r1', 
         nombre: 'Cámara Raspberry Pi HQ', 
         descripcion: 'Cámara de alta resolución', 
         categoria: 'tecnico', 
         imagen: 'https://res.cloudinary.com/demo/camara.jpg' },
      relevancia: 100,
      terminosCoincidentes: ['vision', 'camara'],
      razon: 'Coincide con tu proyecto en: vision, camara',
    },
    {
      recurso: { _id: 'r2', nombre: 'OpenCV - Guía práctica', descripcion: 'Manual con ejemplos', categoria: 'academico', imagen: '' },
      relevancia: 60,
      terminosCoincidentes: ['vision'],
      razon: 'Coincide con tu proyecto en: vision',
    },
  ],
}

const renderPagina = () =>
  render(
    <MemoryRouter initialEntries={['/recomendaciones']}>
      <Routes>
        <Route path="/login" element={<p>Login</p>} />
        <Route element={<RutaProtegida roles={['estudiante']} />}>
          <Route path="/recomendaciones" element={<Recomendaciones />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  useConsultasStore.setState({ porUsuario: {} })
  recomendacionService.obtenerRecomendaciones.mockResolvedValue(RESPUESTA)
})

describe('Recomendaciones inteligentes (HU-009)', () => {
  test('sin sesión redirige al login', () => {
    renderPagina()
    expect(screen.getByText('Login')).toBeInTheDocument()
  })

  test('valida la consulta antes de llamar al backend', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPagina()

    await userEvent.type(screen.getByLabelText('Describe tu proyecto'), 'abc{Enter}')
    expect(screen.getByText('Escribe al menos 5 caracteres.')).toBeInTheDocument()
    expect(recomendacionService.obtenerRecomendaciones).not.toHaveBeenCalled()
  })

  test('envía la consulta, muestra los recursos y la guarda en recientes', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPagina()

    expect(screen.getByRole('heading', { level: 1, name: 'Recomendaciones inteligentes' })).toHaveClass(
      'text-polirent-cyan',
      'dark:text-polirent-cyan',
    )
    expect(screen.getByText('Este módulo te permite describir tu proyecto y explorar recursos sugeridos para tus necesidades.')).toHaveClass(
      'text-slate-500',
      'dark:text-slate-400',
    )
    const aviso = screen.getByRole('note')
    const campoConsulta = screen.getByLabelText('Describe tu proyecto')
    expect(aviso).toHaveTextContent(
      'La IA puede cometer errores; verifica la información y usa un criterio crítico antes de tomar una decisión.',
    )
    expect(aviso.nextElementSibling).toContainElement(campoConsulta)
    expect(screen.getByText(/¡Hola, Jairo!/)).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Describe tu proyecto'), 'Proyecto de visión por computadora')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar consulta' }))

    const recursos = within(await screen.findByRole('region', { name: 'Recursos recomendados' }))
    expect(recursos.getByText('Cámara Raspberry Pi HQ')).toBeInTheDocument()
    expect(recursos.getByRole('img', { name: 'Cámara Raspberry Pi HQ' })).toHaveAttribute('src', 'https://res.cloudinary.com/demo/camara.jpg')
    expect(recursos.getByText('OpenCV - Guía práctica')).toBeInTheDocument()
    expect(recomendacionService.obtenerRecomendaciones).toHaveBeenCalledWith(
      { contexto: 'Proyecto de visión por computadora', limite: 10 },
    )

    const recientes = within(screen.getByRole('region', { name: 'Mis consultas recientes' }))
    expect(recientes.getByText('Proyecto de visión por computadora')).toBeInTheDocument()
    expect(recientes.getByRole('button', { name: /Proyecto de visión por computadora/ }).querySelector('svg')).toBeNull()
  })

  test('muestra el modal de carga solo mientras espera las recomendaciones', async () => {
    let resolver
    recomendacionService.obtenerRecomendaciones.mockReturnValueOnce(
      new Promise((resolve) => {
        resolver = resolve
      }),
    )
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPagina()

    await userEvent.type(screen.getByLabelText('Describe tu proyecto'), 'Proyecto de visión por computadora')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar consulta' }))

    const modal = await screen.findByRole('dialog', { name: 'Buscando recursos para ti' })
    expect(modal).toHaveAttribute('aria-busy', 'true')
    expect(within(modal).getByText('Analizando las necesidades de tu proyecto…')).toBeInTheDocument()

    await act(async () => resolver(RESPUESTA))
    expect(screen.queryByRole('dialog', { name: 'Buscando recursos para ti' })).not.toBeInTheDocument()
    expect(await screen.findByText(/¡Perfecto! Para tu proyecto te recomiendo/)).toBeInTheDocument()
  })

  test('confirma el borrado de la conversación y las consultas recientes', async () => {
    const user = userEvent.setup()
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    useConsultasStore.setState({
      porUsuario: { [usuario.correo]: [{ texto: 'Consulta anterior', fecha: Date.now() }] },
    })
    renderPagina()

    await user.type(screen.getByLabelText('Describe tu proyecto'), 'Proyecto de visión por computadora')
    await user.click(screen.getByRole('button', { name: 'Enviar consulta' }))
    expect(await screen.findByText('Cámara Raspberry Pi HQ')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Borrar historial' }))

    const dialogo = within(screen.getByRole('alertdialog', { name: 'Borrar historial del asistente' }))
    await user.click(dialogo.getByRole('button', { name: 'Sí, borrar historial' }))

    expect(screen.getByText(/¡Hola, Jairo!/)).toBeInTheDocument()
    expect(screen.queryByText('Proyecto de visión por computadora')).not.toBeInTheDocument()
    expect(screen.queryByText('Consulta anterior')).not.toBeInTheDocument()
    expect(useConsultasStore.getState().porUsuario[usuario.correo]).toBeUndefined()
  })

  test('los filtros están ocultos hasta pedirlos y limitan la categoría', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPagina()

    expect(screen.queryByRole('group', { name: 'Tipo de recurso' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Filtros' }))
    await userEvent.click(screen.getByRole('button', { name: 'Académicos' }))

    await userEvent.type(screen.getByLabelText('Describe tu proyecto'), 'Proyecto de visión por computadora{Enter}')
    const recursos = within(await screen.findByRole('region', { name: 'Recursos recomendados' }))
    expect(recursos.getByText('OpenCV - Guía práctica')).toBeInTheDocument()
    expect(recursos.queryByText('Cámara Raspberry Pi HQ')).not.toBeInTheDocument()
  })

  test('muestra el mensaje del backend si falla', async () => {
    recomendacionService.obtenerRecomendaciones.mockRejectedValue({ response: { data: { msg: 'El contexto debe tener entre 5 y 500 caracteres' } } })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderPagina()

    await userEvent.type(screen.getByLabelText('Describe tu proyecto'), 'Necesito sensores{Enter}')
    expect(await screen.findByText('El contexto debe tener entre 5 y 500 caracteres')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\RecuperarClave.jsx
================================================

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import AuthLayout, { Field } from '../components/auth/AuthLayout.jsx'
import { btnPrimary, inputClass } from '../components/auth/authStyles.jsx'
import Alerta from '../components/Alerta.jsx'
import { regla, validarCorreoRecuperacion } from '../utils/validaciones.js'
import { obtenerMensajeError, solicitarRecuperacion } from '../services/authService.js'

/* Paso 1 de la recuperación: solicitar el enlace con el correo institucional */
export default function RecuperarClave() {
  const [errorServidor, setErrorServidor] = useState('')
  const [mensajeExito, setMensajeExito] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: { correo: '' } })

  const onSubmit = async ({ correo }) => {
    setErrorServidor('')
    setMensajeExito('')
    try {
      const respuesta = await solicitarRecuperacion(correo.trim())
      setMensajeExito(respuesta.msg)
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  return (
    <AuthLayout
      title="Recuperar contraseña"
      subtitle="Ingresa tu correo electrónico y te indicaremos cómo restablecer tu contraseña."
      footer={
        <>
          ¿La recordaste?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:underline">
            Inicia sesión
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 dark:bg-slate-900 dark:ring-slate-800"
      >
        <Alerta>{errorServidor}</Alerta>
        <Alerta tipo="exito">{mensajeExito}</Alerta>

        <Field id="correo" label="Correo electrónico" icon="mail" error={errors.correo?.message}>
          <input
            id="correo"
            type="email"
            autoComplete="email"
            placeholder="usuario@dominio.com"
            aria-invalid={!!errors.correo}
            aria-describedby={errors.correo ? 'correo-error' : undefined}
            className={inputClass(errors.correo)}
            {...register('correo', { validate: regla(validarCorreoRecuperacion) })}
          />
        </Field>

        <button type="submit" className={btnPrimary} disabled={isSubmitting}>
          {isSubmitting ? 'Enviando…' : 'Solicitar recuperación'}
        </button>
      </form>
    </AuthLayout>
  )
}


================================================

ARCHIVO: src\pages\recursos.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import CatalogoRecursos from '../components/recursos/CatalogoRecursos.jsx'
import GestionRecursos from './admin/GestionRecursos.jsx'
import FormularioRecurso from './admin/FormularioRecurso.jsx'
import RutaProtegida from '../components/routes/RutaProtegida.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as recursoService from '../services/recursoService.js'

vi.mock('../services/recursoService.js', async (importOriginal) => ({
  ...(await importOriginal()),
  listarRecursos: vi.fn(),
  crearRecurso: vi.fn(),
  eliminarRecurso: vi.fn(),
}))

const RECURSOS = [
  { _id: 'a1', nombre: 'Kit Arduino Uno', descripcion: 'Placa y sensores', categoria: 'tecnico', estado: 'disponible', precio: 99.99, imagen: '' },
  { _id: 'b2', nombre: 'Balón de fútbol', descripcion: '', categoria: 'recreativo', estado: 'prestado', precio: 25, imagen: '' },
]

const renderEn = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/" element={<p>Inicio</p>} />
        <Route path="/login" element={<p>Login</p>} />
        <Route path="/recursos" element={<CatalogoRecursos />} />
        <Route element={<RutaProtegida roles={['administrador']} />}>
          <Route path="/admin/recursos" element={<GestionRecursos />} />
          <Route path="/admin/recursos/nuevo" element={<FormularioRecurso />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

const sesion = (rol) => useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario: { id: '1', nombres: 'Ana', rol } })

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  recursoService.listarRecursos.mockResolvedValue({ total: 2, recursos: RECURSOS })
})

describe('Catálogo público (HU-006/007)', () => {
  test('un invitado ve los recursos con su categoría y estado', async () => {
    renderEn('/recursos')
    expect(await screen.findByRole('link', { name: 'Kit Arduino Uno' })).toBeInTheDocument()
    expect(screen.getByText('2 recursos encontrados')).toBeInTheDocument()
    const tarjeta = screen.getByRole('link', { name: 'Balón de fútbol' }).closest('article')
    expect(tarjeta).toHaveTextContent('Recreativo')
    expect(tarjeta).toHaveTextContent('Prestado')
    expect(tarjeta).toHaveTextContent('Precio:')
    expect(tarjeta).toHaveTextContent('$25,00')
  })

  test('muestra la imagen completa dentro de una proporción fija en el catálogo', async () => {
    recursoService.listarRecursos.mockResolvedValue({
      total: 1,
      recursos: [{ ...RECURSOS[0], imagen: 'https://ejemplo.test/arduino.jpg' }],
    })
    renderEn('/recursos')

    const imagen = await screen.findByRole('img', { name: 'Kit Arduino Uno' })
    expect(imagen).toHaveAttribute('src', 'https://ejemplo.test/arduino.jpg')
    expect(imagen).toHaveClass('object-contain', 'h-full', 'w-full')
    expect(imagen.parentElement).toHaveClass('aspect-[4/3]')
  })

  test('filtra por categoría (también desde la URL)', async () => {
    renderEn('/recursos?categoria=academico')
    await screen.findByText('2 recursos encontrados')
    expect(recursoService.listarRecursos).toHaveBeenLastCalledWith(
      { categoria: 'academico', estado: '', buscar: '' },
      expect.anything(),
    )
    expect(screen.getByRole('button', { name: /Académicos/ })).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(screen.getByRole('button', { name: /Técnicos/ }))
    await waitFor(() =>
      expect(recursoService.listarRecursos).toHaveBeenLastCalledWith(expect.objectContaining({ categoria: 'tecnico' }), expect.anything()),
    )
  })

  test('muestra un estado vacío con opción de limpiar filtros', async () => {
    recursoService.listarRecursos.mockResolvedValue({ total: 0, recursos: [] })
    renderEn('/recursos?estado=mantenimiento')
    expect(await screen.findByText('Nada por aquí…')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Limpiar filtros' })).toBeInTheDocument()
  })
})

describe('Gestión de recursos (HU-003)', () => {
  test('un estudiante no puede entrar al panel', () => {
    sesion('estudiante')
    renderEn('/admin/recursos')
    expect(screen.getByText('Inicio')).toBeInTheDocument()
  })

  test('el administrador elimina un recurso tras confirmar', async () => {
    sesion('administrador')
    recursoService.eliminarRecurso.mockResolvedValue({ msg: 'Recurso eliminado correctamente' })
    renderEn('/admin/recursos')

    await userEvent.click(await screen.findByRole('button', { name: 'Eliminar Kit Arduino Uno' }))
    const dialogo = screen.getByRole('alertdialog')
    expect(dialogo).toHaveTextContent('Kit Arduino Uno')
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Sí, eliminar' }))

    expect(recursoService.eliminarRecurso).toHaveBeenCalledWith('a1')
    expect(await screen.findByText('Recurso eliminado correctamente')).toBeInTheDocument()
  })

  test('el administrador identifica y puede filtrar recursos en mantenimiento', async () => {
    const user = userEvent.setup()
    sesion('administrador')
    recursoService.listarRecursos.mockResolvedValue({
      total: 1,
      recursos: [{ _id: 'm1', nombre: 'Osciloscopio', categoria: 'tecnico', estado: 'mantenimiento', imagen: '' }],
    })
    renderEn('/admin/recursos')

    expect(await screen.findByText('Mantenimiento')).toBeInTheDocument()
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'mantenimiento')
    await waitFor(() => {
      expect(recursoService.listarRecursos).toHaveBeenLastCalledWith(
        { categoria: '', estado: 'mantenimiento', buscar: '' },
        expect.anything(),
      )
    })
  })

  test('no permite eliminar un recurso prestado', async () => {
    sesion('administrador')
    renderEn('/admin/recursos')
    expect(await screen.findByRole('button', { name: 'Eliminar Balón de fútbol' })).toBeDisabled()
  })

  test('valida y registra un recurso nuevo con su imagen', async () => {
    sesion('administrador')
    recursoService.crearRecurso.mockResolvedValue({ msg: 'Recurso registrado correctamente' })
    renderEn('/admin/recursos/nuevo')

    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(await screen.findByText('El nombre es obligatorio.')).toBeInTheDocument()
    expect(screen.getByText('Selecciona una categoría.')).toBeInTheDocument()
    expect(recursoService.crearRecurso).not.toHaveBeenCalled()

    const imagen = new File(['x'], 'kit.png', { type: 'image/png' })
    await userEvent.type(screen.getByLabelText('Nombre'), 'Multímetro digital')
    await userEvent.selectOptions(screen.getByLabelText('Categoría'), 'tecnico')
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    await userEvent.type(screen.getByLabelText(/Precio de reposición por unidad/), '120')
    await userEvent.type(screen.getByLabelText(/Etiquetas/), 'laboratorio, medición')
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    await userEvent.upload(screen.getByLabelText('Seleccionar imagen'), imagen)
    await userEvent.click(screen.getByRole('button', { name: 'Registrar recurso' }))

    await waitFor(() =>
      expect(recursoService.crearRecurso).toHaveBeenCalledWith(
        expect.objectContaining({ nombre: 'Multímetro digital', categoria: 'tecnico', estado: 'disponible', imagen }),
      ),
    )
    expect(await screen.findByText('Recurso registrado correctamente')).toBeInTheDocument()
  })

  test('rechaza imágenes que no son JPG, PNG o WEBP', async () => {
    sesion('administrador')
    renderEn('/admin/recursos/nuevo')
    await userEvent.type(screen.getByLabelText('Nombre'), 'Multímetro digital')
    await userEvent.selectOptions(screen.getByLabelText('Categoría'), 'tecnico')
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    await userEvent.type(screen.getByLabelText(/Precio de reposición por unidad/), '120')
    await userEvent.type(screen.getByLabelText(/Etiquetas/), 'laboratorio, medición')
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    const pdf = new File(['x'], 'manual.pdf', { type: 'application/pdf' })
    await userEvent.upload(screen.getByLabelText('Seleccionar imagen'), pdf, { applyAccept: false })
    await userEvent.click(screen.getByRole('button', { name: 'Registrar recurso' }))
    expect(await screen.findByText('La imagen debe ser JPG, PNG o WEBP.')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\Register.jsx
================================================

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout, { Field } from '../components/auth/AuthLayout.jsx'
import { btnPrimary, icons, inputClass } from '../components/auth/authStyles.jsx'
import PasswordInput from '../components/auth/PasswordInput.jsx'
import Alerta from '../components/Alerta.jsx'
import Icon from '../components/Icon.jsx'
import useFacultades from '../hooks/useFacultades.js'
import {
  DOMINIO_INSTITUCIONAL,
  regla,
  validarCedula,
  validarConfirmacion,
  validarContrasena,
  validarCorreoEPN,
  validarFacultad,
  validarNombre,
  validarTelefono,
} from '../utils/validaciones.js'
import { obtenerMensajeError, registrarUsuario } from '../services/authService.js'

const INICIAL = {
  nombres: '',
  apellidos: '',
  cedula: '',
  correo: '',
  telefono: '',
  facultad: '',
  contrasena: '',
  confirmarContrasena: '',
}

export default function Register() {
  const navigate = useNavigate()
  const [errorServidor, setErrorServidor] = useState('')
  const { facultades, cargando: cargandoFacultades, error: errorFacultades, reintentar } = useFacultades()
  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: INICIAL })

  const onSubmit = async (form) => {
    setErrorServidor('')
    try {
      const respuesta = await registrarUsuario({
        nombres: form.nombres.trim(),
        apellidos: form.apellidos.trim(),
        cedula: form.cedula,
        correo: form.correo.trim(),
        telefono: form.telefono,
        facultad: form.facultad,
        password: form.contrasena,
      })
      navigate('/login', {
        replace: true,
        state: { mensaje: respuesta.msg || 'Tu cuenta fue creada correctamente. Ya puedes iniciar sesión.' },
      })
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  const reglasCampo = (name) => ({
    validate: regla((v) => {
      if (name === 'nombres') return validarNombre(v, 'El nombre')
      if (name === 'apellidos') return validarNombre(v, 'El apellido')
      if (name === 'cedula') return validarCedula(v)
      if (name === 'correo') return validarCorreoEPN(v)
      if (name === 'telefono') return validarTelefono(v)
      if (name === 'facultad') return validarFacultad(v, facultades)
      if (name === 'contrasena') return validarContrasena(v)
      return validarConfirmacion('contrasena')(v, getValues())
    }),
  })

  // Props comunes: registro en el formulario + accesibilidad + estilo según error
  const campo = (name) => ({
    id: name,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: inputClass(errors[name]),
    ...register(name, reglasCampo(name)),
  })

  // Cédula y teléfono solo aceptan 10 dígitos
  const campoNumerico = (name) => {
    const props = campo(name)
    return {
      ...props,
      inputMode: 'numeric',
      maxLength: 10,
      onChange: (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10)
        return props.onChange(e)
      },
    }
  }

  // Revalida la confirmación cuando cambia la contraseña principal
  const contrasena = register('contrasena', reglasCampo('contrasena'))
  const onChangeContrasena = async (e) => {
    await contrasena.onChange(e)
    if (getValues('confirmarContrasena')) trigger('confirmarContrasena')
  }
  const confirmacion = register('confirmarContrasena', reglasCampo('confirmarContrasena'))

  return (
    <AuthLayout
      title="Crear cuenta"
      subtitle="Regístrate con tu correo institucional para empezar a solicitar recursos."
      footer={
        <>
          ¿Ya tienes una cuenta?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:underline">
            Inicia sesión
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:grid-cols-2 sm:p-8 dark:bg-slate-900 dark:ring-slate-800"
      >
        <Alerta className="sm:col-span-2">{errorServidor}</Alerta>

        {errorFacultades && (
          <div className="sm:col-span-2">
            <Alerta>{errorFacultades}</Alerta>
            <button type="button" onClick={reintentar} className="mt-2 text-sm font-semibold text-brand-600 hover:underline">
              Reintentar carga de facultades
            </button>
          </div>
        )}

        <Field id="nombres" label="Nombres" icon="user" error={errors.nombres?.message}>
          <input {...campo('nombres')} type="text" maxLength={50} autoComplete="given-name" placeholder="Juan Carlos" />
        </Field>

        <Field id="apellidos" label="Apellidos" icon="user" error={errors.apellidos?.message}>
          <input {...campo('apellidos')} type="text" maxLength={50} autoComplete="family-name" placeholder="Pérez López" />
        </Field>

        <Field id="cedula" label="Cédula" icon="id" error={errors.cedula?.message}>
          <input {...campoNumerico('cedula')} type="text" placeholder="1712345678" />
        </Field>

        <Field id="telefono" label="Teléfono" icon="phone" error={errors.telefono?.message}>
          <input {...campoNumerico('telefono')} type="tel" autoComplete="tel" placeholder="0991234567" />
        </Field>

        <div className="sm:col-span-2">
          <Field
            id="correo"
            label="Correo institucional"
            icon="mail"
            error={errors.correo?.message}
            hint={`Solo se aceptan correos ${DOMINIO_INSTITUCIONAL}`}
          >
            <input
              {...campo('correo')}
              type="email"
              maxLength={100}
              autoComplete="email"
              placeholder={`usuario${DOMINIO_INSTITUCIONAL}`}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field id="facultad" label="Facultad" icon="cap" error={errors.facultad?.message}>
            <select
              {...campo('facultad')}
              disabled={cargandoFacultades || !facultades.length}
              className={inputClass(errors.facultad, true, true)}
            >
              <option value="" disabled>
                {cargandoFacultades ? 'Cargando facultades…' : 'Selecciona tu facultad'}
              </option>
              {facultades.map((facultad) => (
                <option key={facultad.codigo} value={facultad.codigo}>
                  {facultad.nombre}
                </option>
              ))}
            </select>
            <Icon size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400">
              {icons.chevron}
            </Icon>
          </Field>
        </div>

        <Field
          id="contrasena"
          label="Contraseña"
          icon="lock"
          error={errors.contrasena?.message}
          hint="Mín. 8 y máx. 72 caracteres, con mayúscula, minúscula y número."
        >
          <PasswordInput
            id="contrasena"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.contrasena?.message}
            {...contrasena}
            maxLength={72}
            onChange={onChangeContrasena}
          />
        </Field>

        <Field id="confirmarContrasena" label="Confirmar contraseña" icon="lock" error={errors.confirmarContrasena?.message}>
          <PasswordInput
            id="confirmarContrasena"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.confirmarContrasena?.message}
            {...confirmacion}
            maxLength={72}
          />
        </Field>

        <button
          type="submit"
          className={`${btnPrimary} mt-2 sm:col-span-2`}
          disabled={isSubmitting || cargandoFacultades || !facultades.length}
        >
          {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>
    </AuthLayout>
  )
}


================================================

ARCHIVO: src\pages\reserva.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { StrictMode } from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import DetalleRecurso from './DetalleRecurso.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as recursoService from '../services/recursoService.js'
import * as prestamoService from '../services/prestamoService.js'
import { aValorInput, sumarDias } from '../utils/prestamos.js'

vi.mock('../services/recursoService.js', () => ({ obtenerRecurso: vi.fn() }))
vi.mock('../services/prestamoService.js', () => ({
  listarMisPrestamos: vi.fn(),
  obtenerTerminosPrestamo: vi.fn(),
  solicitarPrestamo: vi.fn(),
}))

const usuario = { id: '1', nombres: 'Jairo', apellidos: 'Maigua', rol: 'estudiante' }
const microscopio = { _id: 'r9', nombre: 'Microscopio óptico', descripcion: 'Para laboratorio', categoria: 'academico', estado: 'disponible', cantidad: 3, cantidadDisponible: 3, precio: 125.5, imagen: '' }

function Destino() {
  const { state } = useLocation()
  return <p>Mis solicitudes: {state?.mensaje}</p>
}

const renderDetalle = (ruta = '/recursos/r9#solicitar', estricto = false) => {
  const pagina = (
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/recursos/:id" element={<DetalleRecurso />} />
        <Route path="/solicitudes" element={<Destino />} />
        <Route path="/login" element={<p>Login</p>} />
      </Routes>
    </MemoryRouter>
  )
  return render(estricto ? <StrictMode>{pagina}</StrictMode> : pagina)
}

const elegirFecha = (valor) => {
  const campo = screen.getByLabelText('Fecha de devolución')
  fireEvent.change(campo, { target: { value: valor } })
  fireEvent.blur(campo)
}

const abrirReserva = async () => {
  await userEvent.click(await screen.findByRole('button', { name: 'Realizar reserva' }))
}

const completarDocente = async (datos = {}) => {
  await userEvent.type(screen.getByLabelText('Nombre completo'), datos.nombre ?? 'Carlos Ruiz')
  await userEvent.type(screen.getByLabelText('Correo electrónico'), datos.correo ?? 'carlos.ruiz@epn.edu.ec')
  if (datos.telefono !== '') await userEvent.type(screen.getByLabelText('Teléfono'), datos.telefono ?? '0991234567')
}

const avanzar = () => userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))

const llegarATerminos = async () => {
  await abrirReserva()
  await completarDocente()
  await avanzar()
  elegirFecha(aValorInput(sumarDias(new Date(), 7)))
  await avanzar()
}

const llegarAConfirmacion = async () => {
  await llegarATerminos()
  await userEvent.type(screen.getByLabelText(/Motivo/), 'Prácticas de biología')
  await userEvent.click(screen.getByRole('checkbox', { name: 'Acepto los términos y condiciones del préstamo.' }))
  await avanzar()
}

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  recursoService.obtenerRecurso.mockResolvedValue(microscopio)
  prestamoService.listarMisPrestamos.mockResolvedValue({ prestamos: [] })
  prestamoService.obtenerTerminosPrestamo.mockResolvedValue({
    version: '1.0',
    tarifas: { atrasoPorDia: 5, danio: 20, perdida: 100, tope: 100 },
    horario: { inicio: '07:00', fin: '18:00' },
    maxSolicitudesActivas: 5,
    condiciones: [
      'Si el recurso se devuelve dañado o incompleto, pagarás el 20 % de su precio.',
      'La entrega y la devolución solo se realizan entre las 07:00 y las 18:00.',
    ],
  })
})

describe('Reserva desde el detalle del recurso (HU-008)', () => {
  test('un invitado debe iniciar sesión para reservar', async () => {
    renderDetalle()
    expect(await screen.findByText(/Inicia sesión con tu cuenta institucional o regístrate/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Iniciar sesión para reservar' })).toHaveAttribute('href', '/login')
    expect(screen.getByRole('link', { name: 'Registrarse' })).toHaveAttribute('href', '/registro')
    expect(screen.queryByLabelText('Fecha de devolución')).not.toBeInTheDocument()
  })

  test('centra la ficha y agrupa la imagen con la información y la reserva', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({
      ...microscopio,
      imagen: 'https://ejemplo.test/microscopio.jpg',
    })
    renderDetalle()

    const ficha = await screen.findByRole('article')
    const informacion = within(ficha).getByRole('region', { name: 'Información del recurso' })
    const imagen = within(informacion).getByRole('img', { name: microscopio.nombre })
    const reserva = within(ficha).getByRole('region', { name: 'Reserva del recurso' })

    expect(ficha).toHaveClass('mx-auto', 'max-w-5xl')
    expect(informacion).toContainElement(imagen)
    expect(imagen).toHaveClass('object-contain')
    expect(informacion).toHaveTextContent('Precio de reposición')
    expect(informacion).toHaveTextContent('$125,50')
    expect(ficha).toContainElement(reserva)
    expect(informacion).not.toContainElement(reserva)
  })

  test('permite ampliar y cerrar la imagen del recurso', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({
      ...microscopio,
      imagen: 'https://ejemplo.test/microscopio.jpg',
    })
    renderDetalle()

    await userEvent.click(await screen.findByRole('button', { name: 'Ampliar imagen de Microscopio óptico' }))
    const dialogo = await screen.findByRole('dialog', { name: 'Imagen ampliada de Microscopio óptico' })
    expect(within(dialogo).getByRole('img', { name: 'Imagen ampliada: Microscopio óptico' })).toHaveAttribute(
      'src',
      'https://ejemplo.test/microscopio.jpg',
    )

    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cerrar imagen ampliada' }))
    expect(screen.queryByRole('dialog', { name: 'Imagen ampliada de Microscopio óptico' })).not.toBeInTheDocument()
  })

  test('abre el diálogo de reserva con una imagen contenida y devuelve el foco al cerrarlo', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({
      ...microscopio,
      imagen: 'https://ejemplo.test/microscopio.jpg',
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    const activador = await screen.findByRole('button', { name: 'Realizar reserva' })
    await userEvent.click(activador)
    const dialogo = await screen.findByRole('dialog', { name: 'Realizar reserva' })
    const vistaPrevia = within(dialogo).getByRole('img', { name: microscopio.nombre })

    expect(vistaPrevia).toHaveClass('object-contain', 'h-20', 'w-28')
    expect(within(dialogo).queryByRole('button', { name: 'Cerrar' })).not.toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Realizar reserva' })).not.toBeInTheDocument()
    expect(activador).toHaveFocus()
  })

  test('permite solicitar mientras hay menos del máximo de solicitudes activas', async () => {
    prestamoService.listarMisPrestamos.mockResolvedValue({
      prestamos: [{
        _id: 'p-activo',
        estado: 'pendiente',
        recurso: { _id: 'otro-recurso', nombre: 'Laptop' },
      }],
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    expect(await screen.findByText('Tienes 1 de 5 solicitudes activas; puedes pedir 4 recursos más.')).toBeInTheDocument()
    await abrirReserva()
    expect(screen.getByRole('heading', { name: 'Solicitar préstamo' })).toHaveClass('text-polirent-cyan')
    expect(screen.getByLabelText('Nombre completo')).toHaveClass('focus:border-polirent-cyan')
    expect(screen.getByRole('navigation', { name: 'Progreso del formulario' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeInTheDocument()
  })

  test('bloquea una nueva solicitud al alcanzar el máximo de solicitudes activas', async () => {
    prestamoService.listarMisPrestamos.mockResolvedValue({
      prestamos: [1, 2, 3, 4, 5].map((numero) => ({
        _id: `p-activo-${numero}`,
        estado: numero === 5 ? 'entregado' : 'pendiente',
        recurso: { _id: `otro-${numero}`, nombre: `Recurso ${numero}` },
      })),
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(await screen.findByText(/Alcanzaste el máximo de 5 solicitudes activas/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver mis solicitudes activas' })).toHaveAttribute('href', '/solicitudes/p-activo-1')
    expect(screen.queryByRole('button', { name: 'Enviar solicitud' })).not.toBeInTheDocument()
  })

  test('permite volver a solicitar cuando las solicitudes anteriores ya finalizaron', async () => {
    prestamoService.listarMisPrestamos.mockResolvedValue({
      prestamos: [
        { _id: 'p-rechazado', estado: 'rechazado', recurso: { _id: 'r9', nombre: microscopio.nombre } },
        { _id: 'p-cancelado', estado: 'cancelado', recurso: { _id: 'r8', nombre: 'Laptop' } },
        { _id: 'p-devuelto', estado: 'devuelto', recurso: { _id: 'r7', nombre: 'Libro' } },
      ],
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(screen.getByLabelText('Nombre completo')).toBeInTheDocument()
  })

  test('no muestra la solicitud si falla la comprobación de préstamos y ofrece reintentar', async () => {
    prestamoService.listarMisPrestamos.mockRejectedValueOnce({
      response: { data: { msg: 'No se pudo consultar la lista' } },
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(await screen.findByText(/No pudimos verificar si tienes solicitudes activas\. No se pudo consultar la lista/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Enviar solicitud' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Reintentar verificación' })).toBeInTheDocument()
  })

  test('valida la fecha y envía la solicitud', async () => {
    prestamoService.solicitarPrestamo.mockResolvedValue({ msg: 'Solicitud de prestamo enviada correctamente' })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    await avanzar()
    expect(await screen.findByText('El nombre del docente es obligatorio.')).toBeInTheDocument()

    await completarDocente()
    await avanzar()
    await avanzar()
    expect(await screen.findByText('Elige la fecha de devolución.')).toBeInTheDocument()

    elegirFecha(aValorInput(sumarDias(new Date(), 31)))
    expect(screen.queryByText('El préstamo no puede superar los 30 días.')).not.toBeInTheDocument()

    elegirFecha(aValorInput(sumarDias(new Date(), 7)))
    await avanzar()
    await userEvent.type(screen.getByLabelText(/Motivo/), 'Prácticas de biología')
    expect(await screen.findByText(/Si el recurso se devuelve dañado/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('checkbox', { name: 'Acepto los términos y condiciones del préstamo.' }))
    await avanzar()
    expect(screen.getByRole('heading', { name: 'Confirma tu solicitud' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))

    expect(await screen.findByText('Mis solicitudes: Solicitud de prestamo enviada correctamente')).toBeInTheDocument()
    expect(prestamoService.solicitarPrestamo).toHaveBeenCalledWith({
      recursoId: 'r9',
      fechaDevolucion: expect.any(String),
      fechaRetiro: undefined,
      horaRetiro: undefined,
      horaDevolucion: undefined,
      cantidad: 1,
      motivoPrestamo: 'Prácticas de biología',
      aceptaTerminos: true,
      docenteReferencia: {
        nombre: 'Carlos Ruiz',
        correo: 'carlos.ruiz@epn.edu.ec',
        telefono: '0991234567',
      },
    })
  }, 10000)

  test('permite seleccionar horas fuera del horario mientras la restricción está desactivada', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    await completarDocente()
    await avanzar()
    const horaRetiro = screen.getByLabelText('Hora de retiro')
    const horaDevolucion = screen.getByLabelText('Hora de devolución')

    expect(horaRetiro).not.toHaveAttribute('min')
    expect(horaRetiro).not.toHaveAttribute('max')
    expect(horaDevolucion).not.toHaveAttribute('min')
    expect(horaDevolucion).not.toHaveAttribute('max')

    fireEvent.change(horaRetiro, { target: { value: '18:42' } })
    fireEvent.change(horaDevolucion, { target: { value: '19:42' } })
    expect(horaRetiro).toHaveValue('18:42')
    expect(horaDevolucion).toHaveValue('19:42')
    expect(screen.queryByText(/La hora de (retiro|devolución) debe estar entre/)).not.toBeInTheDocument()
  })

  test('muestra los términos después de la fecha y el motivo', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await llegarATerminos()
    expect(await screen.findByText(/Si el recurso se devuelve dañado/)).toBeInTheDocument()
    expect(screen.getByText('El recurso no puede salir del campus de la EPN y debe utilizarse únicamente dentro de sus instalaciones.'))
      .toBeInTheDocument()
    const fecha = screen.queryByLabelText('Fecha de devolución')
    const motivo = screen.getByLabelText(/Motivo/)
    const terminos = screen.getByRole('region', { name: 'Términos y condiciones' })

    expect(fecha.closest('[hidden]')).not.toBeNull()
    expect(motivo.compareDocumentPosition(terminos) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByText('Términos', { exact: true })).toBeInTheDocument()
    expect(screen.queryByText(/Horario de entrega y devolución:/)).not.toBeInTheDocument()
  })

  test('requiere datos válidos del docente y aceptar los términos', async () => {
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    await userEvent.type(screen.getByLabelText('Nombre completo'), 'Jo')
    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'correo-invalido')
    await userEvent.type(screen.getByLabelText('Teléfono'), '123')
    await avanzar()

    expect(await screen.findByText('El nombre debe tener entre 3 y 100 caracteres.')).toBeInTheDocument()
    expect(screen.getByText('Ingresa un correo válido.')).toBeInTheDocument()
    expect(screen.getByText('El teléfono del docente no es válido.')).toBeInTheDocument()

    await userEvent.clear(screen.getByLabelText('Nombre completo'))
    await userEvent.clear(screen.getByLabelText('Correo electrónico'))
    await userEvent.clear(screen.getByLabelText('Teléfono'))
    await completarDocente()
    await avanzar()
    elegirFecha(aValorInput(sumarDias(new Date(), 7)))
    await avanzar()
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(await screen.findByText('Debes aceptar los términos y condiciones.')).toBeInTheDocument()
    expect(prestamoService.solicitarPrestamo).not.toHaveBeenCalled()
  })

  test('no permite solicitar si no se pudieron cargar los términos y permite reintentarlo', async () => {
    prestamoService.obtenerTerminosPrestamo
      .mockRejectedValueOnce({ response: { data: { msg: 'No se pudieron cargar los términos' } } })
      .mockResolvedValueOnce({
        version: '1.0',
        horario: { inicio: '07:00', fin: '18:00' },
        condiciones: ['Debes devolver el recurso en buen estado.'],
      })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

      await abrirReserva()
      expect(await screen.findByText('No se pudieron cargar los términos')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Enviar solicitud' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar carga' }))

      expect(await screen.findByLabelText('Nombre completo')).toBeInTheDocument()
      await completarDocente()
      await avanzar()
      elegirFecha(aValorInput(sumarDias(new Date(), 7)))
      await avanzar()
      expect(screen.getByText('Debes devolver el recurso en buen estado.')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Siguiente' })).toBeEnabled()
  })

  test('ignora la cancelación de términos al montar en modo estricto', async () => {
    let resolverTerminos
    prestamoService.obtenerTerminosPrestamo
      .mockImplementationOnce(({ signal }) => new Promise((_, reject) => {
        signal.addEventListener('abort', () => reject(Object.assign(new Error('Cancelado'), { code: 'ERR_CANCELED' })), { once: true })
      }))
      .mockImplementationOnce(() => new Promise((resolve) => {
        resolverTerminos = resolve
      }))
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle('/recursos/r9#solicitar', true)

    await abrirReserva()
    expect(await screen.findByText('Verificando tus solicitudes…')).toBeInTheDocument()
    expect(prestamoService.obtenerTerminosPrestamo).toHaveBeenCalledTimes(2)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    await act(async () => resolverTerminos({
      maxSolicitudesActivas: 5,
      condiciones: [],
      horario: { inicio: '07:00', fin: '18:00' },
    }))
    expect(await screen.findByRole('button', { name: 'Siguiente' })).toBeInTheDocument()
  })

  test('muestra el error del backend', async () => {
    prestamoService.solicitarPrestamo.mockRejectedValue({
      response: { data: { msg: 'Ya tienes una solicitud en revisión (Laptop). Cancélala o espera la respuesta antes de solicitar otro recurso' } },
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await llegarAConfirmacion()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(await screen.findByText('Ya tienes una solicitud en revisión (Laptop). Cancélala o espera la respuesta antes de solicitar otro recurso')).toBeInTheDocument()
  })

  test('un recurso prestado sí permite solicitar una fecha futura', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({ ...microscopio, estado: 'prestado' })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(screen.getByLabelText('Nombre completo')).toBeInTheDocument()
  })

  test('permite solicitar una fecha futura aunque no haya unidades libres ahora', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({ ...microscopio, cantidad: 3, cantidadDisponible: 0 })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    await abrirReserva()
    expect(screen.getByLabelText('Nombre completo')).toBeInTheDocument()
    await completarDocente()
    await avanzar()
    expect(screen.getByLabelText('Cantidad de unidades')).toHaveAttribute('max', '3')
    expect(screen.getByText(/máximo 3 por solicitud/)).toBeInTheDocument()
  })

  test('un recurso en mantenimiento se identifica y no puede reservarse', async () => {
    recursoService.obtenerRecurso.mockResolvedValue({ ...microscopio, estado: 'mantenimiento' })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderDetalle()

    expect(await screen.findByText('Mantenimiento')).toBeInTheDocument()
    expect(screen.getByText(/no está disponible en este momento porque está en mantenimiento/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Enviar solicitud' })).not.toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\RestablecerClave.jsx
================================================

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AuthLayout, { Field } from '../components/auth/AuthLayout.jsx'
import { btnPrimary } from '../components/auth/authStyles.jsx'
import PasswordInput from '../components/auth/PasswordInput.jsx'
import Alerta from '../components/Alerta.jsx'
import { regla, validarConfirmacion, validarContrasena } from '../utils/validaciones.js'
import { obtenerMensajeError, restablecerClave } from '../services/authService.js'

/* Paso 2 de la recuperación: definir la nueva contraseña con el token del enlace */
export default function RestablecerClave() {
  const { token } = useParams()
  const navigate = useNavigate()
  const [errorServidor, setErrorServidor] = useState('')
  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: { password: '', confirmarPassword: '' } })

  // Revalida la confirmación cuando cambia la contraseña principal
  const password = register('password', { validate: regla(validarContrasena) })
  const onChangePassword = async (e) => {
    await password.onChange(e)
    if (getValues('confirmarPassword')) trigger('confirmarPassword')
  }

  const onSubmit = async (form) => {
    setErrorServidor('')
    try {
      const respuesta = await restablecerClave(token, form)
      navigate('/login', { replace: true, state: { mensaje: respuesta.msg || 'Contraseña restablecida correctamente.' } })
    } catch (error) {
      setErrorServidor(obtenerMensajeError(error))
    }
  }

  return (
    <AuthLayout
      title="Nueva contraseña"
      subtitle="Define una nueva contraseña para tu cuenta. El enlace es válido por 15 minutos."
      footer={
        <Link to="/recuperar-clave" className="font-semibold text-brand-600 hover:underline">
          Solicitar un nuevo enlace
        </Link>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 dark:bg-slate-900 dark:ring-slate-800"
      >
        <Alerta>{errorServidor}</Alerta>

        <Field
          id="password"
          label="Nueva contraseña"
          icon="lock"
          error={errors.password?.message}
          hint="Mín. 8 caracteres, con mayúscula, minúscula y número."
        >
          <PasswordInput
            id="password"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...password}
            onChange={onChangePassword}
          />
        </Field>

        <Field id="confirmarPassword" label="Confirmar contraseña" icon="lock" error={errors.confirmarPassword?.message}>
          <PasswordInput
            id="confirmarPassword"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.confirmarPassword?.message}
            {...register('confirmarPassword', { validate: regla(validarConfirmacion('password')) })}
          />
        </Field>

        <button type="submit" className={btnPrimary} disabled={isSubmitting}>
          {isSubmitting ? 'Guardando…' : 'Restablecer contraseña'}
        </button>
      </form>
    </AuthLayout>
  )
}


================================================

ARCHIVO: src\pages\solicitudes.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import MisSolicitudes from './MisSolicitudes.jsx'
import DetallePrestamo from './DetallePrestamo.jsx'
import RutaProtegida from '../components/routes/RutaProtegida.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as prestamoService from '../services/prestamoService.js'
import { formatearFecha, formatearFechaHora } from '../utils/prestamos.js'

vi.mock('../services/prestamoService.js', () => ({
  listarMisPrestamos: vi.fn(),
  cancelarPrestamo: vi.fn(),
}))

const usuario = { id: '1', nombres: 'Jairo', apellidos: 'Maigua', rol: 'estudiante' }
const laptop = { _id: '64b000000000000000000a01', nombre: 'Laptop Dell Inspiron 15', categoria: 'tecnico', imagen: '' }
const kit = { _id: '64b000000000000000000a02', nombre: 'Kit de herramientas básicas', categoria: 'tecnico', imagen: '' }
const tablet = { _id: '64b000000000000000000a03', nombre: 'Tablet gráfica Wacom', categoria: 'tecnico', imagen: '' }

const PRESTAMOS = [
  { _id: 'p1', estado: 'aprobado', recurso: laptop, motivoPrestamo: 'Proyecto de tesis', fechaDevolucionProgramada: '2099-09-22T10:00:00Z', createdAt: '2026-09-15T10:00:00Z' },
  { _id: 'p2', estado: 'pendiente', recurso: kit, fechaDevolucionProgramada: '2099-10-01T10:00:00Z', createdAt: '2026-09-12T10:00:00Z' },
  { _id: 'p3', estado: 'rechazado', recurso: tablet, motivoRechazo: 'Sin stock', fechaDevolucionProgramada: '2026-09-10T10:00:00Z', createdAt: '2026-09-05T10:00:00Z' },
]

const renderEn = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/login" element={<p>Login</p>} />
        <Route element={<RutaProtegida roles={['estudiante']} />}>
          <Route path="/solicitudes" element={<MisSolicitudes />} />
          <Route path="/solicitudes/:id" element={<DetallePrestamo />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
  prestamoService.listarMisPrestamos.mockResolvedValue({ total: PRESTAMOS.length, prestamos: PRESTAMOS })
})

describe('Mis solicitudes (HU-007)', () => {
  test('sin sesión redirige al login', () => {
    useAuthStore.getState().cerrarSesion()
    renderEn('/solicitudes')
    expect(screen.getByText('Login')).toBeInTheDocument()
  })

  test('lista las solicitudes y filtra por estado', async () => {
    renderEn('/solicitudes')
    const lista = within(await screen.findByRole('region', { name: 'Solicitudes' }))
    expect(await lista.findByText('Laptop Dell Inspiron 15')).toBeInTheDocument()
    expect(lista.getByText('Tablet gráfica Wacom')).toBeInTheDocument()
    expect(lista.getByText('1')).toBeInTheDocument()

    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'rechazadas')
    expect(lista.queryByText('Laptop Dell Inspiron 15')).not.toBeInTheDocument()
    expect(lista.getByText('Tablet gráfica Wacom')).toBeInTheDocument()
  })

  test('busca recursos y presenta las acciones con el estilo de Herramientas', async () => {
    const user = userEvent.setup()
    renderEn('/solicitudes')

    const tabla = await screen.findByRole('region', { name: 'Lista de solicitudes' })
    expect(tabla).toHaveClass('max-h-[70vh]', 'overflow-y-auto', 'overflow-x-hidden', 'scroll-tabla')
    expect(tabla).toHaveAttribute('tabindex', '0')
    expect(within(tabla).getByText('Acciones')).toHaveClass('text-center')
    expect(within(tabla).getByText('Estado')).toHaveClass('text-center')

    const busqueda = screen.getByRole('searchbox', { name: 'Buscar recurso...' })
    await user.type(busqueda, 'kit')

    expect(within(tabla).getByText('Kit de herramientas básicas')).toBeInTheDocument()
    expect(within(tabla).queryByText('Laptop Dell Inspiron 15')).not.toBeInTheDocument()

    await user.clear(busqueda)
    const enlaceVer = within(tabla).getByRole('link', { name: 'Ver solicitud de Kit de herramientas básicas' })
    const botonCancelar = within(tabla).getByRole('button', { name: 'Cancelar solicitud de Kit de herramientas básicas' })
    expect(enlaceVer.parentElement).toHaveClass('lg:justify-center')
    expect(within(tabla).getByText('En revisión').parentElement).toHaveClass('flex', 'justify-center')
    expect(botonCancelar.querySelector('svg path')).toHaveAttribute('d', 'M18 6 6 18M6 6l12 12')
    for (const accion of [enlaceVer, botonCancelar]) {
      expect(accion).toHaveClass('h-9', 'w-9')
      expect(accion.querySelector('svg')).toHaveAttribute('stroke-width', '2')
    }
    expect(enlaceVer).toHaveAttribute('title', 'Ver solicitud')
    expect(botonCancelar).toHaveAttribute('title', 'Cancelar solicitud')
  })

  test('navega desde la lista al detalle y permite regresar sin recargar la página', async () => {
    const user = userEvent.setup()
    renderEn('/solicitudes')

    await user.click(await screen.findByRole('link', { name: 'Ver solicitud de Laptop Dell Inspiron 15' }))
    expect(await screen.findByRole('heading', { name: 'Laptop Dell Inspiron 15' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Mis solicitudes' }))
    expect(await screen.findByRole('heading', { name: 'Mis Solicitudes' })).toBeInTheDocument()
    expect(screen.getByText('Laptop Dell Inspiron 15')).toBeInTheDocument()
  })

  test('mantiene alineada la fecha aunque el recurso tenga un nombre largo', async () => {
    const prestamosConDomino = [
      {
        _id: 'p-domino',
        estado: 'entregado',
        recurso: { _id: 'r-domino', nombre: 'Juego de dominó profesional de doble nueve', categoria: 'recreativo', imagen: '' },
        fechaDevolucion: '2099-09-22T10:00:00Z',
        createdAt: '2026-09-15T10:00:00Z',
      },
      {
        _id: 'p-corto',
        estado: 'pendiente',
        recurso: { _id: 'r-corto', nombre: 'Regla', categoria: 'tecnico', imagen: '' },
        fechaDevolucion: '2099-09-22T10:00:00Z',
        createdAt: '2026-09-12T10:00:00Z',
      },
    ]
    prestamoService.listarMisPrestamos.mockResolvedValueOnce({ prestamos: prestamosConDomino })
    renderEn('/solicitudes')

    const filaDomino = (await screen.findByText('Juego de dominó profesional de doble nueve')).closest('li')
    const filaCorta = screen.getByText('Regla').closest('li')
    const columnaFecha = [...within(filaDomino).getAllByText(formatearFecha(prestamosConDomino[0].createdAt))]
      .find((elemento) => elemento.classList.contains('whitespace-nowrap'))

    expect(columnaFecha).toBeInTheDocument()
    expect(filaDomino.className).toContain('lg:grid-cols-[6rem_minmax(0,1fr)_9rem_8rem_10rem]')
    expect(filaCorta.className).toContain('lg:grid-cols-[6rem_minmax(0,1fr)_9rem_8rem_10rem]')
  })

  test('solo permite cancelar solicitudes pendientes', async () => {
    prestamoService.cancelarPrestamo.mockResolvedValue({ msg: 'Solicitud cancelada correctamente' })
    renderEn('/solicitudes')

    expect(await screen.findByRole('button', { name: 'Cancelar solicitud de Kit de herramientas básicas' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Cancelar solicitud de Tablet gráfica Wacom' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Cancelar solicitud de Kit de herramientas básicas' }))
    const dialogo = within(screen.getByRole('alertdialog'))
    await userEvent.type(dialogo.getByLabelText('Motivo de cancelación'), 'El grupo cambió la fecha del proyecto')
    await userEvent.click(dialogo.getByRole('button', { name: 'Sí, cancelar' }))

    expect(prestamoService.cancelarPrestamo).toHaveBeenCalledWith('p2', 'El grupo cambió la fecha del proyecto')
    expect(await screen.findByText('Solicitud cancelada correctamente')).toBeInTheDocument()
  })
})

describe('Detalle del préstamo (HU-007)', () => {
  test('muestra la información y las instrucciones de retiro', async () => {
    renderEn('/solicitudes/p1')

    expect(await screen.findByRole('heading', { name: 'Laptop Dell Inspiron 15' })).toBeInTheDocument()
    expect(screen.getByText('Proyecto de tesis')).toBeInTheDocument()
    expect(screen.getByText('Días restantes')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Ver instrucciones' }))
    expect(screen.getByRole('heading', { name: 'Instrucciones de retiro' })).toBeInTheDocument()
    expect(screen.queryByText(/QR/)).not.toBeInTheDocument()
  })

  test('muestra la fecha y hora del retiro programado', async () => {
    const fechaRetiroProgramada = '2026-12-04T15:00:00.000Z'
    prestamoService.listarMisPrestamos.mockResolvedValueOnce({
      prestamos: [{ ...PRESTAMOS[0], fechaRetiroProgramada }],
    })

    renderEn('/solicitudes/p1')

    expect(await screen.findByText('Retiro programado')).toBeInTheDocument()
    expect(screen.getByText('Retiro programado').nextElementSibling)
      .toHaveTextContent(formatearFechaHora(fechaRetiroProgramada))
  })

  test('muestra quien entregó el recurso, su condición y la evidencia registrada', async () => {
    const prestamoEntregado = {
      _id: 'p-entregado',
      estado: 'entregado',
      recurso: laptop,
      fechaEntrega: '2026-10-12T10:00:00.000Z',
      fechaDevolucion: '2099-09-22T10:00:00Z',
      entrega: {
        responsableNombre: 'María López',
        condicion: 'incompleto',
        observaciones: 'Se entrega con un cable faltante',
        evidencia: { url: 'https://res.cloudinary.com/demo/evidencia.jpg' },
      },
    }
    prestamoService.listarMisPrestamos.mockResolvedValueOnce({ prestamos: [prestamoEntregado] })
    renderEn('/solicitudes/p-entregado')

    const informacion = within(await screen.findByRole('region', { name: 'Información de entrega y devolución' }))
    expect(informacion.getByText('María López')).toBeInTheDocument()
    expect(informacion.getByText('Incompleto')).toBeInTheDocument()
    expect(informacion.getByText('Se entrega con un cable faltante')).toBeInTheDocument()
    expect(informacion.getByRole('link', { name: 'Ver foto' })).toHaveAttribute('href', 'https://res.cloudinary.com/demo/evidencia.jpg')
  })

  test('una solicitud rechazada muestra el motivo y no tiene acciones', async () => {
    renderEn('/solicitudes/p3')

    expect(await screen.findByText('Sin stock')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Ver instrucciones' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Cancelar préstamo' })).not.toBeInTheDocument()
  })

  test('avisa si la solicitud no existe', async () => {
    renderEn('/solicitudes/zzz')
    expect(await screen.findByText('No encontramos esta solicitud.')).toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\pages\vistas.test.jsx
================================================

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Home from './Home.jsx'
import Perfil from './Perfil.jsx'
import RutaProtegida from '../components/routes/RutaProtegida.jsx'
import { useAuthStore } from '../store/authStore.js'
import * as authService from '../services/authService.js'
import * as recursoService from '../services/recursoService.js'

vi.mock('../services/recursoService.js', () => ({ listarRecursos: vi.fn() }))

vi.mock('../services/authService.js', async (importOriginal) => ({
  ...(await importOriginal()),
  obtenerPerfil: vi.fn(),
  obtenerFacultades: vi.fn(),
  actualizarPerfil: vi.fn(),
  cerrarSesion: vi.fn(),
}))

const facultades = [
  { codigo: 'ESFOT', nombre: 'Escuela de Formación de Tecnólogos' },
  { codigo: 'FIS', nombre: 'Ingeniería de Sistemas' },
  { codigo: 'FIEE', nombre: 'Ingeniería Eléctrica y Electrónica' },
  { codigo: 'FIM', nombre: 'Ingeniería Mecánica' },
  { codigo: 'FICA', nombre: 'Ingeniería Civil y Ambiental' },
  { codigo: 'FIQA', nombre: 'Ingeniería Química y Agroindustria' },
  { codigo: 'FIGP', nombre: 'Ingeniería en Geología y Petróleos' },
  { codigo: 'FC', nombre: 'Ciencias' },
  { codigo: 'FCA', nombre: 'Ciencias Administrativas' },
]

const usuario = {
  id: '1',
  nombres: 'Juan Carlos',
  apellidos: 'Pérez López',
  cedula: '1712345675',
  correo: 'juan.perez@epn.edu.ec',
  telefono: '0991234567',
  facultad: 'Ingeniería en Sistemas',
  rol: 'estudiante',
}

const renderApp = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<p>Pantalla de login</p>} />
        <Route element={<RutaProtegida />}>
          <Route path="/perfil" element={<Perfil />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  useAuthStore.getState().cerrarSesion()
  recursoService.listarRecursos.mockResolvedValue({ total: 0, recursos: [] })
  authService.obtenerFacultades.mockResolvedValue(facultades)
})

describe('Landing (HU-001)', () => {
  test('muestra la portada y dirige al registro al comenzar como invitado', () => {
    renderApp('/')

    expect(screen.getByRole('heading', { level: 1, name: /Tu proyecto, nuestras herramientas/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Comenzar ahora/ })).toHaveAttribute('href', '/registro')
    expect(screen.getByRole('link', { name: /Explorar recursos/ })).toHaveAttribute('href', '#recursos')
  })

  test('la sección Recursos muestra el catálogo completo del backend', async () => {
    recursoService.listarRecursos.mockResolvedValue({
      total: 1,
      recursos: [{ _id: 'a1', nombre: 'Kit Arduino Uno', descripcion: '', categoria: 'tecnico', estado: 'disponible', imagen: '' }],
    })
    renderApp('/')

    const recursos = within(screen.getByRole('region', { name: 'Recursos' }))
    expect(await recursos.findByRole('link', { name: 'Kit Arduino Uno' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Recursos' })).toHaveClass('text-polirent-cyan')
    expect(screen.getByRole('heading', { level: 2, name: 'Recomendaciones inteligentes' })).toHaveClass('text-polirent-cyan')
    for (const categoria of ['Técnicos', 'Académicos', 'Recreativos']) {
      expect(recursos.getByRole('button', { name: new RegExp(categoria) })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { level: 2, name: 'Recomendaciones inteligentes' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Iniciar sesión/ }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /Explorar recursos/ })).toHaveAttribute('href', '#recursos')
  })

  test('con sesión muestra al usuario y permite cerrar sesión', async () => {
    authService.cerrarSesion.mockResolvedValue({})
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/')

    expect(screen.getByText('Juan')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Cerrar sesión/ }))

    expect(authService.cerrarSesion).toHaveBeenCalled()
    expect(useAuthStore.getState().token).toBeNull()
  })
})

describe('Perfil (HU-002)', () => {
  test('sin sesión redirige al login', () => {
    renderApp('/perfil')
    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
  })

  test('muestra los datos y guarda los cambios', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    authService.actualizarPerfil.mockResolvedValue({
      msg: 'Perfil actualizado correctamente',
      usuario: { ...usuario, telefono: '0987654321' },
    })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil')

    expect(screen.getByText('1712345675')).toBeInTheDocument()
    const facultad = await screen.findByLabelText('Facultad')
    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })
    expect(facultad).toBeDisabled()
    expect(screen.queryByRole('button', { name: 'Cambiar foto' })).not.toBeInTheDocument()
    const telefono = screen.getByLabelText('Teléfono')
    await userEvent.clear(telefono)
    await userEvent.type(telefono, '0987654321')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(await screen.findByText('Perfil actualizado correctamente')).toBeInTheDocument()
    expect(authService.actualizarPerfil).toHaveBeenCalledWith({ telefono: '0987654321' })
    expect(useAuthStore.getState().usuario.telefono).toBe('0987654321')
  })

  test('limita nombres y apellidos a 30 caracteres mientras se escriben', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil')

    const nombres = await screen.findByLabelText('Nombres')
    const apellidos = screen.getByLabelText('Apellidos')
    await userEvent.clear(nombres)
    await userEvent.type(nombres, 'N'.repeat(35))
    await userEvent.clear(apellidos)
    await userEvent.type(apellidos, 'A'.repeat(35))

    expect(nombres).toHaveValue('N'.repeat(30))
    expect(apellidos).toHaveValue('A'.repeat(30))
    expect(screen.getAllByText('30/30 caracteres', { selector: 'p' })).toHaveLength(2)
    expect(nombres).toHaveAttribute('maxLength', '30')
    expect(apellidos).toHaveAttribute('maxLength', '30')
  })

  test('la facultad del estudiante se muestra como solo lectura', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil')

    const facultad = await screen.findByLabelText('Facultad')
    await screen.findByRole('option', { name: 'Ingeniería de Sistemas' })
    expect(facultad).toBeDisabled()
    expect(facultad).toHaveValue('FIS')
    expect(screen.getByText('La facultad asociada a tu cuenta es de solo lectura.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Guardar cambios' })).toBeDisabled()
    expect(authService.actualizarPerfil).not.toHaveBeenCalled()
  })

  test('la facultad del administrador también es de solo lectura aunque no esté asignada', async () => {
    const administrador = { ...usuario, facultad: null, rol: 'administrador' }
    authService.obtenerPerfil.mockResolvedValue({ usuario: administrador })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario: administrador })
    renderApp('/perfil')

    expect(screen.getByRole('heading', { name: 'Configuración de cuenta' })).toHaveClass('text-polirent-cyan', 'dark:text-polirent-cyan')
    expect(screen.getByRole('heading', { name: 'Información personal' })).toHaveClass('text-polirent-cyan', 'dark:text-polirent-cyan')
    const facultad = await screen.findByLabelText('Facultad')
    await screen.findByRole('option', { name: 'Facultad no asignada' })
    expect(facultad).toBeDisabled()
    expect(facultad).toHaveValue('')
    expect(screen.getByText('No hay una facultad registrada para esta cuenta.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Guardar cambios' })).toBeDisabled()
    expect(authService.actualizarPerfil).not.toHaveBeenCalled()
  })

  test('la pestaña Seguridad muestra el cambio de contraseña', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil')

    expect(screen.queryByLabelText('Contraseña actual')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('tab', { name: 'Seguridad' }))
    expect(screen.getByLabelText('Contraseña actual')).toBeInTheDocument()
    expect(screen.queryByLabelText('Teléfono')).not.toBeInTheDocument()
  })

  test('la pestaña Notificaciones se enfoca en penalizaciones y comprobantes de pago', async () => {
    const administrador = { ...usuario, rol: 'administrador' }
    authService.obtenerPerfil.mockResolvedValue({ usuario: administrador })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario: administrador })
    renderApp('/perfil?seccion=notificaciones')

    expect(await screen.findByText(/Estas preferencias de pagos estarán disponibles próximamente/)).toBeInTheDocument()
    const penalizacion = screen.getByRole('checkbox', {
      name: 'Avisarme cuando se registre una penalización por un recurso prestado.',
    })
    const comprobante = screen.getByRole('checkbox', {
      name: 'Avisarme cuando se confirme o rechace el comprobante de pago de una penalización.',
    })

    expect(penalizacion).toBeDisabled()
    expect(comprobante).toBeDisabled()
    expect(screen.getByText(/recibirás los avisos en la campana y por correo/)).toBeInTheDocument()
  })

  test('la pestaña Notificaciones conserva las opciones anteriores para estudiantes', async () => {
    authService.obtenerPerfil.mockResolvedValue({ usuario })
    useAuthStore.getState().iniciarSesion({ token: 'jwt', usuario })
    renderApp('/perfil?seccion=notificaciones')

    expect(await screen.findByText('Estas preferencias estarán disponibles próximamente.')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', {
      name: 'Avisarme por correo cuando cambie el estado de una solicitud.',
    })).toBeDisabled()
    expect(screen.getByRole('checkbox', {
      name: 'Recordarme un día antes de la fecha de devolución.',
    })).toBeDisabled()
    expect(screen.queryByText(/preferencias de pagos/)).not.toBeInTheDocument()
  })
})


================================================

ARCHIVO: src\services\asistenteService.js
================================================

import axiosClient from '../api/axiosCliente.js'

export const conversarConAsistente = async ({ mensaje, historial = [] }, { signal } = {}) => {
  const { data } = await axiosClient.post('/api/asistente', { mensaje, historial }, { signal, timeout: 45000 })
  return data
}


================================================

ARCHIVO: src\services\asistenteService.test.js
================================================

import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import { conversarConAsistente } from './asistenteService.js'

afterEach(() => vi.restoreAllMocks())

describe('asistenteService', () => {
  test('envía mensaje e historial al endpoint del asistente', async () => {
    const respuesta = { tipo: 'ayuda', respuesta: 'Puedes explorar el catálogo.', recomendaciones: [], enlaces: [] }
    const post = vi.spyOn(axiosClient, 'post').mockResolvedValue({ data: respuesta })
    const historial = [{ rol: 'usuario', texto: 'hola' }]

    await expect(conversarConAsistente({ mensaje: '¿Cómo reservo?', historial })).resolves.toEqual(respuesta)

    expect(post).toHaveBeenCalledWith(
      '/api/asistente',
      { mensaje: '¿Cómo reservo?', historial },
      { signal: undefined, timeout: 45000 },
    )
  })
})


================================================

ARCHIVO: src\services\authService.js
================================================

import axiosClient from '../api/axiosCliente.js'

export const iniciarSesion = async ({ correo, password }) => {
  const { data } = await axiosClient.post('/api/login', { correo, password })
  return data
}

export const registrarUsuario = async (usuario) => {
  const { data } = await axiosClient.post('/api/registro', usuario)
  return data
}

export const obtenerFacultades = async () => {
  const { data } = await axiosClient.get('/api/facultades')
  return data.facultades
}

export const cerrarSesion = async () => {
  const { data } = await axiosClient.post('/api/logout')
  return data
}

export const obtenerPerfil = async () => {
  const { data } = await axiosClient.get('/api/perfil')
  return data
}

export const actualizarPerfil = async (cambios) => {
  const { data } = await axiosClient.put('/api/perfil', cambios)
  return data
}

export const solicitarRecuperacion = async (correo) => {
  const { data } = await axiosClient.post('/api/recuperar-clave', { correo })
  return data
}

export const restablecerClave = async (token, { password, confirmarPassword }) => {
  const { data } = await axiosClient.post(`/api/recuperar-clave/${encodeURIComponent(token)}`, {
    password,
    confirmarPassword,
  })
  return data
}

export const obtenerMensajeError = (error) => {
  if (error.response) {
    return error.response.data?.msg || error.response.data?.message || 'No se pudo completar la solicitud.'
  }
  if (error.request) {
    return 'No se pudo conectar con el servidor. Inténtalo nuevamente.'
  }
  return 'Ocurrió un error inesperado. Inténtalo nuevamente.'
}


================================================

ARCHIVO: src\services\authService.test.js
================================================

import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import { obtenerFacultades } from './authService.js'

afterEach(() => vi.restoreAllMocks())

describe('authService', () => {
  test('consulta la lista oficial de facultades', async () => {
    const facultades = [{ codigo: 'ESFOT', nombre: 'Escuela de Formación de Tecnólogos' }]
    const get = vi.spyOn(axiosClient, 'get').mockResolvedValue({ data: { facultades } })

    await expect(obtenerFacultades()).resolves.toEqual(facultades)
    expect(get).toHaveBeenCalledWith('/api/facultades')
  })
})


================================================

ARCHIVO: src\services\notificacionService.js
================================================

import axiosClient from '../api/axiosCliente.js'

export const listarNotificaciones = async ({ leida } = {}, { signal } = {}) => {
  const params = {}
  if (leida !== undefined) params.leida = leida
  const { data } = await axiosClient.get('/api/notificaciones', { params, signal })
  return data
}

export const marcarNotificacionLeida = async (id) => {
  const { data } = await axiosClient.put(`/api/notificaciones/${id}/leida`)
  return data
}

export const marcarTodasNotificacionesLeidas = async () => {
  const { data } = await axiosClient.put('/api/notificaciones/leidas')
  return data
}


================================================

ARCHIVO: src\services\penalizacionService.js
================================================

import axiosClient from '../api/axiosCliente.js'

/* El estudiante consulta sus penalizaciones y el resumen de deuda */
export const consultarMisPenalizaciones = async ({ estado } = {}, { signal } = {}) => {
  const params = estado ? { estado } : {}
  const { data } = await axiosClient.get('/api/penalizaciones/mis', { params, signal })
  return data
}

/* HU-004: el administrador consulta todas las penalizaciones */
export const listarPenalizaciones = async ({ estado, usuario, desde, hasta } = {}, { signal } = {}) => {
  const params = {}
  if (estado) params.estado = estado
  if (usuario) params.usuario = usuario
  if (desde) params.desde = desde
  if (hasta) params.hasta = hasta

  const { data } = await axiosClient.get('/api/penalizaciones', { params, signal })
  return data
}

export const pagarPenalizacion = async (id) => {
  const { data } = await axiosClient.put(`/api/penalizaciones/${id}/pagar`)
  return data
}

export const enviarComprobante = async (id, { comprobante, metodoPago, observaciones }) => {
  const datos = new FormData()
  datos.append('comprobante', comprobante)
  if (metodoPago) datos.append('metodoPago', metodoPago)
  if (observaciones !== undefined) datos.append('observaciones', observaciones)
  const { data } = await axiosClient.put(`/api/penalizaciones/${id}/comprobante`, datos, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const anularPenalizacion = async (id, motivoAnulacion) => {
  const { data } = await axiosClient.put(`/api/penalizaciones/${id}/anular`, { motivoAnulacion })
  return data
}

export const rechazarComprobante = async (id, motivoRechazoComprobante) => {
  const { data } = await axiosClient.put(`/api/penalizaciones/${id}/rechazar-comprobante`, {
    motivoRechazoComprobante,
  })
  return data
}


================================================

ARCHIVO: src\services\penalizacionService.test.js
================================================

import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import {
  anularPenalizacion,
  consultarMisPenalizaciones,
  enviarComprobante,
  pagarPenalizacion,
  rechazarComprobante,
} from './penalizacionService.js'

afterEach(() => vi.restoreAllMocks())

describe('penalizacionService', () => {
  test('consulta las penalizaciones del estudiante y transmite estado y signal', async () => {
    const respuesta = { total: 1, totalAdeudado: 8, penalizaciones: [] }
    const signal = new AbortController().signal
    const get = vi.spyOn(axiosClient, 'get').mockResolvedValue({ data: respuesta })

    await expect(consultarMisPenalizaciones({ estado: 'pendiente' }, { signal })).resolves.toEqual(respuesta)
    expect(get).toHaveBeenCalledWith('/api/penalizaciones/mis', {
      params: { estado: 'pendiente' },
      signal,
    })
  })

  test('registra el pago de una penalización por id', async () => {
    const respuesta = { msg: 'Pago registrado correctamente' }
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: respuesta })

    await expect(pagarPenalizacion('penalizacion-1')).resolves.toEqual(respuesta)
    expect(put).toHaveBeenCalledWith('/api/penalizaciones/penalizacion-1/pagar')
  })

  test('envía el comprobante, el método de pago y las observaciones como multipart/form-data', async () => {
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Comprobante enviado' } })
    const comprobante = new File(['imagen'], 'pago.png', { type: 'image/png' })

    await enviarComprobante('penalizacion-3', {
      comprobante,
      metodoPago: 'transferencia',
      observaciones: 'Transferencia del día',
    })

    const [url, datos, config] = put.mock.calls[0]
    expect(url).toBe('/api/penalizaciones/penalizacion-3/comprobante')
    expect(datos).toBeInstanceOf(FormData)
    expect(datos.get('comprobante')).toBe(comprobante)
    expect(datos.get('metodoPago')).toBe('transferencia')
    expect(datos.get('referencia')).toBeNull()
    expect(datos.get('observaciones')).toBe('Transferencia del día')
    expect(config.headers['Content-Type']).toBe('multipart/form-data')
  })

  test('envía motivoAnulacion al anular una penalización', async () => {
    const respuesta = { msg: 'Penalización anulada correctamente' }
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: respuesta })

    await expect(anularPenalizacion('penalizacion-2', 'Artículo repuesto')).resolves.toEqual(respuesta)
    expect(put).toHaveBeenCalledWith('/api/penalizaciones/penalizacion-2/anular', {
      motivoAnulacion: 'Artículo repuesto',
    })
  })

  test('envía motivoRechazoComprobante al rechazar un comprobante', async () => {
    const respuesta = { msg: 'Comprobante rechazado correctamente' }
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: respuesta })

    await expect(rechazarComprobante('penalizacion-4', 'La foto no se lee')).resolves.toEqual(respuesta)
    expect(put).toHaveBeenCalledWith('/api/penalizaciones/penalizacion-4/rechazar-comprobante', {
      motivoRechazoComprobante: 'La foto no se lee',
    })
  })
})


================================================

ARCHIVO: src\services\prestamoService.js
================================================

import axiosClient from '../api/axiosCliente.js'

/* Solicitudes del estudiante autenticado (filtro opcional por estado) */
export const listarMisPrestamos = async ({ estado } = {}, { signal } = {}) => {
  const params = estado ? { estado } : {}
  const { data } = await axiosClient.get('/api/prestamos/mis', { params, signal })
  return data
}

/* HU-008: historial del estudiante con filtros opcionales por estado y rango de fechas */
export const listarHistorialPrestamos = async ({ estado, desde, hasta } = {}, { signal } = {}) => {
  const params = {}
  if (estado) params.estado = estado
  if (desde) params.desde = desde
  if (hasta) params.hasta = hasta
  const { data } = await axiosClient.get('/api/historial', { params, signal })
  return data
}

export const obtenerTerminosPrestamo = async ({ signal } = {}) => {
  const { data } = await axiosClient.get('/api/terminos', { signal })
  return data
}

/* HU-008: docente de referencia y aceptación de términos son obligatorios */
export const solicitarPrestamo = async ({
  recursoId,
  fechaDevolucion,
  fechaRetiro,
  horaRetiro,
  horaDevolucion,
  cantidad,
  motivoPrestamo,
  aceptaTerminos,
  docenteReferencia,
}) => {
  const cuerpo = {
    recursoId,
    fechaDevolucion,
    motivoPrestamo,
    aceptaTerminos,
    docenteReferencia,
  }
  if (fechaRetiro) cuerpo.fechaRetiro = fechaRetiro
  if (horaRetiro) cuerpo.horaRetiro = horaRetiro
  if (horaDevolucion) cuerpo.horaDevolucion = horaDevolucion
  if (cantidad) cuerpo.cantidad = cantidad
  const { data } = await axiosClient.post('/api/prestamos', cuerpo)
  return data
}

/* El multipart explícito evita que axios serialice la evidencia como JSON */
export const registrarEntrega = async (id, { responsable, observaciones, condicion, evidencia }) => {
  const datos = new FormData()
  if (responsable) datos.append('responsable', responsable)
  if (observaciones) datos.append('observaciones', observaciones)
  if (condicion) datos.append('condicion', condicion)
  if (evidencia) datos.append('evidencia', evidencia)
  const { data } = await axiosClient.put(`/api/prestamos/${id}/entregar`, datos, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const registrarDevolucion = async (id, { responsable, observaciones, condicion, evidencia }) => {
  const datos = new FormData()
  if (responsable) datos.append('responsable', responsable)
  if (observaciones) datos.append('observaciones', observaciones)
  if (condicion) datos.append('condicion', condicion)
  if (evidencia) datos.append('evidencia', evidencia)
  const { data } = await axiosClient.put(`/api/prestamos/${id}/devolver`, datos, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

/* Solo se pueden cancelar solicitudes pendientes */
export const cancelarPrestamo = async (id, motivoCancelacion) => {
  const { data } = await axiosClient.put(`/api/prestamos/${id}/cancelar`, { motivoCancelacion })
  return data
}

/* HU-003: el administrador consulta todas las solicitudes (filtro opcional por estado) */
export const listarPrestamos = async ({ estado } = {}, { signal } = {}) => {
  const params = estado ? { estado } : {}
  const { data } = await axiosClient.get('/api/prestamos', { params, signal })
  return data
}

export const aprobarPrestamo = async (id) => {
  const { data } = await axiosClient.put(`/api/prestamos/${id}/aprobar`)
  return data
}

/* motivo obligatorio (30–200 caracteres) */
export const rechazarPrestamo = async (id, motivoRechazo) => {
  const { data } = await axiosClient.put(`/api/prestamos/${id}/rechazar`, { motivoRechazo })
  return data
}


================================================

ARCHIVO: src\services\prestamoService.test.js
================================================

import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import { cancelarPrestamo, rechazarPrestamo, registrarDevolucion, registrarEntrega, solicitarPrestamo } from './prestamoService.js'

afterEach(() => vi.restoreAllMocks())

describe('prestamoService', () => {
  test('envía el motivo obligatorio al cancelar una solicitud', async () => {
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Solicitud cancelada' } })
    await cancelarPrestamo('prestamo-1', 'Ya no necesito retirar el recurso')
    expect(put).toHaveBeenCalledWith('/api/prestamos/prestamo-1/cancelar', {
      motivoCancelacion: 'Ya no necesito retirar el recurso',
    })
  })
  test('envía motivoPrestamo al solicitar y motivoRechazo al rechazar', async () => {
    const post = vi.spyOn(axiosClient, 'post').mockResolvedValue({ data: { prestamo: { _id: 'prestamo-1' } } })
    await solicitarPrestamo({
      recursoId: 'recurso-1',
      fechaDevolucion: '2026-12-10',
      fechaRetiro: '2026-12-02',
      horaRetiro: '10:30',
      horaDevolucion: '16:00',
      motivoPrestamo: 'Proyecto de laboratorio',
      aceptaTerminos: true,
      docenteReferencia: { nombre: 'Carlos Ruiz', correo: 'carlos@epn.edu.ec' },
    })
    expect(post).toHaveBeenCalledWith('/api/prestamos', expect.objectContaining({
      motivoPrestamo: 'Proyecto de laboratorio',
      fechaRetiro: '2026-12-02',
      horaRetiro: '10:30',
      horaDevolucion: '16:00',
    }))

    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Solicitud rechazada' } })
    await rechazarPrestamo('prestamo-1', 'El recurso no está disponible para esta solicitud')
    expect(put).toHaveBeenCalledWith('/api/prestamos/prestamo-1/rechazar', {
      motivoRechazo: 'El recurso no está disponible para esta solicitud',
    })
  })

  test('envía evidencia de entrega como multipart/form-data', async () => {
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Entrega registrada' } })
    const evidencia = new File(['foto'], 'evidencia.png', { type: 'image/png' })

    await registrarEntrega('prestamo-1', {
      responsable: 'María López',
      observaciones: 'Se entrega con estuche',
      condicion: 'bueno',
      evidencia,
    })

    const [url, datos, config] = put.mock.calls[0]
    expect(url).toBe('/api/prestamos/prestamo-1/entregar')
    expect(datos).toBeInstanceOf(FormData)
    expect(datos.get('responsable')).toBe('María López')
    expect(datos.get('observaciones')).toBe('Se entrega con estuche')
    expect(datos.get('condicion')).toBe('bueno')
    expect(datos.get('evidencia')).toBeInstanceOf(File)
    expect(config.headers['Content-Type']).toBe('multipart/form-data')
  })

  test('envía condición y evidencia de devolución como multipart/form-data', async () => {
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: { msg: 'Devolución registrada' } })
    const evidencia = new File(['foto'], 'danio.jpg', { type: 'image/jpeg' })

    await registrarDevolucion('prestamo-2', {
      responsable: 'María López',
      observaciones: 'Carcasa agrietada',
      condicion: 'danado',
      evidencia,
    })

    const [url, datos, config] = put.mock.calls[0]
    expect(url).toBe('/api/prestamos/prestamo-2/devolver')
    expect(datos).toBeInstanceOf(FormData)
    expect(datos.get('responsable')).toBe('María López')
    expect(datos.get('observaciones')).toBe('Carcasa agrietada')
    expect(datos.get('condicion')).toBe('danado')
    expect(datos.get('evidencia')).toBeInstanceOf(File)
    expect(config.headers['Content-Type']).toBe('multipart/form-data')
  })
})


================================================

ARCHIVO: src\services\recomendacionService.js
================================================

import axiosClient from '../api/axiosCliente.js'

/* HU-009: recursos recomendados según el contexto del proyecto (5–500 caracteres) */
export const obtenerRecomendaciones = async ({ contexto, recursosSeleccionados, limite }, { signal } = {}) => {
  const { data } = await axiosClient.post('/api/recomendaciones', { contexto, recursosSeleccionados, limite }, { signal })
  return data
}


================================================

ARCHIVO: src\services\recursoService.js
================================================

import axiosClient from '../api/axiosCliente.js'

// Sin este encabezado axios convierte el FormData a JSON (el cliente usa application/json por defecto)
// y la imagen se pierde; en el navegador axios lo reemplaza por el boundary correcto.
const MULTIPART = { headers: { 'Content-Type': 'multipart/form-data' } }

const aFormData = ({ imagen, ...campos }) => {
  const datos = new FormData()
  Object.entries(campos).forEach(([clave, valor]) => {
    if (valor !== undefined && valor !== null) datos.append(clave, valor)
  })
  if (imagen instanceof File) datos.append('imagen', imagen)
  // cadena vacía = quitar la imagen actual (llega al backend como campo de texto)
  else if (imagen === '') datos.append('imagen', '')
  return datos
}

/* Filtros opcionales: categoria, estado, buscar */
export const listarRecursos = async (filtros = {}, { signal } = {}) => {
  const params = Object.fromEntries(Object.entries(filtros).filter(([, v]) => v))
  const { data } = await axiosClient.get('/api/recursos', { params, signal })
  return data
}

export const obtenerRecurso = async (id) => {
  const { data } = await axiosClient.get(`/api/recursos/${id}`)
  return data
}

export const crearRecurso = async (recurso) => {
  const { data } = await axiosClient.post('/api/recursos', aFormData(recurso), MULTIPART)
  return data
}

export const actualizarRecurso = async (id, recurso) => {
  const { data } = await axiosClient.put(`/api/recursos/${id}`, aFormData(recurso), MULTIPART)
  return data
}

export const eliminarRecurso = async (id) => {
  const { data } = await axiosClient.delete(`/api/recursos/${id}`)
  return data
}


================================================

ARCHIVO: src\services\recursoService.test.js
================================================

import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import { actualizarRecurso, crearRecurso, listarRecursos } from './recursoService.js'

afterEach(() => vi.restoreAllMocks())

describe('recursoService', () => {
  test('envía los recursos como multipart para no perder la imagen', async () => {
    const post = vi.spyOn(axiosClient, 'post').mockResolvedValue({ data: {} })
    const imagen = new File(['x'], 'kit.png', { type: 'image/png' })
    await crearRecurso({
      nombre: 'Kit',
      categoria: 'tecnico',
      descripcion: '',
      cantidad: 5,
      precio: 45.25,
      etiquetas: ['arduino', 'robotica'],
      imagen,
    })

    const [url, cuerpo, config] = post.mock.calls[0]
    expect(url).toBe('/api/recursos')
    expect(cuerpo).toBeInstanceOf(FormData)
    expect(cuerpo.get('imagen')).toBeInstanceOf(File)
    expect(cuerpo.get('nombre')).toBe('Kit')
    expect(cuerpo.get('cantidad')).toBe('5')
    expect(cuerpo.get('precio')).toBe('45.25')
    expect(cuerpo.get('etiquetas')).toBe('arduino,robotica')
    expect(config.headers['Content-Type']).toBe('multipart/form-data')
  })

  test('una imagen vacía indica que se debe quitar la actual', async () => {
    const put = vi.spyOn(axiosClient, 'put').mockResolvedValue({ data: {} })
    await actualizarRecurso('a1', { nombre: 'Kit', imagen: '' })
    expect(put.mock.calls[0][1].get('imagen')).toBe('')
  })

  test('omite los filtros vacíos al listar', async () => {
    const get = vi.spyOn(axiosClient, 'get').mockResolvedValue({ data: { recursos: [] } })
    await listarRecursos({ categoria: 'tecnico', estado: '', buscar: '' })
    expect(get.mock.calls[0][1].params).toEqual({ categoria: 'tecnico' })
  })
})


================================================

ARCHIVO: src\services\reporteService.js
================================================

import axiosClient from '../api/axiosCliente.js'

/* HU-004: metricas generales del administrador */
export const consultarMetricas = async ({ signal } = {}) => {
  if (import.meta.env && import.meta.env.MODE === 'test') return null
  const { data } = await axiosClient.get('/api/metricas', { signal })
  return data
}

/* HU-004: reportes CSV/JSON, filtros opcionales por fechas, estado y formato */
export const consultarReportePrestamos = async ({ desde, hasta, estado, formato } = {}, { signal } = {}) => {
  const params = {}
  if (desde) params.desde = desde
  if (hasta) params.hasta = hasta
  if (estado) params.estado = estado
  if (formato) params.formato = formato

  const { data } = await axiosClient.get('/api/reportes/prestamos', {
    params,
    signal,
    responseType: formato === 'csv' ? 'blob' : 'json',
  })
  return data
}

export const consultarReporteRecursos = async ({ desde, hasta, formato } = {}, { signal } = {}) => {
  const params = {}
  if (desde) params.desde = desde
  if (hasta) params.hasta = hasta
  if (formato) params.formato = formato

  const { data } = await axiosClient.get('/api/reportes/recursos', {
    params,
    signal,
    responseType: formato === 'csv' ? 'blob' : 'json',
  })
  return data
}

export const consultarReportePenalizaciones = async ({ desde, hasta, estado, formato } = {}, { signal } = {}) => {
  const params = {}
  if (desde) params.desde = desde
  if (hasta) params.hasta = hasta
  if (estado) params.estado = estado
  if (formato) params.formato = formato

  const { data } = await axiosClient.get('/api/reportes/penalizaciones', {
    params,
    signal,
    responseType: formato === 'csv' ? 'blob' : 'json',
  })
  return data
}


================================================

ARCHIVO: src\services\reporteService.test.js
================================================

import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import { consultarReportePenalizaciones } from './reporteService.js'

afterEach(() => vi.restoreAllMocks())

describe('reporteService', () => {
  test('descarga el reporte de penalizaciones con sus filtros en CSV', async () => {
    const archivo = new Blob(['reporte'])
    const signal = new AbortController().signal
    const get = vi.spyOn(axiosClient, 'get').mockResolvedValue({ data: archivo })

    const respuesta = await consultarReportePenalizaciones(
      { desde: '2026-10-01', hasta: '2026-10-31', estado: 'pendiente', formato: 'csv' },
      { signal },
    )

    expect(get).toHaveBeenCalledWith('/api/reportes/penalizaciones', {
      params: { desde: '2026-10-01', hasta: '2026-10-31', estado: 'pendiente', formato: 'csv' },
      signal,
      responseType: 'blob',
    })
    expect(respuesta).toBe(archivo)
  })
})


================================================

ARCHIVO: src\services\usuarioService.js
================================================

import axiosClient from '../api/axiosCliente.js'

export const listarUsuarios = async (filtros = {}, { signal } = {}) => {
  const params = Object.fromEntries(Object.entries(filtros).filter(([, valor]) => valor))
  const { data } = await axiosClient.get('/api/usuarios', { params, signal })
  return data
}

export const eliminarUsuario = async (id) => {
  const { data } = await axiosClient.delete(`/api/usuarios/${id}`)
  return data
}


================================================

ARCHIVO: src\services\usuarioService.test.js
================================================

import { afterEach, describe, expect, test, vi } from 'vitest'
import axiosClient from '../api/axiosCliente.js'
import { eliminarUsuario, listarUsuarios } from './usuarioService.js'

afterEach(() => vi.restoreAllMocks())

describe('usuarioService', () => {
  test('consulta usuarios y omite filtros vacíos', async () => {
    const usuarios = [{ id: 'u1', nombres: 'Ana', rol: 'estudiante' }]
    const get = vi.spyOn(axiosClient, 'get').mockResolvedValue({ data: { total: 1, usuarios } })

    await expect(listarUsuarios({ rol: 'estudiante', buscar: '' })).resolves.toEqual({ total: 1, usuarios })
    expect(get).toHaveBeenCalledWith('/api/usuarios', { params: { rol: 'estudiante' }, signal: undefined })
  })

  test('elimina un usuario por su id', async () => {
    const eliminar = vi.spyOn(axiosClient, 'delete').mockResolvedValue({ data: { msg: 'Alumno eliminado correctamente' } })

    await expect(eliminarUsuario('u1')).resolves.toEqual({ msg: 'Alumno eliminado correctamente' })
    expect(eliminar).toHaveBeenCalledWith('/api/usuarios/u1')
  })
})


================================================

ARCHIVO: src\store\authStore.js
================================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Sesión del usuario (persistida en localStorage bajo 'polirent-auth')
export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      usuario: null,
      iniciarSesion: ({ token, usuario }) => set({ token, usuario }),
      actualizarUsuario: (usuario) => set({ usuario }),
      setToken: (token) => set({ token }),
      cerrarSesion: () => set({ token: null, usuario: null }),
    }),
    { name: 'polirent-auth' },
  ),
)

export const esAdministrador = (usuario) => usuario?.rol === 'administrador'

// Pantalla a la que llega cada rol al iniciar sesión
export const rutaInicio = (usuario) => (esAdministrador(usuario) ? '/admin' : '/dashboard')


================================================

ARCHIVO: src\store\consultasStore.js
================================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAXIMO = 5

// Últimas consultas al asistente de recomendaciones, por usuario (persistidas en 'polirent-consultas')
export const useConsultasStore = create(
  persist(
    (set) => ({
      porUsuario: {},
      agregarConsulta: (clave, texto) =>
        set((state) => {
          const anteriores = (state.porUsuario[clave] ?? []).filter((c) => c.texto !== texto)
          return { porUsuario: { ...state.porUsuario, [clave]: [{ texto, fecha: Date.now() }, ...anteriores].slice(0, MAXIMO) } }
        }),
      borrarConsultas: (clave) =>
        set((state) => {
          const porUsuario = { ...state.porUsuario }
          delete porUsuario[clave]
          return { porUsuario }
        }),
    }),
    { name: 'polirent-consultas' },
  ),
)


================================================

ARCHIVO: src\test\setup.js
================================================

import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

if (typeof HTMLCanvasElement !== 'undefined') {
  HTMLCanvasElement.prototype.getContext = () => null
}

if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })
}

afterEach(() => {
  cleanup()
  localStorage.clear()
})


================================================

ARCHIVO: src\utils\estadisticas.js
================================================

import { CATEGORIAS } from './recursos.jsx'
import { codigoSolicitud } from './reporte.js'

const DIA = 24 * 60 * 60 * 1000
const inicioDelDia = (ms) => new Date(new Date(ms).setHours(0, 0, 0, 0))

/* Por categoría: total, disponibles, en uso (prestados) y en mantenimiento */
export const inventarioPorCategoria = (recursos) =>
  CATEGORIAS.map((categoria) => {
    const propios = recursos.filter((r) => r.categoria === categoria.valor)
    const contar = (estado) => propios.filter((r) => r.estado === estado).length
    return {
      categoria,
      total: propios.length,
      disponibles: contar('disponible'),
      enUso: contar('prestado'),
      mantenimiento: contar('mantenimiento'),
    }
  })

/* Solicitudes creadas por día en los últimos `dias` días (incluido hoy) */
export const solicitudesPorDia = (prestamos, dias, ahora) => {
  const hoy = inicioDelDia(ahora)
  return Array.from({ length: dias }, (_, i) => {
    const dia = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - (dias - 1 - i))
    const siguiente = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate() + 1)
    const total = prestamos.filter((p) => {
      const creada = new Date(p.createdAt)
      return creada >= dia && creada < siguiente
    }).length
    return { dia, total }
  })
}

const ACTIVIDAD_PRESTAMO = {
  pendiente: { tipo: 'nueva', texto: (c) => `Nueva solicitud ${c}` },
  aprobado: { tipo: 'aprobada', texto: (c) => `Se aprobó la solicitud ${c}` },
  entregado: { tipo: 'entrega', texto: (c) => `Se entregó el recurso de la solicitud ${c}` },
  devuelto: { tipo: 'devolucion', texto: () => 'Se completó la devolución de un recurso' },
  rechazado: { tipo: 'rechazada', texto: (c) => `Se rechazó la solicitud ${c}` },
  cancelado: { tipo: 'cancelada', texto: (c) => `El estudiante canceló la solicitud ${c}` },
}

const nombreUsuario = (u) => [u?.nombres?.split(' ')[0], u?.apellidos?.split(' ')[0]].filter(Boolean).join(' ')

/* Últimos cambios: estado actual de cada solicitud y recursos registrados */
export const ultimasActividades = (prestamos, recursos, limite = 5) =>
  [
    ...prestamos.map((p) => {
      const { tipo, texto } = ACTIVIDAD_PRESTAMO[p.estado] ?? ACTIVIDAD_PRESTAMO.pendiente
      return {
        id: `p-${p._id}`,
        tipo,
        titulo: texto(codigoSolicitud(p)),
        detalle: [p.recurso?.nombre ?? 'Recurso eliminado', nombreUsuario(p.usuario)].filter(Boolean).join(' – '),
        fecha: p.updatedAt ?? p.createdAt,
      }
    }),
    ...recursos.map((r) => ({
      id: `r-${r._id}`,
      tipo: 'recurso',
      titulo: 'Se registró un nuevo recurso',
      detalle: r.nombre,
      fecha: r.createdAt,
    })),
  ]
    .filter((a) => a.fecha)
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
    .slice(0, limite)

export const haceCuanto = (fecha, ahora) => {
  const minutos = Math.max(0, Math.round((ahora - new Date(fecha)) / 60000))
  if (minutos < 1) return 'Hace un momento'
  if (minutos < 60) return `Hace ${minutos} min`
  const horas = Math.round(minutos / 60)
  if (horas < 24) return `Hace ${horas} h`
  const dias = Math.round((ahora - new Date(fecha)) / DIA)
  return dias === 1 ? 'Hace 1 día' : `Hace ${dias} días`
}


================================================

ARCHIVO: src\utils\penalizaciones.js
================================================

const ETIQUETAS_TIPO = {
  atraso: 'Atraso',
  danio: 'Daño',
  perdida: 'Pérdida',
}

export const tieneEstadoPenalizacion = (penalizacion, estados) => {
  const componentes = penalizacion?.componentes?.length ? penalizacion.componentes : [penalizacion]
  return estados.includes(penalizacion?.estado)
    || componentes.some((componente) => estados.includes(componente?.estado))
}

export const etiquetaTipoPenalizacion = (penalizacion) => {
  if (!penalizacion?.componentes?.length) {
    return ETIQUETAS_TIPO[penalizacion?.tipo] ?? penalizacion?.tipo ?? '—'
  }
  return [...new Set(penalizacion.componentes.map((componente) => (
    ETIQUETAS_TIPO[componente.tipo] ?? componente.tipo
  )))].join(' + ')
}


================================================

ARCHIVO: src\utils\prestamos.js
================================================

// Deben coincidir con ESTADOS_PRESTAMO en backend/src/models/Prestamo.js
// movimiento: título que se muestra en "Últimos movimientos"; tono: color del icono de ese movimiento
export const ESTADOS_PRESTAMO = [
  { valor: 'pendiente', etiqueta: 'En revisión', movimiento: 'Solicitud en revisión', tono: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400' },
  { valor: 'aprobado', etiqueta: 'Aprobada', movimiento: 'Solicitud aprobada', tono: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400' },
  { valor: 'entregado', etiqueta: 'En préstamo', movimiento: 'Préstamo entregado', tono: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400' },
  { valor: 'devuelto', etiqueta: 'Devuelto', movimiento: 'Devolución registrada', tono: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400' },
  { valor: 'rechazado', etiqueta: 'Rechazada', movimiento: 'Solicitud rechazada', tono: 'bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400' },
  { valor: 'cancelado', etiqueta: 'Cancelada', movimiento: 'Solicitud cancelada', tono: 'bg-slate-100 text-slate-500 dark:bg-slate-500/15 dark:text-slate-400' },
]

export const buscarEstadoPrestamo = (valor) => ESTADOS_PRESTAMO.find((e) => e.valor === valor) ?? ESTADOS_PRESTAMO[0]

const normalizarTexto = (valor) =>
  String(valor ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('es')

export const filtrarPrestamosAdmin = (prestamos, { busqueda = '', estado = '', estadosIncluidos } = {}) => {
  const consulta = normalizarTexto(busqueda.trim())

  return prestamos.filter((prestamo) => {
    if (estadosIncluidos && !estadosIncluidos.includes(prestamo.estado)) return false
    if (estado && prestamo.estado !== estado) return false
    if (!consulta) return true

    const texto = [
      prestamo.usuario?.nombres,
      prestamo.usuario?.apellidos,
      prestamo.usuario?.correo,
      prestamo.recurso?.nombre,
      prestamo.recurso?.categoria,
      buscarEstadoPrestamo(prestamo.estado).etiqueta,
      prestamo.estado,
    ].map(normalizarTexto).join(' ')

    return texto.includes(consulta)
  })
}

export const ESTADOS_ACTIVOS = ['pendiente', 'aprobado', 'entregado']
// Mismas reglas que cancelarPrestamo en backend/src/controllers/prestamoController.js
export const ESTADOS_CANCELABLES = ['pendiente']
export const puedeCancelar = (prestamo) => ESTADOS_CANCELABLES.includes(prestamo?.estado)
export const mensajeSolicitudesActivas = (activas, maximo) => {
  const disponibles = Math.max(0, maximo - activas)
  return `Tienes ${activas} de ${maximo} solicitudes activas; puedes pedir ${disponibles} recurso${disponibles === 1 ? '' : 's'} más.`
}
export const mensajeMaximoSolicitudes = (maximo) =>
  `Alcanzaste el máximo de ${maximo} solicitudes activas; cancela una solicitud pendiente, espera una respuesta o devuelve un recurso antes de solicitar otro.`
// Mismo límite que solicitarPrestamo en backend/src/controllers/prestamoController.js
export const mensajePrestamoActivo = (prestamo) => {
  const recurso = prestamo?.recurso?.nombre ? ` (${prestamo.recurso.nombre})` : ''
  return prestamo?.estado === 'pendiente'
    ? `Ya tienes una solicitud en revisión${recurso}. Cancélala o espera la respuesta antes de solicitar otro recurso.`
    : `Ya tienes un préstamo en curso${recurso}. Devuélvelo antes de solicitar otro recurso.`
}
// Aprobada (por retirar) o en préstamo (por devolver)
export const enCurso = (prestamo) => ['aprobado', 'entregado'].includes(prestamo?.estado)

// Pestañas de "Mis solicitudes"
export const PESTANAS_SOLICITUDES = [
  { valor: 'todas', etiqueta: 'Todas', estados: null },
  { valor: 'revision', etiqueta: 'En revisión', estados: ['pendiente'] },
  { valor: 'aprobadas', etiqueta: 'Aprobadas', estados: ['aprobado'] },
  { valor: 'prestamo', etiqueta: 'En préstamo', estados: ['entregado'] },
  { valor: 'devueltas', etiqueta: 'Devueltas', estados: ['devuelto'] },
  { valor: 'rechazadas', etiqueta: 'Rechazadas', estados: ['rechazado', 'cancelado'] },
]

export const filtrarPorPestana = (prestamos, pestana) => {
  const { estados } = PESTANAS_SOLICITUDES.find((p) => p.valor === pestana) ?? PESTANAS_SOLICITUDES[0]
  return estados ? prestamos.filter((p) => estados.includes(p.estado)) : prestamos
}

// Ubicación y horario provisionales: el backend aún no expone estos datos.
export const INFO_ENTREGA = {
  ubicacion: 'ESFOT - Laboratorio 2',
  horario: 'Lun - Vie: 07:00 - 16:00',
}

export const INSTRUCCIONES_RETIRO = [
  'Acércate al punto de retiro dentro del horario de atención.',
  'Presenta tu carné estudiantil al responsable.',
  'Revisa el estado del recurso antes de llevártelo.',
]

export const INSTRUCCIONES_DEVOLUCION = [
  'Devuelve el recurso en el mismo punto, dentro del horario de atención.',
  'Entrégalo limpio y con todos sus accesorios.',
  'Hazlo antes de la fecha de devolución para que otros estudiantes puedan usarlo.',
]

const DIA = 24 * 60 * 60 * 1000

// Mismas reglas que validarSolicitudPrestamo en backend/src/middlewares/validationMiddleware.js
export const DIAS_MAX_PRESTAMO = 30
export const DIAS_MAX_ANTICIPACION = 30
export const MOTIVO_MAX = 300

const CORRECCIONES_ORTOGRAFICAS_TERMINOS = [
  [/\bprestamo\b/gi, 'préstamo'],
  [/\bprestamos\b/gi, 'préstamos'],
  [/\bdevolucion\b/gi, 'devolución'],
  [/\bpenalizacion\b/gi, 'penalización'],
  [/\bpenalizaciones\b/gi, 'penalizaciones'],
  [/\bdanado\b/gi, 'dañado'],
  [/\bdanio\b/gi, 'daño'],
  [/\bperdida\b/gi, 'pérdida'],
  [/\basociacion\b/gi, 'asociación'],
  [/\bpagaras\b/gi, 'pagarás'],
  [/\bpodras\b/gi, 'podrás'],
  [/\bmaximo\b/gi, 'máximo'],
  [/\bdias\b/gi, 'días'],
  [/\bdia\b/gi, 'día'],
]

export const normalizarOrtografiaTerminos = (texto = '') =>
  CORRECCIONES_ORTOGRAFICAS_TERMINOS.reduce(
    (resultado, [expresion, reemplazo]) => resultado.replace(expresion, reemplazo),
    String(texto),
  )

/* 'YYYY-MM-DD' (valor de <input type="date">) en hora local */
export const desdeInput = (valor) => {
  const [anio, mes, dia] = valor.split('-').map(Number)
  return new Date(anio, mes - 1, dia)
}

export const aValorInput = (fecha) =>
  `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`

export const sumarDias = (fecha, dias) => new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() + dias)

const fechaEcuador = (fecha) => {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Guayaquil',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(fecha)
  const parte = (tipo) => partes.find((p) => p.type === tipo)?.value
  return `${parte('year')}-${parte('month')}-${parte('day')}`
}

const fechaInputValida = (valor) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false
  const fecha = desdeInput(valor)
  return !Number.isNaN(fecha.getTime()) && aValorInput(fecha) === valor
}

const sumarDiasISO = (valor, dias) => aValorInput(sumarDias(desdeInput(valor), dias))

export const normalizarFechaRetiro = (fecha, hora = '', ahora = new Date()) => {
  const cierre = new Date(ahora)
  cierre.setHours(18, 0, 0, 0)
  return fecha === aValorInput(ahora) && !hora && ahora > cierre ? undefined : fecha || undefined
}

export const validarFechaDevolucion = (valor, hoyOMarca, horaRetiro = '', horaDevolucion = '', ahora = new Date()) => {
  if (!valor) return 'Elige la fecha de devolución.'
  if (!fechaInputValida(valor)) return 'La fecha de devolución no es válida.'

  const fechaRetiro = typeof hoyOMarca === 'string' ? hoyOMarca : fechaEcuador(hoyOMarca ?? ahora)
  const hoy = fechaEcuador(ahora)
  if (valor < hoy) return 'La fecha de devolución debe ser posterior a hoy.'
  if (valor < fechaRetiro) return 'La fecha de devolución no puede ser anterior a la fecha de retiro.'
  if (valor > sumarDiasISO(fechaRetiro, DIAS_MAX_PRESTAMO)) {
    return `El préstamo no puede superar los ${DIAS_MAX_PRESTAMO} días.`
  }

  if (valor === fechaRetiro && horaRetiro && horaDevolucion && horaDevolucion <= horaRetiro) {
    return 'La hora de devolución debe ser posterior a la hora de retiro.'
  }
  return ''
}

export const validarFechaEntrega = (valor, _hora = '', ahora = new Date()) => {
  if (!valor) return ''
  if (!fechaInputValida(valor)) return 'La fecha de retiro no es válida.'
  const hoy = fechaEcuador(ahora)
  if (valor < hoy) return 'La fecha de retiro no puede ser anterior a hoy.'
  if (valor > sumarDiasISO(hoy, DIAS_MAX_ANTICIPACION)) {
    return `El retiro no se puede programar con más de ${DIAS_MAX_ANTICIPACION} días de anticipación.`
  }
  return ''
}

export const obtenerProgramacionEntrega = (fecha = '', hora = '', ahora = new Date()) => {
  if (fecha || hora) return { fecha, hora }
  const apertura = new Date(ahora)
  apertura.setHours(7, 0, 0, 0)
  const cierre = new Date(ahora)
  cierre.setHours(18, 0, 0, 0)
  if (ahora < apertura) return { fecha: aValorInput(ahora), hora: '07:00' }
  if (ahora <= cierre) return { fecha: aValorInput(ahora), hora: '' }
  return { fecha: aValorInput(sumarDias(ahora, 1)), hora: '07:00' }
}

export const validarMotivo = (valor = '') =>
  valor.length > MOTIVO_MAX ? `El motivo no debe superar los ${MOTIVO_MAX} caracteres.` : ''

/* El día elegido con la hora actual: así el día 30 cae justo en el límite que acepta el backend */
export const fechaDevolucionISO = (valor, _ahora = new Date()) => {
  return valor
}

/* Préstamos en curso que deben devolverse en los próximos `dias` días (o ya vencidos) */
export const devolucionesProximas = (prestamos, ahora, dias = 3) =>
  prestamos.filter((p) => p.estado === 'entregado'
    && new Date(p.fechaDevolucionProgramada ?? p.fechaDevolucion) - ahora <= dias * DIA)

/* Días que faltan para la devolución (negativo si ya venció) */
export const diasRestantes = (fecha, ahora) => Math.ceil((new Date(fecha) - ahora) / DIA)

export const formatearFecha = (fecha) =>
  fecha ? new Date(fecha).toLocaleDateString('es-EC', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'

export const formatearFechaHora = (fecha) =>
  fecha
    ? `${formatearFecha(fecha)} · ${new Date(fecha).toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', hour12: false })}`
    : '—'

// Provisional: el recurso no tiene un código de inventario; se arma con la categoría y el final del id
export const codigoRecurso = (recurso) =>
  recurso?._id ? `${(recurso.categoria ?? 'rec').slice(0, 3).toUpperCase()}-${String(recurso._id).slice(-4).toUpperCase()}` : ''


================================================

ARCHIVO: src\utils\prestamos.test.js
================================================

import { describe, expect, test } from 'vitest'
import {
  ESTADOS_ACTIVOS,
  fechaDevolucionISO,
  mensajeMaximoSolicitudes,
  mensajeSolicitudesActivas,
  normalizarOrtografiaTerminos,
  normalizarFechaRetiro,
  obtenerProgramacionEntrega,
  puedeCancelar,
  validarFechaDevolucion,
  validarFechaEntrega,
} from './prestamos.js'

const AHORA = new Date('2026-11-25T10:00:00-05:00')

describe('presentación ortográfica de los términos', () => {
  test('normaliza las palabras sin tildes recibidas por el backend', () => {
    expect(normalizarOrtografiaTerminos(
      'Si el recurso se devuelve danado, pagaras el daño. Puedes tener como maximo 5 solicitudes.',
    )).toBe(
      'Si el recurso se devuelve dañado, pagarás el daño. Puedes tener como máximo 5 solicitudes.',
    )
  })
})

describe('validaciones de fecha y hora del préstamo', () => {
  test('el retiro no puede ser anterior a hoy ni superar 30 días de anticipación', () => {
    expect(validarFechaEntrega('2026-11-24', '10:00', AHORA)).toMatch(/anterior a hoy/)
    expect(validarFechaEntrega('2026-12-25', '10:00', AHORA)).toBe('')
    expect(validarFechaEntrega('2026-12-26', '10:00', AHORA)).toMatch(/30 días de anticipación/)
  })

  test('la devolución es posterior al retiro y admite una fecha igual solo con hora posterior', () => {
    expect(validarFechaDevolucion('2026-11-25', '2026-11-25', '10:00', '11:00', AHORA)).toBe('')
    expect(validarFechaDevolucion('2026-11-25', '2026-11-25', '11:00', '11:00', AHORA))
      .toMatch(/posterior a la hora de retiro/)
    expect(validarFechaDevolucion('2026-11-25', '2026-11-25', '11:00', '10:30', AHORA))
      .toMatch(/posterior a la hora de retiro/)
    expect(validarFechaDevolucion('2026-11-24', '2026-11-25', '', '', AHORA)).toMatch(/posterior a hoy/)
    expect(validarFechaDevolucion('2026-11-26', '2026-11-27', '', '', AHORA)).toMatch(/anterior a la fecha de retiro/)
  })

  test('la devolución no puede superar 30 días calendario desde el retiro', () => {
    expect(validarFechaDevolucion('2026-12-26', '2026-11-26', '10:00', '18:00', AHORA)).toBe('')
    expect(validarFechaDevolucion('2026-12-27', '2026-11-26', '10:00', '18:00', AHORA))
      .toMatch(/no puede superar los 30 días/)
  })

  test('usa la próxima apertura como entrega predeterminada fuera del horario', () => {
    const tarde = new Date('2026-11-25T19:00:00-05:00')

    expect(obtenerProgramacionEntrega('', '', tarde)).toEqual({ fecha: '2026-11-26', hora: '07:00' })
    expect(validarFechaEntrega('2026-11-25', '', tarde)).toBe('')
    expect(normalizarFechaRetiro('2026-11-25', '', tarde)).toBeUndefined()
    expect(normalizarFechaRetiro('2026-11-25', '17:00', tarde)).toBe('2026-11-25')
  })

  test('envía la devolución como fecha sin hora para usar el cierre predeterminado del backend', () => {
    expect(fechaDevolucionISO('2026-11-25')).toBe('2026-11-25')
  })
})

describe('reglas de solicitudes activas', () => {
  test('cuenta como activas las solicitudes pendientes, aprobadas y entregadas', () => {
    expect(ESTADOS_ACTIVOS).toEqual(['pendiente', 'aprobado', 'entregado'])
  })

  test('solo permite cancelar solicitudes pendientes', () => {
    expect(puedeCancelar({ estado: 'pendiente' })).toBe(true)
    expect(puedeCancelar({ estado: 'aprobado' })).toBe(false)
    expect(puedeCancelar({ estado: 'entregado' })).toBe(false)
  })

  test('construye avisos usando el límite configurado', () => {
    expect(mensajeSolicitudesActivas(3, 5)).toBe('Tienes 3 de 5 solicitudes activas; puedes pedir 2 recursos más.')
    expect(mensajeSolicitudesActivas(4, 5)).toBe('Tienes 4 de 5 solicitudes activas; puedes pedir 1 recurso más.')
    expect(mensajeMaximoSolicitudes(5)).toMatch(/máximo de 5 solicitudes activas; cancela una solicitud pendiente, espera una respuesta o devuelve un recurso/)
  })
})


================================================

ARCHIVO: src\utils\recomendaciones.js
================================================

// Mismas reglas que validarRecomendacion en backend/src/middlewares/validationMiddleware.js
export const CONTEXTO_MIN = 5
export const CONTEXTO_MAX = 500
// El backend acepta 1–10; se piden todos para poder filtrar por categoría en el cliente
export const LIMITE_RECOMENDACIONES = 10

export const validarContexto = (valor = '') => {
  const texto = valor.trim()
  if (!texto) return 'Describe tu proyecto o lo que necesitas.'
  if (texto.length < CONTEXTO_MIN) return `Escribe al menos ${CONTEXTO_MIN} caracteres.`
  if (texto.length > CONTEXTO_MAX) return `La consulta no debe superar los ${CONTEXTO_MAX} caracteres.`
  return ''
}

export const EJEMPLOS_CONSULTA = [
  'Estoy desarrollando una web en React y necesito herramientas de desarrollo.',
  'Quiero trabajar con bases de datos para mi aplicación.',
  'Necesito un equipo de medición para un proyecto de electrónica.',
]

export const CONSEJOS_CONSULTA = [
  'Sé específico con tu proyecto.',
  'Menciona las herramientas que ya usas.',
  'Indica el tipo de recurso que necesitas (técnico, académico o recreativo).',
]

export const horaActual = () => new Date().toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', hour12: false })


================================================

ARCHIVO: src\utils\recursos.jsx
================================================

// Deben coincidir con CATEGORIAS y ESTADOS en backend/src/models/Recurso.js
export const CATEGORIAS = [
  {
    valor: 'tecnico',
    etiqueta: 'Técnico',
    plural: 'Técnicos',
    descripcion: 'Herramientas, equipos electrónicos y kits de laboratorio para tus prácticas y proyectos.',
    tono: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
    acento: 'from-blue-500/25',
    // color de la categoría en gráficos (paleta validada para claro y oscuro)
    grafico: 'text-brand-500',
    icono: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />,
  },
  {
    valor: 'academico',
    etiqueta: 'Académico',
    plural: 'Académicos',
    descripcion: 'Material bibliográfico y recursos de apoyo para tus asignaturas e investigaciones.',
    tono: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
    acento: 'from-emerald-500/25',
    grafico: 'text-emerald-500 dark:text-emerald-600',
    icono: (
      <>
        <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
        <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
      </>
    ),
  },
  {
    valor: 'recreativo',
    etiqueta: 'Recreativo',
    plural: 'Recreativos',
    descripcion: 'Implementos deportivos y de ocio para actividades extracurriculares.',
    tono: 'bg-orange-100 text-orange-500 dark:bg-orange-500/15 dark:text-orange-400',
    acento: 'from-orange-500/25',
    grafico: 'text-orange-500 dark:text-orange-600',
    icono: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a14 14 0 0 1 0 18M3 12h18M5.6 5.6c3.5 2.8 9.3 2.8 12.8 0M5.6 18.4c3.5-2.8 9.3-2.8 12.8 0" />
      </>
    ),
  },
]

export const ESTADOS = [
  { valor: 'disponible', etiqueta: 'Disponible', tono: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300', punto: 'bg-emerald-500' },
  { valor: 'prestado', etiqueta: 'Prestado', tono: 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300', punto: 'bg-amber-500' },
  { valor: 'mantenimiento', etiqueta: 'Mantenimiento', tono: 'bg-slate-100 text-slate-700 ring-slate-500/20 dark:bg-slate-500/15 dark:text-slate-300', punto: 'bg-slate-400' },
]

export const buscarCategoria = (valor) => CATEGORIAS.find((c) => c.valor === valor) ?? CATEGORIAS[0]
export const buscarEstado = (valor) => ESTADOS.find((e) => e.valor === valor) ?? ESTADOS[0]

export const TIPOS_IMAGEN = ['image/jpeg', 'image/png', 'image/webp']
export const TAMANO_MAXIMO_IMAGEN = 2 * 1024 * 1024

/* Validadores del formulario de recursos (mismas reglas que validarRecurso en el backend) */
export const validarNombreRecurso = (valor = '') => {
  const texto = valor.trim().replace(/\s+/g, ' ')
  if (!texto) return 'El nombre es obligatorio.'
  if (texto.length < 3 || texto.length > 30) return 'El nombre debe tener entre 3 y 30 caracteres.'
  return ''
}

export const validarDescripcionRecurso = (valor = '') => {
  const longitud = valor.trim().length
  if (longitud > 0 && (longitud < 10 || longitud > 500)) {
    return 'La descripción debe tener entre 10 y 500 caracteres, o dejarse vacía.'
  }
  return ''
}

export const validarPrecioRecurso = (valor = '') => {
  const texto = String(valor).trim()
  if (!texto) return ''
  if (!/^\d+(\.\d+)?$/.test(texto)) return 'Ingresa un precio numérico válido.'

  const numero = Number(texto)
  if (!Number.isFinite(numero) || numero <= 0) return 'El precio debe ser mayor que 0.'
  if (numero > 100000) return 'El precio debe ser mayor que 0 y no superar 100000.'
  if (Math.abs(numero * 100 - Math.round(numero * 100)) > 1e-9) return 'El precio debe tener máximo 2 decimales.'
  return ''
}

export const normalizarEtiquetasRecurso = (valor = '') => {
  const lista = Array.isArray(valor) ? valor : String(valor).split(',')
  return lista.map((etiqueta) => etiqueta.trim().replace(/\s+/g, ' ')).filter(Boolean)
}

export const validarEtiquetasRecurso = (valor = '') => {
  const etiquetas = normalizarEtiquetasRecurso(valor)
  if (etiquetas.length > 15) return 'El recurso puede tener máximo 15 etiquetas.'
  if (etiquetas.some((etiqueta) => etiqueta.length < 2 || etiqueta.length > 30)) {
    return 'Cada etiqueta debe tener entre 2 y 30 caracteres.'
  }

  const normalizadas = etiquetas.map((etiqueta) =>
    etiqueta.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es'),
  )
  if (new Set(normalizadas).size !== normalizadas.length) return 'Las etiquetas no pueden repetirse.'
  return ''
}

export const validarImagen = (archivo) => {
  if (!archivo) return ''
  if (!TIPOS_IMAGEN.includes(archivo.type)) return 'La imagen debe ser JPG, PNG o WEBP.'
  if (archivo.size > TAMANO_MAXIMO_IMAGEN) return 'La imagen no debe superar los 2 MB.'
  return ''
}


================================================

ARCHIVO: src\utils\recursos.test.jsx
================================================

import { describe, expect, test } from 'vitest'
import {
  validarDescripcionRecurso,
  validarEtiquetasRecurso,
  validarNombreRecurso,
  validarPrecioRecurso,
} from './recursos.jsx'

describe('validaciones de recursos', () => {
  test('valida el nombre entre 3 y 30 caracteres luego de normalizar espacios', () => {
    expect(validarNombreRecurso('  A   B  ')).toBe('')
    expect(validarNombreRecurso('AB')).toMatch(/entre 3 y 30/)
    expect(validarNombreRecurso('a'.repeat(30))).toBe('')
    expect(validarNombreRecurso('a'.repeat(31))).toMatch(/entre 3 y 30/)
  })

  test('acepta la descripción vacía o de 10 a 500 caracteres', () => {
    expect(validarDescripcionRecurso('   ')).toBe('')
    expect(validarDescripcionRecurso('corta')).toMatch(/entre 10 y 500/)
    expect(validarDescripcionRecurso('a'.repeat(10))).toBe('')
    expect(validarDescripcionRecurso('a'.repeat(500))).toBe('')
    expect(validarDescripcionRecurso('a'.repeat(501))).toMatch(/entre 10 y 500/)
  })

  test('el precio es opcional, positivo, hasta 100000 y con máximo 2 decimales', () => {
    expect(validarPrecioRecurso('')).toBe('')
    expect(validarPrecioRecurso('0')).toMatch(/mayor que 0/)
    expect(validarPrecioRecurso('1.25')).toBe('')
    expect(validarPrecioRecurso('100000.00')).toBe('')
    expect(validarPrecioRecurso('100000.01')).toMatch(/no superar 100000/)
    expect(validarPrecioRecurso('1.001')).toMatch(/máximo 2 decimales/)
  })

  test('limita etiquetas a 15, valida longitud y evita repetidos sin distinguir tildes', () => {
    const quinceEtiquetas = Array.from({ length: 15 }, (_, indice) => `tag${indice}`)
    expect(validarEtiquetasRecurso(quinceEtiquetas.join(', '))).toBe('')
    expect(validarEtiquetasRecurso([...quinceEtiquetas, 'extra'].join(', '))).toMatch(/máximo 15/)
    expect(validarEtiquetasRecurso('a, laboratorio')).toMatch(/entre 2 y 30/)
    expect(validarEtiquetasRecurso(`${'a'.repeat(31)}, laboratorio`)).toMatch(/entre 2 y 30/)
    expect(validarEtiquetasRecurso('cámara, CAMARA')).toMatch(/no pueden repetirse/)
  })
})


================================================

ARCHIVO: src\utils\reporte.js
================================================

import { buscarCategoria, buscarEstado } from './recursos.jsx'
import { buscarEstadoPrestamo } from './prestamos.js'

// Escapa un valor para CSV (comillas dobles y separador ;, que Excel en español abre directamente)
const celda = (valor) => {
  const texto = valor === null || valor === undefined ? '' : String(valor)
  return /[";\n]/.test(texto) ? `"${texto.replaceAll('"', '""')}"` : texto
}

const fila = (valores) => valores.map(celda).join(';')
const fecha = (iso) => (iso ? new Date(iso).toLocaleString('es-EC', { dateStyle: 'short', timeStyle: 'short' }) : '')

/* Reporte con dos bloques: solicitudes de préstamo e inventario de recursos */
export const generarReporteCSV = (prestamos, recursos) => {
  const lineas = [
    'SOLICITUDES DE PRÉSTAMO',
    fila(['ID', 'Usuario', 'Correo', 'Recurso', 'Categoría', 'Estado', 'Fecha de solicitud', 'Fecha de devolución', 'Motivo']),
    ...prestamos.map((p) =>
      fila([
        codigoSolicitud(p),
        [p.usuario?.nombres, p.usuario?.apellidos].filter(Boolean).join(' '),
        p.usuario?.correo,
        p.recurso?.nombre ?? 'Recurso eliminado',
        p.recurso ? buscarCategoria(p.recurso.categoria).etiqueta : '',
        buscarEstadoPrestamo(p.estado).etiqueta,
        fecha(p.createdAt),
        fecha(p.fechaDevolucionProgramada ?? p.fechaDevolucion),
        p.motivoPrestamo ?? p.motivo,
      ]),
    ),
    '',
    'INVENTARIO DE RECURSOS',
    fila(['Recurso', 'Categoría', 'Estado', 'Registrado']),
    ...recursos.map((r) => fila([r.nombre, buscarCategoria(r.categoria).etiqueta, buscarEstado(r.estado).etiqueta, fecha(r.createdAt)])),
  ]
  // BOM para que Excel reconozca UTF-8 (tildes y ñ)
  return `﻿${lineas.join('\r\n')}`
}

export const descargarArchivo = (contenido, nombre, tipo = 'text/csv;charset=utf-8') => {
  const url = URL.createObjectURL(new Blob([contenido], { type: tipo }))
  const enlace = Object.assign(document.createElement('a'), { href: url, download: nombre })
  document.body.append(enlace)
  enlace.click()
  enlace.remove()
  URL.revokeObjectURL(url)
}

// El backend no expone un código legible: se usan los últimos caracteres del id
export const codigoSolicitud = (prestamo) => `#SR-${String(prestamo._id).slice(-4).toUpperCase()}`


================================================

ARCHIVO: src\utils\reportePDF.js
================================================

import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { buscarCategoria, buscarEstado } from './recursos.jsx'
import { buscarEstadoPrestamo } from './prestamos.js'

const TITULOS = {
  prestamos: 'Reporte de préstamos',
  recursos: 'Reporte de recursos',
  penalizaciones: 'Reporte de penalizaciones',
}

const ESTADOS_PENALIZACION = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  pagada: 'Pagada',
  anulada: 'Anulada',
  parcial: 'Parcial',
}

const fecha = (valor) => {
  if (!valor) return ''
  const parsed = new Date(valor)
  return Number.isNaN(parsed.getTime())
    ? ''
    : new Intl.DateTimeFormat('es-EC', {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: 'America/Guayaquil',
    }).format(parsed)
}

const moneda = (valor) => new Intl.NumberFormat('es-EC', {
  style: 'currency',
  currency: 'USD',
}).format(Number(valor) || 0)

const numero = (valor) => valor === null || valor === undefined ? '' : String(valor)
const categoria = (valor) => valor ? buscarCategoria(valor).etiqueta : ''
const estadoRecurso = (valor) => valor ? buscarEstado(valor).etiqueta : ''
const estadoPrestamo = (valor) => valor === 'pendiente' ? 'Pendiente' : buscarEstadoPrestamo(valor).etiqueta

const ETIQUETAS_INCIDENTE = {
  danado: 'Dañado',
  incompleto: 'Incompleto',
  perdido: 'Perdido',
}

export const obtenerMotivosIncidente = (recurso, prestamos = []) => {
  const motivos = [...new Set(
    prestamos
      .filter((prestamo) => prestamo.recurso === recurso && prestamo.condicion && prestamo.condicion !== 'bueno')
      .map((prestamo) => ETIQUETAS_INCIDENTE[prestamo.condicion] ?? prestamo.condicion),
  )]
  return motivos.length ? motivos.join(', ') : 'Sin incidentes'
}

const ESQUEMAS = {
  prestamos: {
    columnas: [
      ['N.º', (_fila, indice) => String(indice + 1)],
      ['Estudiante', (fila) => fila.estudiante],
      ['Recurso', (fila) => fila.recurso],
      ['Estado', (fila) => estadoPrestamo(fila.estado)],
      ['Cantidad', (fila) => numero(fila.cantidad)],
      ['Solicitada', (fila) => fecha(fila.solicitadoEl)],
      ['Retiro', (fila) => fecha(fila.fechaRetiroProgramada)],
      ['Entregado', (fila) => fecha(fila.fechaEntregaReal)],
      ['Devolución prevista', (fila) => fecha(fila.fechaDevolucionProgramada)],
    ],
    filas: (datos) => datos.prestamos ?? [],
  },
  recursos: {
    columnas: [
      ['Recurso', (fila) => fila.recurso],
      ['Categoría', (fila) => categoria(fila.categoria)],
      ['Estado actual', (fila) => estadoRecurso(fila.estado)],
      ['Precio', (fila) => moneda(fila.precio)],
      ['Solicitudes', (fila) => numero(fila.solicitudes)],
      ['Cantidad de préstamos', (fila) => numero(fila.vecesPrestado)],
      ['Última entrega', (fila) => fecha(fila.ultimaEntrega)],
      ['Incidentes', (fila) => numero(fila.incidentes)],
      ['Motivo del incidente', (fila, _indice, datos) => obtenerMotivosIncidente(fila.recurso, datos.prestamos)],
    ],
    filas: (datos) => datos.recursos ?? [],
  },
  penalizaciones: {
    columnas: [
      ['N.º', (_fila, indice) => String(indice + 1)],
      ['Estudiante', (fila) => fila.estudiante],
      ['Cédula', (fila) => fila.cedula],
      ['Correo', (fila) => fila.correo],
      ['Recurso', (fila) => fila.recurso],
      ['Tipo', (fila) => fila.tipo],
      ['Monto', (fila) => moneda(fila.monto)],
      ['Días de atraso', (fila) => numero(fila.diasAtraso)],
      ['Estado', (fila) => ESTADOS_PENALIZACION[fila.estado] ?? fila.estado],
      ['Registro', (fila) => fecha(fila.fechaRegistro ?? fila.registradaEl)],
      ['Fecha pago', (fila) => fecha(fila.fechaPago)],
    ],
    filas: (datos) => datos.penalizaciones ?? [],
  },
}

export const columnasReportePrestamos = ESQUEMAS.prestamos.columnas.map(([etiqueta]) => etiqueta)
export const columnasReporteRecursos = ESQUEMAS.recursos.columnas.map(([etiqueta]) => etiqueta)
export const columnasReportePenalizaciones = ESQUEMAS.penalizaciones.columnas.map(([etiqueta]) => etiqueta)

export const calcularMontoTotalRecaudado = (penalizaciones = []) => Math.round(
  penalizaciones.reduce((total, penalizacion) => {
    if (Array.isArray(penalizacion.desglose)) {
      return total + penalizacion.desglose
        .filter((componente) => componente.estado === 'pagada')
        .reduce((monto, componente) => monto + (Number(componente.monto) || 0), 0)
    }
    return total + (penalizacion.estado === 'pagada' ? Number(penalizacion.monto) || 0 : 0)
  }, 0) * 100,
) / 100

export const generarReportePDF = (tipo, datos, rango) => {
  const esquema = ESQUEMAS[tipo]
  if (!esquema) throw new Error('El tipo de reporte no es válido.')

  const doc = new jsPDF({ orientation: 'landscape', format: 'a4', unit: 'mm' })
  const titulo = TITULOS[tipo]
  const filas = esquema.filas(datos)
  const cuerpo = filas.length
    ? filas.map((fila, indice) => esquema.columnas.map(([, obtenerValor]) => String(obtenerValor(fila, indice, datos) ?? '')))
    : [esquema.columnas.map((_, indice) => indice === 0 ? 'Sin registros en el período.' : '')]
  const rangoTexto = `Período: ${rango.desde} al ${rango.hasta}`
  const fechaGeneracion = new Intl.DateTimeFormat('es-EC', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Guayaquil',
  }).format(new Date())

  const resumen = (() => {
    if (tipo === 'prestamos') {
      return [
        ['Registros', String(filas.length)],
        ['Unidades', String(filas.reduce((total, fila) => total + (Number(fila.cantidad) || 0), 0))],
      ]
    }
    if (tipo === 'recursos') {
      return [
        ['Recursos', String(filas.length)],
        ['Solicitudes', String(filas.reduce((total, fila) => total + (Number(fila.solicitudes) || 0), 0))],
        ['Cantidad de préstamos', String(filas.reduce((total, fila) => total + (Number(fila.vecesPrestado) || 0), 0))],
      ]
    }
    return [
      ['Registros', String(filas.length)],
      ['Monto total recaudado', moneda(calcularMontoTotalRecaudado(filas))],
    ]
  })()

  doc.setProperties({ title: titulo, subject: rangoTexto, creator: 'PoliRent' })
  doc.setFillColor(19, 53, 92)
  doc.rect(0, 0, 297, 34, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(20)
  doc.text('POLIRENT', 14, 16)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.text('Escuela Politécnica Nacional', 14, 23)
  doc.text('Sistema de préstamo de recursos', 14, 28)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.text(titulo.toUpperCase(), 283, 16, { align: 'right' })
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.text(`Generado: ${fechaGeneracion}`, 283, 23, { align: 'right' })
  doc.text(rangoTexto, 283, 28, { align: 'right' })

  doc.setTextColor(19, 53, 92)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.text('INFORMACIÓN DEL REPORTE', 14, 43)
  doc.setDrawColor(210, 220, 232)
  doc.line(14, 46, 283, 46)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(71, 85, 105)
  doc.text(`Tipo de reporte: ${TITULOS[tipo]}`, 14, 52)
  doc.text(`Período: ${rango.desde} al ${rango.hasta}`, 14, 57)
  doc.text(`Registros encontrados: ${filas.length}`, 14, 62)

  const inicioResumen = 68
  doc.setFillColor(236, 246, 255)
  doc.roundedRect(205, inicioResumen - 5, 78, 27, 2, 2, 'F')
  doc.setTextColor(19, 53, 92)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.text('RESUMEN', 211, inicioResumen + 1)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  resumen.forEach(([etiqueta, valor], indice) => {
    const y = inicioResumen + 7 + indice * 5
    doc.setTextColor(71, 85, 105)
    doc.text(etiqueta, 211, y)
    doc.setTextColor(15, 23, 42)
    doc.setFont('helvetica', 'bold')
    doc.text(valor, 277, y, { align: 'right' })
    doc.setFont('helvetica', 'normal')
  })

  autoTable(doc, {
    head: [esquema.columnas.map(([etiqueta]) => etiqueta)],
    body: cuerpo,
    startY: 98,
    margin: { top: 18, right: 14, bottom: 28, left: 14 },
    theme: 'grid',
    tableWidth: doc.internal.pageSize.getWidth() - 28,
    styles: { fontSize: 7.5, cellPadding: 2, overflow: 'linebreak', valign: 'middle' },
    headStyles: { fillColor: [236, 246, 255], textColor: [19, 53, 92], fontStyle: 'bold', lineColor: [210, 220, 232] },
    bodyStyles: { textColor: [51, 65, 85], lineColor: [226, 232, 240] },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    didDrawPage: ({ pageNumber }) => {
      const ancho = doc.internal.pageSize.getWidth()
      const alto = doc.internal.pageSize.getHeight()
      doc.setDrawColor(210, 220, 232)
      doc.line(14, alto - 24, ancho - 14, alto - 24)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(7)
      doc.setTextColor(19, 53, 92)
      doc.text('Términos y condiciones', 14, alto - 18)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(7)
      doc.setTextColor(100, 116, 139)
      doc.text('Documento generado por PoliRent para fines administrativos.', 14, alto - 13)
      doc.text('Gracias por utilizar PoliRent.', ancho - 14, alto - 18, { align: 'right' })
      doc.text(`Página ${pageNumber}`, ancho - 14, alto - 13, { align: 'right' })
    },
  })

  return doc.output('blob')
}


================================================

ARCHIVO: src\utils\reportePDF.test.js
================================================

import { describe, expect, test } from 'vitest'
import {
  columnasReportePrestamos,
  columnasReporteRecursos,
  columnasReportePenalizaciones,
  calcularMontoTotalRecaudado,
  generarReportePDF,
  obtenerMotivosIncidente,
} from './reportePDF.js'

const rango = { desde: '2026-10-01', hasta: '2026-10-31' }
const reportes = [
  {
    tipo: 'prestamos',
    datos: { prestamos: [{ estado: 'pendiente', recurso: 'Multímetro', motivoPrestamo: 'Práctica de laboratorio' }] },
  },
  {
    tipo: 'recursos',
    datos: { recursos: [{ recurso: 'Multímetro', categoria: 'tecnico', estado: 'disponible', vecesPrestado: 2 }] },
  },
  {
    tipo: 'penalizaciones',
    datos: { penalizaciones: [{ estudiante: 'Ana Pérez', tipo: 'atraso', monto: 5, estado: 'pendiente' }] },
  },
]

describe('generarReportePDF', () => {
  test('genera los reportes en orientación horizontal', async () => {
    const archivo = generarReportePDF('prestamos', { prestamos: [] }, rango)
    expect(archivo.type).toBe('application/pdf')
  })
  test('usa los encabezados nuevos del reporte de préstamos', () => {
    expect(columnasReportePrestamos).toEqual(expect.arrayContaining([
      'Solicitada',
      'Retiro',
      'Entregado',
    ]))
    expect(columnasReportePrestamos).not.toEqual(expect.arrayContaining([
      'Solicitado el',
      'Retiro programado',
      'Entrega real',
    ]))
  })

  test('omite la penalización del resumen del reporte de préstamos', async () => {
    expect(columnasReportePrestamos).not.toContain('Penalización total')
    const archivo = generarReportePDF('prestamos', {
      prestamos: [{ cantidad: 2, penalizacionTotal: 5 }],
    }, rango)
    expect(await archivo.text()).not.toContain('Penalización')
  })

  test('muestra la cantidad de préstamos y los motivos de incidentes en recursos', () => {
    expect(columnasReporteRecursos).toContain('Cantidad de préstamos')
    expect(columnasReporteRecursos).toContain('Motivo del incidente')
    expect(columnasReporteRecursos).not.toContain('Veces prestado')
    expect(columnasReporteRecursos).not.toContain('Penalizado')
    expect(obtenerMotivosIncidente('Proyector', [
      { recurso: 'Proyector', condicion: 'danado' },
      { recurso: 'Proyector', condicion: 'perdido' },
      { recurso: 'Libro', condicion: 'incompleto' },
    ])).toBe('Dañado, Perdido')
    expect(obtenerMotivosIncidente('Libro', [])).toBe('Sin incidentes')
  })

  test('renombra las fechas del reporte de penalizaciones', () => {
    expect(columnasReportePenalizaciones).toContain('Registro')
    expect(columnasReportePenalizaciones).toContain('Fecha pago')
    expect(columnasReportePenalizaciones).not.toContain('Pago')
    expect(columnasReportePenalizaciones).not.toContain('Registrada el')
    expect(columnasReportePenalizaciones).not.toContain('Pagada el')
  })

  test('resume solo los montos recaudados y omite la cantidad de penalizaciones no anuladas', async () => {
    const archivo = generarReportePDF('penalizaciones', {
      penalizaciones: [
        { monto: 12, estado: 'pagada' },
        { monto: 8, estado: 'pendiente' },
        {
          monto: 10,
          estado: 'parcial',
          desglose: [
            { monto: 4, estado: 'pagada' },
            { monto: 6, estado: 'en_revision' },
          ],
        },
      ],
    }, rango)
    const textoPDF = await archivo.text()

    expect(calcularMontoTotalRecaudado([
      { monto: 12, estado: 'pagada' },
      { monto: 8, estado: 'pendiente' },
      {
        monto: 10,
        estado: 'parcial',
        desglose: [
          { monto: 4, estado: 'pagada' },
          { monto: 6, estado: 'en_revision' },
        ],
      },
    ])).toBe(16)
    expect(textoPDF).toContain('Monto total recaudado')
    expect(textoPDF).not.toContain('No anuladas')
  })

  test('ninguno de los tres reportes incluye la columna Facultad', () => {
    expect(columnasReportePrestamos).not.toContain('Facultad')
    expect(columnasReporteRecursos).not.toContain('Facultad')
    expect(columnasReportePenalizaciones).not.toContain('Facultad')
  })

  test.each(reportes)('genera un PDF válido para $tipo', async ({ tipo, datos }) => {
    const archivo = generarReportePDF(tipo, datos, rango)

    expect(archivo).toBeInstanceOf(Blob)
    expect(archivo.type).toBe('application/pdf')
    const firma = new TextDecoder().decode((await archivo.arrayBuffer()).slice(0, 4))
    expect(firma).toBe('%PDF')
  })

  test('genera una tabla informativa cuando no hay registros', async () => {
    const archivo = generarReportePDF('prestamos', { prestamos: [] }, rango)

    expect(archivo.type).toBe('application/pdf')
    const bytes = new Uint8Array(await archivo.arrayBuffer())
    expect(bytes.length).toBeGreaterThan(0)
  })

  test('rechaza tipos de reporte desconocidos', () => {
    expect(() => generarReportePDF('otro', {}, rango)).toThrow('El tipo de reporte no es válido.')
  })
})


================================================

ARCHIVO: src\utils\usuario.js
================================================

/* Iniciales del primer nombre y del primer apellido (p. ej. "Jairo Maigua" -> "JM") */
export const iniciales = (usuario) => {
  const primera = (texto) => texto?.trim().charAt(0) ?? ''
  return `${primera(usuario?.nombres)}${primera(usuario?.apellidos)}`.toUpperCase() || '?'
}


================================================

ARCHIVO: src\utils\validaciones.js
================================================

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


================================================

ARCHIVO: src\utils\validaciones.test.js
================================================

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


================================================

ARCHIVO: vite.config.js
================================================

import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  root: import.meta.dirname,
  plugins: [react(), tailwindcss()],
  // Respaldo en desarrollo: sin VITE_API_URL las peticiones a /api se reenvían al backend local
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    cache: false,
  },
})
