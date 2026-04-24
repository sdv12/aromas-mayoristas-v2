/**
 * Estados de pedido y utilidades
 */

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderStatusInfo {
  label: string;
  color: string;
  icon: string;
  description: string;
}

export const ORDER_STATUSES: Record<OrderStatus, OrderStatusInfo> = {
  pending: {
    label: 'Pendiente',
    color: '#f59e0b',
    icon: '⏳',
    description: 'Pedido recibido, esperando confirmación',
  },
  confirmed: {
    label: 'Confirmado',
    color: '#3b82f6',
    icon: '✅',
    description: 'Pedido confirmado, preparando envío',
  },
  shipped: {
    label: 'Enviado',
    color: '#8b5cf6',
    icon: '🚚',
    description: 'Pedido en camino',
  },
  delivered: {
    label: 'Entregado',
    color: '#10b981',
    icon: '📦',
    description: 'Pedido entregado exitosamente',
  },
  cancelled: {
    label: 'Cancelado',
    color: '#ef4444',
    icon: '❌',
    description: 'Pedido cancelado',
  },
};

export const ORDER_STATUS_FLOW: OrderStatus[] = [
  'pending',
  'confirmed',
  'shipped',
  'delivered',
];

export function getNextStatus(currentStatus: OrderStatus): OrderStatus | null {
  const currentIndex = ORDER_STATUS_FLOW.indexOf(currentStatus);
  if (currentIndex === -1 || currentIndex === ORDER_STATUS_FLOW.length - 1) {
    return null;
  }
  return ORDER_STATUS_FLOW[currentIndex + 1];
}

export function canChangeStatus(currentStatus: OrderStatus, newStatus: OrderStatus): boolean {
  // No se puede cambiar desde estados finales
  if (currentStatus === 'delivered' || currentStatus === 'cancelled') {
    return false;
  }
  
  // Siempre se puede cancelar (ya validamos que no está en estado final)
  if (newStatus === 'cancelled') {
    return true;
  }
  
  // Solo se puede avanzar en el flujo
  const currentIndex = ORDER_STATUS_FLOW.indexOf(currentStatus);
  const newIndex = ORDER_STATUS_FLOW.indexOf(newStatus);
  
  return newIndex > currentIndex;
}
