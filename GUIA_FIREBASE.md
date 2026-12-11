# Activar las cuentas de Thrift (Firebase) — 10 minutos, gratis

**¿Qué es Firebase?** Un servicio gratis de Google que se encarga del login ("Entrar con Google" o email + contraseña). Thrift ya está preparado: solo falta crear el proyecto y pegar 4 datos.

## 1. Crear el proyecto
1. Entrá a https://console.firebase.google.com con tu cuenta de Google.
2. **Agregar proyecto** → nombre `thrift` → desactivá Google Analytics por ahora → **Crear**.

## 2. Activar el login
1. Menú izquierdo → **Compilación → Authentication → Comenzar**.
2. Pestaña **Sign-in method** → activá **Google** (poné tu mail de soporte) y **Correo electrónico/contraseña**.
3. Pestaña **Settings → Dominios autorizados** → **Agregar dominio**: `thrift-ahorro-ar.netlify.app`.

## 3. Registrar la app web
1. Ícono de engranaje → **Configuración del proyecto** → bajá a **Tus apps** → botón **`</>` (Web)**.
2. Nombre `thrift-web` → **Registrar app**. Te muestra un bloque `firebaseConfig = { apiKey: ..., authDomain: ..., projectId: ..., appId: ... }`.
3. **Pasame ese bloque** (no es secreto: la apiKey web es pública por diseño).

## 4. Dos variables en Netlify (las cargás vos)
Netlify → sitio `thrift-ahorro-ar` → **Site configuration → Environment variables**:
- `FIREBASE_PROJECT_ID` = el `projectId` del paso 3
- `ADMIN_EMAILS` = el mail con el que vas a entrar como administrador (podés poner varios separados por coma)

Después de eso: en la app, Perfil → "Entrar con Google" con ese mail → aparece el botón **🛠️ Panel de administrador** (usuarios, visitas, reportes de precio y fotos pendientes).
