# 🔐 Configuración de OAuth (Google y Facebook)

Esta guía te ayudará a configurar el login con Google y Facebook en tu aplicación.

---

## 📋 Requisitos Previos

- Cuenta de Google
- Cuenta de Facebook (para Facebook Login)
- Aplicación corriendo en `http://localhost:3000`

---

## 🔵 Configuración de Google OAuth

### Paso 1: Crear Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Haz clic en el selector de proyectos (arriba a la izquierda)
3. Clic en "Nuevo Proyecto"
4. Nombre: `Aromas Mayorista` (o el que prefieras)
5. Clic en "Crear"

### Paso 2: Habilitar Google+ API

1. En el menú lateral, ve a "APIs y servicios" → "Biblioteca"
2. Busca "Google+ API"
3. Haz clic en "Google+ API"
4. Clic en "Habilitar"

### Paso 3: Configurar Pantalla de Consentimiento

1. Ve a "APIs y servicios" → "Pantalla de consentimiento de OAuth"
2. Selecciona "Externo" (para testing)
3. Clic en "Crear"
4. Completa el formulario:
   - **Nombre de la aplicación**: Aromas Mayorista
   - **Correo de asistencia**: tu-email@gmail.com
   - **Logotipo**: (opcional)
   - **Dominio de la aplicación**: http://localhost:3000
   - **Correo del desarrollador**: tu-email@gmail.com
5. Clic en "Guardar y continuar"
6. En "Permisos", clic en "Guardar y continuar"
7. En "Usuarios de prueba", agrega tu email
8. Clic en "Guardar y continuar"

### Paso 4: Crear Credenciales OAuth

1. Ve a "APIs y servicios" → "Credenciales"
2. Clic en "Crear credenciales" → "ID de cliente de OAuth"
3. Tipo de aplicación: "Aplicación web"
4. Nombre: `Aromas Web Client`
5. **Orígenes autorizados de JavaScript**:
   ```
   http://localhost:3000
   ```
6. **URIs de redireccionamiento autorizados**:
   ```
   http://localhost:3000/api/auth/callback/google
   ```
7. Clic en "Crear"
8. **¡IMPORTANTE!** Copia el "ID de cliente" y el "Secreto del cliente"

### Paso 5: Agregar Credenciales al .env.local

Abre tu archivo `.env.local` y reemplaza:

```env
GOOGLE_CLIENT_ID=tu-id-de-cliente-aqui
GOOGLE_CLIENT_SECRET=tu-secreto-aqui
```

---

## 🔷 Configuración de Facebook OAuth

### Paso 1: Crear Aplicación en Facebook Developers

1. Ve a [Facebook Developers](https://developers.facebook.com/)
2. Clic en "Mis aplicaciones" (arriba derecha)
3. Clic en "Crear aplicación"
4. Selecciona "Consumidor" → "Siguiente"
5. Nombre de la aplicación: `Aromas Mayorista`
6. Email de contacto: tu-email@gmail.com
7. Clic en "Crear aplicación"

### Paso 2: Configurar Facebook Login

1. En el panel de tu aplicación, busca "Facebook Login"
2. Clic en "Configurar"
3. Selecciona "Web"
4. URL del sitio: `http://localhost:3000`
5. Clic en "Guardar"

### Paso 3: Configurar URLs de Redirección

1. En el menú lateral, ve a "Facebook Login" → "Configuración"
2. En "URI de redireccionamiento de OAuth válidos", agrega:
   ```
   http://localhost:3000/api/auth/callback/facebook
   ```
3. Clic en "Guardar cambios"

### Paso 4: Obtener Credenciales

1. En el menú lateral, ve a "Configuración" → "Básica"
2. Copia el "Identificador de la aplicación" (App ID)
3. Clic en "Mostrar" en "Clave secreta de la aplicación"
4. Copia la "Clave secreta"

### Paso 5: Agregar Credenciales al .env.local

Abre tu archivo `.env.local` y reemplaza:

```env
FACEBOOK_CLIENT_ID=tu-app-id-aqui
FACEBOOK_CLIENT_SECRET=tu-app-secret-aqui
```

### Paso 6: Configurar Modo de Desarrollo

1. En el panel superior, verás que tu app está en "Modo de desarrollo"
2. Para testing, esto está bien
3. Cuando quieras publicar, deberás pasar a "Modo en vivo"

---

## ✅ Verificar Configuración

Tu archivo `.env.local` debería verse así:

```env
# ==========================================
# CONFIGURACIÓN DE EMAILS
# ==========================================
EMAIL_USER=tu-email@gmail.com
EMAIL_PASSWORD=tu-contraseña-de-app

# ==========================================
# CONFIGURACIÓN DE LA APP
# ==========================================
NEXT_PUBLIC_APP_URL=http://localhost:3000
JWT_SECRET=aromas-cordoba-secret-2026-super-seguro

# ==========================================
# CONFIGURACIÓN DE NEXTAUTH (OAuth)
# ==========================================
NEXTAUTH_SECRET=aromas-nextauth-secret-2026-super-seguro-oauth
NEXTAUTH_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abcdefghijklmnopqrstuvwxyz

# Facebook OAuth
FACEBOOK_CLIENT_ID=1234567890123456
FACEBOOK_CLIENT_SECRET=abcdef1234567890abcdef1234567890
```

---

## 🚀 Probar OAuth

1. **Reinicia el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

2. **Ve a la página de login**:
   ```
   http://localhost:3000/login
   ```

3. **Prueba los botones**:
   - "Continuar con Google" → Debería abrir popup de Google
   - "Continuar con Facebook" → Debería abrir popup de Facebook

4. **Flujo esperado**:
   - Seleccionas tu cuenta
   - Autorizas la aplicación
   - Redirige a la página principal
   - Usuario creado automáticamente en la base de datos

---

## 🔧 Solución de Problemas

### Error: "redirect_uri_mismatch" (Google)

**Causa**: La URI de redirección no coincide

**Solución**:
1. Ve a Google Cloud Console → Credenciales
2. Edita tu cliente OAuth
3. Verifica que la URI sea exactamente:
   ```
   http://localhost:3000/api/auth/callback/google
   ```
4. Sin espacios, sin barra final

### Error: "Can't Load URL" (Facebook)

**Causa**: Dominio no autorizado

**Solución**:
1. Ve a Facebook Developers → Tu App
2. Configuración → Básica
3. En "Dominios de la aplicación", agrega:
   ```
   localhost
   ```
4. Guarda cambios

### Error: "Invalid Client" (Cualquiera)

**Causa**: Credenciales incorrectas en .env.local

**Solución**:
1. Verifica que copiaste correctamente el Client ID y Secret
2. Sin espacios adicionales
3. Reinicia el servidor después de cambiar .env.local

### Usuario no se crea automáticamente

**Causa**: Error en el callback de NextAuth

**Solución**:
1. Verifica que la base de datos esté inicializada
2. Revisa la consola del servidor para errores
3. Verifica que el callback `signIn` esté funcionando

---

## 📝 Notas Importantes

1. **Modo de Desarrollo**:
   - Google y Facebook permiten testing con localhost
   - No necesitas dominio público para desarrollo

2. **Usuarios de Prueba**:
   - En Google, agrega usuarios de prueba en la pantalla de consentimiento
   - En Facebook, la app en modo desarrollo solo funciona para admins/desarrolladores

3. **Producción**:
   - Cuando despliegues a producción, actualiza las URIs:
     - `https://tu-dominio.com/api/auth/callback/google`
     - `https://tu-dominio.com/api/auth/callback/facebook`
   - Actualiza `NEXTAUTH_URL` en .env.local
   - Pasa la app de Facebook a "Modo en vivo"

4. **Seguridad**:
   - NUNCA subas .env.local a Git
   - Mantén tus secrets seguros
   - Rota las credenciales si se comprometen

---

## 🎯 Próximos Pasos

Una vez configurado OAuth:

1. ✅ Login con Google funcional
2. ✅ Login con Facebook funcional
3. ✅ Usuarios creados automáticamente
4. ✅ Sesión persistente con NextAuth
5. 🔜 Continuar con imágenes de productos
6. 🔜 Pasarela de pago

---

## 📞 ¿Necesitas Ayuda?

Si tienes problemas:
1. Revisa la consola del navegador (F12)
2. Revisa la consola del servidor
3. Verifica que todas las URIs coincidan exactamente
4. Asegúrate de haber reiniciado el servidor

¡Listo! Ahora tienes OAuth configurado 🎉
