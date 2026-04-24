'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/context/ToastContext';
import Button from '@/components/ui/Button/Button';
import { ORDER_STATUSES, getNextStatus, OrderStatus } from '@/types/orderStatus';
import styles from './OrderManagement.module.scss';

interface Order {
  id: string;
  userId: string;
  items: any[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export default function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingOrder, setUpdatingOrder] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState<OrderStatus>('pending');
  const [notes, setNotes] = useState('');
  const toast = useToast();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('auth_token');
      const response = await fetch('/api/orders', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setOrders(data.orders || []);
    } catch (error) {
      toast.error('Error al cargar pedidos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    try {
      setUpdatingOrder(orderId);
      const token = localStorage.getItem('auth_token');
      
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, notes: notes || undefined }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Error al actualizar estado');
      }

      toast.success(`Estado actualizado a ${ORDER_STATUSES[status].label}`);
      setSelectedOrder(null);
      setNotes('');
      await fetchOrders();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al actualizar estado');
    } finally {
      setUpdatingOrder(null);
    }
  };

  const openStatusModal = (order: Order) => {
    setSelectedOrder(order);
    const next = getNextStatus(order.status as OrderStatus);
    setNewStatus(next || order.status as OrderStatus);
    setNotes('');
  };

  if (loading) {
    return <div className={styles.loading}>Cargando pedidos...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Gestión de Pedidos</h2>
        <Button size="small" variant="ghost" onClick={fetchOrders}>
          🔄 Actualizar
        </Button>
      </div>

      {orders.length === 0 ? (
        <div className={styles.empty}>
          <p>No hay pedidos registrados</p>
        </div>
      ) : (
        <div className={styles.orders}>
          {orders.map((order) => {
            const statusInfo = ORDER_STATUSES[order.status as OrderStatus];
            const nextStatus = getNextStatus(order.status as OrderStatus);

            return (
              <div key={order.id} className={styles.orderCard}>
                <div className={styles.orderHeader}>
                  <div>
                    <h3>Pedido #{order.id.slice(0, 8)}</h3>
                    <p className={styles.date}>
                      {new Date(order.createdAt).toLocaleDateString('es-AR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className={styles.total}>
                    ${order.total.toLocaleString('es-AR')}
                  </div>
                </div>

                <div 
                  className={styles.status}
                  style={{ 
                    background: `${statusInfo.color}15`,
                    borderLeft: `4px solid ${statusInfo.color}`
                  }}
                >
                  <span className={styles.statusIcon}>{statusInfo.icon}</span>
                  <div>
                    <strong style={{ color: statusInfo.color }}>
                      {statusInfo.label}
                    </strong>
                    <p>{statusInfo.description}</p>
                  </div>
                </div>

                <div className={styles.items}>
                  <strong>Productos:</strong>
                  <ul>
                    {order.items.map((item: any, index: number) => (
                      <li key={index}>
                        {item.quantity}x Producto ID: {item.productId}
                      </li>
                    ))}
                  </ul>
                </div>

                {nextStatus && (
                  <div className={styles.actions}>
                    <Button
                      size="small"
                      onClick={() => openStatusModal(order)}
                      loading={updatingOrder === order.id}
                    >
                      Cambiar a {ORDER_STATUSES[nextStatus].label}
                    </Button>
                    {order.status !== 'cancelled' && order.status !== 'delivered' && (
                      <Button
                        size="small"
                        variant="danger"
                        onClick={() => handleStatusChange(order.id, 'cancelled')}
                        loading={updatingOrder === order.id}
                      >
                        Cancelar
                      </Button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {selectedOrder && (
        <div className={styles.modal} onClick={() => setSelectedOrder(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h3>Cambiar Estado del Pedido</h3>
            <p>Pedido #{selectedOrder.id.slice(0, 8)}</p>

            <div className={styles.statusChange}>
              <div className={styles.statusOption}>
                <span>{ORDER_STATUSES[selectedOrder.status as OrderStatus].icon}</span>
                <strong>{ORDER_STATUSES[selectedOrder.status as OrderStatus].label}</strong>
              </div>
              <span className={styles.arrow}>→</span>
              <div className={styles.statusOption}>
                <span>{ORDER_STATUSES[newStatus].icon}</span>
                <strong>{ORDER_STATUSES[newStatus].label}</strong>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Notas (opcional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej: Número de seguimiento, observaciones..."
                rows={3}
              />
            </div>

            <div className={styles.modalActions}>
              <Button
                onClick={() => handleStatusChange(selectedOrder.id, newStatus)}
                loading={updatingOrder === selectedOrder.id}
              >
                Confirmar Cambio
              </Button>
              <Button variant="ghost" onClick={() => setSelectedOrder(null)}>
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
