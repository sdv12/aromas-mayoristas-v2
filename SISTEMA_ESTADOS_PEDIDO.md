# 📦 SISTEMA DE ESTADOS DE PEDIDO - DOCUMENTACIÓN

## ✅ LO QUE SE IMPLEMENTÓ

Sistema completo de seguimiento de pedidos con 5 estados:

1. ⏳ **Pendiente** - Pedido recibido, esperando confirmación
2. ✅ **Confirmado** - Pedido confirmado, preparando envío
3. 🚚 **Enviado** - Pedido en camino
4. 📦 **Entregado** - Pedido entregado exitosamente
5. ❌ **Cancelado** - Pedido cancelado

## 🎯 CARACTERÍSTICAS

### Para Clientes (WHOLESALE/RETAIL):
- ✅ Ver estado actual de cada pedido
- ✅ Indicador visual con colores
- ✅ Descripción del estado
- ✅ Recibir email al cambiar estado
- ✅ Historial completo en "Mis Pedidos"

### Para Administradores (ADMIN/EMPLOYEE):
- ✅ Panel de gestión de pedidos
- ✅ Cambiar estado con un click
- ✅ Agregar notas al cambiar estado
- ✅ Validación de flujo (no retroceder)
- ✅ Cancelar pedidos
- ✅ Email automático al cliente

## 🔄 FLUJO DE ESTADOS

```
Pendiente → Confirmado → Enviado → Entregado
    ↓
Cancelado (desde cualquier estado excepto Entregado)
```

### Reglas:
- ✅ Solo se puede avanzar en el flujo
- ✅ No se puede retroceder
- ✅ Se puede cancelar en cualquier momento (excepto si ya está entregado)
- ✅ Estados finales: Entregado y Cancelado (no se pueden cambiar)

## 🎨 COLORES POR ESTADO

| Estado | Color | Uso |
|--------|-------|-----|
| Pendiente | Naranja (#f59e0b) | Requiere atención |
| Confirmado | Azul (#3b82f6) | En proceso |
| Enviado | Púrpura (#8b5cf6) | En tránsito |
| Entregado | Verde (#10b981) | Completado |
| Cancelado | Rojo (#ef4444) | Cancelado |

## 🚀 CÓMO USAR

### Como ADMIN/EMPLOYEE:

1. **Ve al Dashboard**
2. **Sección "Gestión de Pedidos"**
3. **Verás todos los pedidos con su estado actual**
4. **Para cambiar estado:**
   - Click en "Cambiar a [Siguiente Estado]"
   - Agrega notas opcionales (ej: número de seguimiento)
   - Confirma el cambio
   - El cliente recibe un email automáticamente

### Como Cliente:

1. **Ve a "Mis Pedidos"**
2. **Verás todos tus pedidos**
3. **Cada pedido muestra:**
   - Estado actual con color
   - Descripción del estado
   - Fecha del pedido
   - Productos y total

## 📧 EMAILS AUTOMÁTICOS

Cuando cambias el estado de un pedido, el cliente recibe un email con:

- ✅ Nuevo estado con icono y color
- ✅ Descripción del estado
- ✅ Notas que agregaste (si las hay)
- ✅ Detalle del pedido
- ✅ Link para ver el estado
- ✅ Información de contacto

### Ejemplos de Emails:

**Confirmado:**
> "¡Buenas noticias! Tu pedido ha sido confirmado y estamos preparándolo para el envío."

**Enviado:**
> "¡Tu pedido está en camino! Pronto lo recibirás."
> Nota: "Número de seguimiento: ABC123456"

**Entregado:**
> "¡Tu pedido ha sido entregado! Esperamos que disfrutes de tus productos."

## 🔧 API ENDPOINTS

### Cambiar Estado de Pedido

```http
PUT /api/orders/:id/status
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "confirmed",
  "notes": "Número de seguimiento: ABC123"
}
```

**Respuesta:**
```json
{
  "order": {
    "id": "uuid",
    "status": "confirmed",
    "updatedAt": "2026-02-13T..."
  }
}
```

## 💡 CASOS DE USO

### Caso 1: Pedido Normal

1. Cliente hace pedido → **Pendiente**
2. Admin revisa y confirma → **Confirmado** (email al cliente)
3. Admin envía el pedido → **Enviado** (email con tracking)
4. Cliente recibe → **Entregado** (email de confirmación)

### Caso 2: Pedido Cancelado

1. Cliente hace pedido → **Pendiente**
2. Cliente llama para cancelar → **Cancelado** (email de cancelación)

### Caso 3: Con Notas

1. Pedido → **Pendiente**
2. Admin confirma → **Confirmado**
   - Nota: "Preparando envío, saldrá mañana"
3. Admin envía → **Enviado**
   - Nota: "Número de seguimiento: ABC123456"
4. Cliente recibe → **Entregado**

## 🎯 MEJORES PRÁCTICAS

### Para Administradores:

1. **Actualiza el estado rápido**
   - Confirma pedidos dentro de 24hs
   - Actualiza a "Enviado" el mismo día del envío

2. **Usa las notas**
   - Agrega número de seguimiento al enviar
   - Informa horarios de entrega
   - Explica demoras si las hay

3. **Comunica proactivamente**
   - Si hay demora, agrega nota explicando
   - Si falta stock, cancela y explica

### Para el Negocio:

1. **Define tiempos esperados**
   - Pendiente → Confirmado: 24hs
   - Confirmado → Enviado: 2-3 días
   - Enviado → Entregado: según zona

2. **Monitorea pedidos pendientes**
   - Revisa diariamente
   - No dejes pedidos en "Pendiente" más de 24hs

3. **Usa el historial**
   - Analiza tiempos de entrega
   - Identifica cuellos de botella

## 🐛 TROUBLESHOOTING

### "No puedo cambiar el estado"

**Causa:** Intentas retroceder o el pedido está en estado final

**Solución:**
- Solo puedes avanzar en el flujo
- No puedes cambiar pedidos Entregados o Cancelados

### "El cliente no recibe emails"

**Causa:** Email no configurado o en spam

**Solución:**
- Verifica `.env.local` (EMAIL_USER, EMAIL_PASSWORD)
- Pide al cliente revisar spam
- Verifica que el email del cliente sea correcto

### "No veo el botón para cambiar estado"

**Causa:** No tienes permisos o el pedido está en estado final

**Solución:**
- Solo ADMIN y EMPLOYEE pueden cambiar estados
- Pedidos Entregados/Cancelados no se pueden cambiar

## 📊 ESTADÍSTICAS (Futuro)

Próximas mejoras:
- Tiempo promedio por estado
- Pedidos por estado (gráfico)
- Tasa de cancelación
- Tiempo total de entrega

## 🚀 PRÓXIMOS PASOS

Una vez que pruebes el sistema, puedes agregar:

1. **Notificaciones en tiempo real** (WebSockets)
2. **Tracking de envío** (integración con correo)
3. **Historial de cambios** (quién cambió, cuándo)
4. **Razones de cancelación** (dropdown con opciones)
5. **Devoluciones** (nuevo estado)

---

**¡Sistema de estados listo para usar! 🎉**

Ahora los clientes pueden seguir sus pedidos y tú puedes gestionarlos fácilmente desde el dashboard.
