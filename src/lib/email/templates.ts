/**
 * Templates de emails HTML
 * Diseño responsive y profesional
 */

import { ORDER_STATUSES, OrderStatus } from '@/types/orderStatus';

const baseStyle = `
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    line-height: 1.6;
    color: #333;
    margin: 0;
    padding: 0;
    background-color: #f4f4f4;
  }
  .container {
    max-width: 600px;
    margin: 20px auto;
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }
  .header {
    background: linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%);
    color: white;
    padding: 30px 20px;
    text-align: center;
  }
  .header h1 {
    margin: 0;
    font-size: 28px;
  }
  .content {
    padding: 30px 20px;
  }
  .button {
    display: inline-block;
    padding: 12px 30px;
    background: #3b82f6;
    color: white;
    text-decoration: none;
    border-radius: 6px;
    margin: 20px 0;
    font-weight: bold;
  }
  .footer {
    background: #f8f9fa;
    padding: 20px;
    text-align: center;
    font-size: 12px;
    color: #666;
    border-top: 1px solid #e0e0e0;
  }
  .order-item {
    padding: 10px;
    border-bottom: 1px solid #e0e0e0;
    display: flex;
    justify-content: space-between;
  }
  .total {
    font-size: 20px;
    font-weight: bold;
    color: #3b82f6;
    margin-top: 20px;
    text-align: right;
  }
`;

export function welcomeEmail(userName: string, userEmail: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${baseStyle}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>¡Bienvenido a Aromas Córdoba! 🎉</h1>
        </div>
        <div class="content">
          <h2>Hola ${userName},</h2>
          <p>Gracias por registrarte en <strong>Aromas Córdoba</strong>.</p>
          <p>Tu cuenta ha sido creada exitosamente con el email: <strong>${userEmail}</strong></p>
          
          <h3>¿Qué puedes hacer ahora?</h3>
          <ul>
            <li>✅ Explorar nuestro catálogo de productos</li>
            <li>✅ Agregar productos a tu carrito</li>
            <li>✅ Realizar pedidos fácilmente</li>
            <li>✅ Ver tu historial de compras</li>
          </ul>

          <p style="text-align: center;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/catalogo" class="button">
              Ver Catálogo
            </a>
          </p>

          <p>Si tienes alguna pregunta, no dudes en contactarnos.</p>
          <p>¡Esperamos que disfrutes de nuestros productos!</p>
        </div>
        <div class="footer">
          <p><strong>Aromas Córdoba</strong></p>
          <p>WhatsApp: +54 9 351 247-3790</p>
          <p>Este es un email automático, por favor no respondas a este mensaje.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function orderConfirmationEmail(
  userName: string,
  orderId: string,
  items: Array<{ name: string; quantity: number; price: number }>,
  total: number
): string {
  const itemsHTML = items
    .map(
      (item) => `
    <div class="order-item">
      <div>
        <strong>${item.name}</strong><br>
        <span style="color: #666;">Cantidad: ${item.quantity}</span>
      </div>
      <div style="text-align: right;">
        $${(item.price * item.quantity).toLocaleString('es-AR')}
      </div>
    </div>
  `
    )
    .join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${baseStyle}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>¡Pedido Confirmado! ✅</h1>
        </div>
        <div class="content">
          <h2>Hola ${userName},</h2>
          <p>Tu pedido ha sido recibido y está siendo procesado.</p>
          
          <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; margin: 20px 0;">
            <p style="margin: 0;"><strong>Número de Pedido:</strong> #${orderId.slice(0, 8)}</p>
            <p style="margin: 5px 0 0 0;"><strong>Fecha:</strong> ${new Date().toLocaleDateString('es-AR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}</p>
          </div>

          <h3>Detalle del Pedido:</h3>
          <div style="border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden;">
            ${itemsHTML}
          </div>

          <div class="total">
            Total: $${total.toLocaleString('es-AR')}
          </div>

          <h3>Próximos Pasos:</h3>
          <ol>
            <li>Confirmaremos tu pedido por WhatsApp</li>
            <li>Coordinaremos el pago y envío</li>
            <li>Te notificaremos cuando esté en camino</li>
          </ol>

          <p>Puedes ver el estado de tu pedido en cualquier momento desde tu cuenta.</p>

          <p style="text-align: center;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/mis-pedidos" class="button">
              Ver Mis Pedidos
            </a>
          </p>

          <p>¡Gracias por tu compra!</p>
        </div>
        <div class="footer">
          <p><strong>Aromas Córdoba</strong></p>
          <p>WhatsApp: +54 9 351 247-3790</p>
          <p>Este es un email automático, por favor no respondas a este mensaje.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function newOrderNotificationEmail(
  customerName: string,
  customerEmail: string,
  orderId: string,
  items: Array<{ name: string; quantity: number; price: number }>,
  total: number,
  userRole: string
): string {
  const itemsHTML = items
    .map(
      (item) => `
    <div class="order-item">
      <div>
        <strong>${item.name}</strong><br>
        <span style="color: #666;">Cantidad: ${item.quantity}</span>
      </div>
      <div style="text-align: right;">
        $${(item.price * item.quantity).toLocaleString('es-AR')}
      </div>
    </div>
  `
    )
    .join('');

  const roleLabels: Record<string, string> = {
    ADMIN: 'Administrador',
    EMPLOYEE: 'Empleado',
    WHOLESALE: 'Mayorista',
    RETAIL: 'Minorista',
  };

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${baseStyle}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🛒 Nuevo Pedido Recibido</h1>
        </div>
        <div class="content">
          <h2>Nuevo pedido de ${customerName}</h2>
          
          <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; margin: 20px 0;">
            <p style="margin: 0;"><strong>Cliente:</strong> ${customerName}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> ${customerEmail}</p>
            <p style="margin: 5px 0;"><strong>Tipo:</strong> ${roleLabels[userRole] || userRole}</p>
            <p style="margin: 5px 0;"><strong>Pedido:</strong> #${orderId.slice(0, 8)}</p>
            <p style="margin: 5px 0 0 0;"><strong>Fecha:</strong> ${new Date().toLocaleDateString('es-AR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}</p>
          </div>

          <h3>Productos:</h3>
          <div style="border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden;">
            ${itemsHTML}
          </div>

          <div class="total">
            Total: $${total.toLocaleString('es-AR')}
          </div>

          <p><strong>Acción requerida:</strong></p>
          <ul>
            <li>Contactar al cliente por WhatsApp</li>
            <li>Confirmar disponibilidad de productos</li>
            <li>Coordinar pago y envío</li>
          </ul>

          <p style="text-align: center;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard" class="button">
              Ver en Dashboard
            </a>
          </p>
        </div>
        <div class="footer">
          <p><strong>Aromas Córdoba - Sistema de Gestión</strong></p>
          <p>Este es un email automático del sistema.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}


export function orderStatusChangeEmail(
  userName: string,
  orderId: string,
  newStatus: OrderStatus,
  items: Array<{ name: string; quantity: number; price: number }>,
  total: number,
  notes?: string
): string {
  const statusInfo = ORDER_STATUSES[newStatus];
  
  const itemsHTML = items
    .map(
      (item) => `
    <div class="order-item">
      <div>
        <strong>${item.name}</strong><br>
        <span style="color: #666;">Cantidad: ${item.quantity}</span>
      </div>
      <div style="text-align: right;">
        $${(item.price * item.quantity).toLocaleString('es-AR')}
      </div>
    </div>
  `
    )
    .join('');

  const statusMessages: Record<OrderStatus, string> = {
    pending: 'Tu pedido ha sido recibido y está siendo revisado.',
    confirmed: '¡Buenas noticias! Tu pedido ha sido confirmado y estamos preparándolo para el envío.',
    shipped: '¡Tu pedido está en camino! Pronto lo recibirás.',
    delivered: '¡Tu pedido ha sido entregado! Esperamos que disfrutes de tus productos.',
    cancelled: 'Tu pedido ha sido cancelado. Si tienes dudas, contáctanos.',
  };

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${baseStyle}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${statusInfo.icon} ${statusInfo.label}</h1>
        </div>
        <div class="content">
          <h2>Hola ${userName},</h2>
          <p>${statusMessages[newStatus]}</p>
          
          <div style="background: ${statusInfo.color}15; padding: 20px; border-radius: 8px; border-left: 4px solid ${statusInfo.color}; margin: 20px 0;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-size: 32px;">${statusInfo.icon}</span>
              <div>
                <strong style="color: ${statusInfo.color}; font-size: 18px;">${statusInfo.label}</strong>
                <p style="margin: 5px 0 0 0; color: #666;">${statusInfo.description}</p>
              </div>
            </div>
          </div>

          ${notes ? `
          <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; margin: 20px 0;">
            <strong>Nota:</strong>
            <p style="margin: 5px 0 0 0;">${notes}</p>
          </div>
          ` : ''}

          <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; margin: 20px 0;">
            <p style="margin: 0;"><strong>Número de Pedido:</strong> #${orderId.slice(0, 8)}</p>
          </div>

          <h3>Detalle del Pedido:</h3>
          <div style="border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden;">
            ${itemsHTML}
          </div>

          <div class="total">
            Total: $${total.toLocaleString('es-AR')}
          </div>

          <p style="text-align: center;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/mis-pedidos" class="button">
              Ver Estado del Pedido
            </a>
          </p>

          ${newStatus === 'shipped' ? `
          <p><strong>Información de envío:</strong></p>
          <p>Tu pedido está en camino. Si tienes alguna consulta sobre el envío, contáctanos por WhatsApp.</p>
          ` : ''}

          ${newStatus === 'delivered' ? `
          <p><strong>¡Gracias por tu compra!</strong></p>
          <p>Esperamos que disfrutes de tus productos. Si tienes algún problema, no dudes en contactarnos.</p>
          ` : ''}

          <p>Si tienes alguna pregunta, contáctanos por WhatsApp: +54 9 351 247-3790</p>
        </div>
        <div class="footer">
          <p><strong>Aromas Córdoba</strong></p>
          <p>WhatsApp: +54 9 351 247-3790</p>
          <p>Este es un email automático, por favor no respondas a este mensaje.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
