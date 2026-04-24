'use client';

import { useAuth } from '@/context/AuthContext';
import { useOrders } from '@/context/OrderContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import EmptyState from '@/components/ui/EmptyState/EmptyState';
import { ORDER_STATUSES, OrderStatus } from '@/types/orderStatus';
import styles from './mis-pedidos.module.scss';

export default function MisPedidosPage() {
  const { user, isLoading } = useAuth();
  const { orders } = useOrders();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) return <div className={styles.loading}>Cargando...</div>;
  if (!user) return null;

  // Filtrar pedidos del usuario actual
  // Los pedidos del backend ya vienen filtrados por usuario
  const userOrders = orders;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>Mis Pedidos</h1>
        <p className={styles.subtitle}>Historial de tus compras</p>

        {userOrders.length === 0 ? (
          <EmptyState
            icon="📦"
            title="No tienes pedidos"
            description="Cuando realices tu primera compra, aparecerá aquí"
            action={{ label: 'Ver catálogo', onClick: () => router.push('/catalogo') }}
          />
        ) : (
          <div className={styles.orders}>
            {userOrders.map((order) => {
              const statusInfo = ORDER_STATUSES[(order.status || 'pending') as OrderStatus];
              
              return (
                <div key={order.id} className={styles.order}>
                  <div className={styles.orderHeader}>
                    <div>
                      <h3>Pedido #{order.id.slice(0, 8)}</h3>
                      <p className={styles.date}>
                        {new Date(order.createdAt).toLocaleDateString('es-AR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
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
                    {order.items.map((item, index) => (
                      <div key={index} className={styles.item}>
                        <div className={styles.itemInfo}>
                          <span className={styles.itemName}>{item.product.name}</span>
                          <span className={styles.itemQuantity}>x{item.quantity}</span>
                        </div>
                        <span className={styles.itemPrice}>
                          ${(item.price * item.quantity).toLocaleString('es-AR')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
