# 📧 CONFIGURACIÓN DE EMAILS - GUÍA COMPLETA

## ✅ LO QUE SE IMPLEMENTÓ

Sistema completo de emails con Nodemailer + Gmail:

1. ✅ Email de bienvenida al registrarse
2. ✅ Email de confirmación de pedido al cliente
3. ✅ Email de notificación de nuevo pedido al vendedor
4. ✅ Templates HTML profesionales y responsive
5. ✅ Diseño con colores de la marca (azul)

## 🚀 CONFIGURACIÓN (PASO A PASO)

### PASO 1: Obtener Contraseña de Aplicación de Gmail

**IMPORTANTE:** No uses tu contraseña normal de Gmail, necesitas una "Contraseña de Aplicación".

1. Ve a tu cuenta de Google: https://myaccount.google.com/security

2. **Activa la Verificación en 2 pasos** (si no está activada):
   - Click en "Verificación en 2 pasos"
   - Sigue los pasos para activarla
   - Usa tu teléfono para recibir códigos

3. **Genera una Contraseña de Aplicación**:
   - Vuelve a https://myaccount.google.com/security
   - Busca "Contraseñas de aplicaciones" (al final de la página)
   - Click en "Contraseñas de aplicaciones"
   - Selecciona "Correo" y "Otro (nombre personalizado)"
   - Escribe "Aromas Mayorista"
   - Click en "Generar"
   - **Copia la contraseña de 16 caracteres** (formato: xxxx xxxx xxxx xxxx)

### PASO 2: Configurar Variables de Entorno

1. **Crea el archivo `.env.local`** en la raíz del proyecto:

```bash
# Copia el ejemplo
copy .env.local.example .env.local
```

2. **Edita `.env.local`** con tus datos:

```env
# Tu email de Gmail
EMAIL_USER=tu-email@gmail.com

# La contraseña de aplicación que copiaste
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx

# URL de tu app
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Secret para JWT
JWT_SECRET=tu-secret-super-seguro-aleatorio
```

3. **Guarda el archivo**

### PASO 3: Reiniciar el Servidor

```bash
# Detén el servidor (Ctrl+C)
# Vuelve a iniciarlo
npm run dev
```

**IMPORTANTE:** Next.js solo lee `.env.local` al iniciar, debes reiniciar después de cambios.

## 📧 EMAILS QUE SE ENVÍAN

### 1. Email de Bienvenida
**Cuándo:** Al registrarse un nuevo usuario
**A quién:** Al nuevo usuario
**Contenido:**
- Saludo personalizado
- Confirmación de registro
- Link al catálogo
- Información de contacto

### 2. Email de Confirmación de Pedido
**Cuándo:** Al confirmar un pedido
**A quién:** Al cliente que hizo el pedido
**Contenido:**
- Número de pedido
- Detalle de productos
- Total
- Próximos pasos
- Link a "Mis Pedidos"

### 3. Email de Notificación al Vendedor
**Cuándo:** Al confirmar un pedido
**A quién:** A ti (EMAIL_USER)
**Contenido:**
- Datos del cliente
- Detalle del pedido
- Total
- Acciones requeridas
- Link al dashboard

## 🧪 CÓMO PROBAR

### Opción 1: Registrar un Usuario Nuevo

1. Ve a `/registro`
2. Completa el formulario con **tu email real**
3. Presiona "Crear cuenta"
4. **Revisa tu bandeja de entrada**
5. Deberías recibir el email de bienvenida

### Opción 2: Hacer un Pedido

1. Login con un usuario existente
2. Agrega productos al carrito
3. Confirma el pedido
4. **Revisa tu bandeja de entrada**:
   - El cliente recibe confirmación
   - Tú recibes notificación del pedido

## 🐛 TROUBLESHOOTING

### "Error al enviar email"

**Causa:** Variables de entorno no configuradas o incorrectas

**Solución:**
1. Verifica que `.env.local` existe
2. Verifica que `EMAIL_USER` y `EMAIL_PASSWORD` están correctos
3. Reinicia el servidor (`npm run dev`)

### "Contraseña incorrecta"

**Causa:** Estás usando tu contraseña normal de Gmail

**Solución:**
- Debes usar una "Contraseña de Aplicación"
- Sigue el PASO 1 de esta guía

### "No recibo emails"

**Posibles causas:**
1. **Revisa spam/correo no deseado**
2. **Email incorrecto:** Verifica el email en el registro
3. **Gmail bloqueado:** Gmail puede bloquear si envías muchos emails rápido
4. **Verificación en 2 pasos:** Debe estar activada

### "Emails van a spam"

**Solución:**
- Normal en desarrollo
- En producción usa un servicio profesional (SendGrid, Resend)
- Configura SPF, DKIM, DMARC en tu dominio

## 📊 LÍMITES DE GMAIL

- **500 emails por día** (gratis)
- **100 destinatarios por email**
- Suficiente para desarrollo y pequeños negocios

## 🚀 PARA PRODUCCIÓN

### Opción 1: SendGrid (Recomendado)
- 100 emails/día gratis
- Mejor deliverability
- Analytics incluido
- Fácil configuración

```bash
npm install @sendgrid/mail
```

### Opción 2: Resend (Moderno)
- 100 emails/día gratis
- API simple
- React Email templates
- Excelente para Next.js

```bash
npm install resend
```

### Opción 3: AWS SES
- Muy barato ($0.10 por 1000 emails)
- Escalable
- Requiere más configuración

## 💡 TIPS

1. **Personaliza los templates** en `src/lib/email/templates.ts`
2. **Agrega tu logo** en los emails
3. **Prueba con emails reales** antes de producción
4. **Monitorea los envíos** (logs en consola)
5. **Configura dominio propio** para mejor deliverability

## 📝 ESTRUCTURA DE ARCHIVOS

```
src/
├── lib/
│   └── email/
│       ├── mailer.ts          # Configuración de Nodemailer
│       └── templates.ts       # Templates HTML
├── app/api/
│   ├── auth/
│   │   └── register/route.ts  # Envía email de bienvenida
│   └── orders/
│       └── route.ts           # Envía emails de pedido
```

## ✨ PRÓXIMOS PASOS

Una vez configurado, puedes agregar:
- Email de recuperación de contraseña
- Email de cambio de estado de pedido
- Email de productos nuevos
- Newsletter
- Recordatorios de carrito abandonado

---

**¿Listo para configurar?** Sigue el PASO 1 y en 5 minutos tendrás emails funcionando! 🎉
