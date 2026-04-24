/**
 * Configuración de WhatsApp Business
 * Aquí se centraliza el número de contacto para pedidos
 */

export const WHATSAPP_CONFIG = {
  // Número de WhatsApp del negocio (formato internacional sin +)
  phoneNumber: '5493512473790',
  
  // Mensaje de bienvenida (opcional)
  welcomeMessage: '¡Hola! Me gustaría hacer un pedido:',
};

/**
 * Genera el mensaje de pedido formateado para WhatsApp
 */
export function generateOrderMessage(order: {
  user: { name: string; email: string; role: string };
  items: Array<{
    product: { name: string };
    quantity: number;
    price: number;
  }>;
  total: number;
  createdAt: string;
}) {
  const date = new Date(order.createdAt);
  const formattedDate = date.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const roleLabels = {
    ADMIN: 'Administrador',
    EMPLOYEE: 'Empleado',
    WHOLESALE: 'Mayorista',
    RETAIL: 'Minorista',
  };

  const roleLabel = roleLabels[order.user.role as keyof typeof roleLabels] || order.user.role;

  // Construir lista de productos
  const productsList = order.items
    .map(
      (item) =>
        `• ${item.product.name} x${item.quantity} - $${(item.price * item.quantity).toLocaleString('es-AR')}`
    )
    .join('\n');

  // Mensaje completo
  const message = `🛒 *NUEVO PEDIDO*

👤 *Cliente:* ${order.user.name}
📧 *Email:* ${order.user.email}
🏷️ *Tipo:* ${roleLabel}

📦 *Productos:*
${productsList}

💰 *TOTAL: $${order.total.toLocaleString('es-AR')}*

📅 *Fecha:* ${formattedDate}

---
_Pedido generado desde Aromas Córdoba_`;

  return message;
}

/**
 * Genera la URL de WhatsApp con el mensaje pre-cargado
 */
export function getWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMessage}`;
}
