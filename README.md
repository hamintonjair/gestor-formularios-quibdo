# Gestor de Formularios Pro — Formularios, Registros y Agenda Google Workspace

Plataforma web moderna (React 19 + TypeScript + Tailwind CSS) integrada directamente con **Google Workspace (Google Forms, Google Drive, Google Calendar y Google Contacts)** mediante **Firebase Authentication (Google OAuth)**.

No requiere servidor backend ni base de datos mensual: todos los formularios, respuestas, hojas de cálculo y reuniones viven directamente en la cuenta de **Google Drive / Google Workspace** de tu organización.

---

## Características Principales

- **Autenticación con Google Workspace (Firebase Auth + OAuth 2.0):** Inicio de sesión seguro con cuentas de Google para interactuar en tiempo real con las APIs oficiales de Google.
- **Gestor de Formularios en Vivo:** Listado de formularios desde Google Drive, selector rápido, búsqueda por ID o enlace y enlace automático con Google Sheets.
- **Constructor de Formularios Dinámicos:** Creación y personalización de nuevos formularios en Google Forms (Texto, Párrafo, Fecha, Selección Única, Casillas, Menú Desplegable) y adición de preguntas o banner institucional a formularios existentes.
- **Registros, Estadísticas y Exportación a Excel (.xls):** Tarjetas KPI de participación, tabla interactiva con búsqueda/filtros, vista de detalle, copia masiva de correos y exportación estructurada a Excel.
- **Agenda y Reuniones (Google Calendar & Contacts):** Programación de reuniones con participantes registrados, autocompletado desde Contactos/Directorio de Google y envío de invitaciones.
- **Recordatorios y Personalización de Marca:** Gestión de recordatorios por correo, logo institucional, paletas de color y tipografías configurables.
- **Modo Demo Interactivo (opcional por variable de entorno):** Permite explorar formularios, registros y personalización con datos de ejemplo sin conectar Google Workspace (desactivado por defecto en producción).

---

## Arquitectura y Conexión de Servicios de Google / Firebase

### ¿Para qué se usa Firebase en este proyecto?
Firebase **no almacena los formularios ni las respuestas**. Se utiliza únicamente como **puente seguro de autenticación con Google (`GoogleAuthProvider`)** para obtener el `accessToken` OAuth del usuario y consultar directamente las APIs REST de Google desde el navegador.

### Paso 1 — Configurar proyecto en Firebase
1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/).
2. Ve a **Authentication → Sign-in method** y habilita el proveedor **Google**.
3. En **Authentication → Settings → Authorized domains**, agrega el dominio donde desplegarás la aplicación (por ejemplo `tu-app.onrender.com` o tu dominio personalizado).
4. En **Project Settings → Your apps → Web app**, copia tu configuración y reemplaza los valores en `firebase-applet-config.json`:
   ```json
   {
     "apiKey": "TU_API_KEY",
     "authDomain": "tu-proyecto.firebaseapp.com",
     "projectId": "tu-proyecto",
     "storageBucket": "tu-proyecto.firebasestorage.app",
     "messagingSenderId": "000000000000",
     "appId": "1:000000000000:web:xxxxxxxx"
   }
   ```

### Paso 2 — Habilitar APIs en Google Cloud Console
En el **mismo proyecto** de [Google Cloud Console](https://console.cloud.google.com/) vinculado a tu proyecto de Firebase:
1. Ve a **APIs y servicios → Biblioteca** y habilita estas 4 APIs:
   - **Google Forms API** (`forms.googleapis.com`)
   - **Google Drive API** (`drive.googleapis.com`)
   - **Google Calendar API** (`calendar-json.googleapis.com`)
   - **Google People API** (`people.googleapis.com`, para autocompletado de contactos y directorio)
2. Ve a **APIs y servicios → Pantalla de consentimiento de OAuth**:
   - Configura el nombre de la aplicación, correo de soporte y tipo de usuario (*Interno* si es solo para tu dominio Google Workspace, o *Externo* para cualquier cuenta Gmail/Workspace).
   - Registra los siguientes permisos (*scopes*), que son exactamente los que solicita `src/services/auth.ts`:
     - `https://www.googleapis.com/auth/forms.body`
     - `https://www.googleapis.com/auth/forms.responses.readonly`
     - `https://www.googleapis.com/auth/drive`
     - `https://www.googleapis.com/auth/calendar`
     - `https://www.googleapis.com/auth/contacts.readonly`
     - `https://www.googleapis.com/auth/contacts.other.readonly`
     - `https://www.googleapis.com/auth/directory.readonly`
   - Si la app está en estado *Testing* (Pruebas), agrega los correos autorizados en **Usuarios de prueba (Test users)**; cuando quieras abrirla a todos los usuarios, pasa el estado a *Producción* (Google puede solicitar verificación para scopes sensibles).

---

## Variables de Entorno

Copia `.env.example` a `.env.local` para desarrollo local (o configúralas en tu proveedor de hosting):

| Variable | Valor por defecto | Descripción |
| :--- | :--- | :--- |
| `VITE_ENABLE_DEMO_MODE` | `false` | Si es `true`, muestra el botón **«Probar Demo Interactiva»** en la Landing y el Login. **Mantener en `false` (u omitir) en despliegues de producción para clientes.** |
| `GEMINI_API_KEY` | *(opcional)* | Clave de Google Gemini API si habilitas funciones asistidas por IA. |
| `APP_URL` | *(opcional)* | URL pública donde está desplegada la aplicación. |

---

## Instalación Local

```bash
npm install
npm run dev
```

La aplicación se abrirá en `http://localhost:3000`.

---

## Despliegue en Render (Static Site)

Esta aplicación está optimizada para desplegarse en **Render** como un sitio estático (*Static Site*):

1. **Build Command:**
   ```bash
   npm install && npm run build
   ```
2. **Publish Directory:**
   ```bash
   dist
   ```
3. **Redirects / Rewrites** (para rutas SPA):
   - **Source:** `/*`
   - **Destination:** `/index.html`
   - **Action:** `Rewrite`
4. **Environment Variables:**
   - En **producción (clientes):** no agregues `VITE_ENABLE_DEMO_MODE` (o déjala en `false`).
   - En **entorno de demostración:** agrega `VITE_ENABLE_DEMO_MODE=true`.
5. **Firebase Authorized Domains:** recuerda agregar tu dominio `*.onrender.com` (o dominio propio) en **Firebase → Authentication → Settings → Authorized domains** para que el botón *Acceder con Google Workspace* funcione sin bloqueos.

---

## Tecnologías Utilizadas

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** + **Lucide React** + **Motion**
- **Firebase Authentication (Google OAuth 2.0)**
- **Google REST APIs** (Forms, Drive, Calendar, People/Contacts)
- **PWA** (`vite-plugin-pwa`) con indicador offline

---

## Licencia

Desarrollado por **Developer Jojama** ([https://dev-jojama.onrender.com/](https://dev-jojama.onrender.com/)). Todos los derechos reservados.
