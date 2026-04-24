'use client';

import { useOrders } from '@/context/OrderContext';
import { useProducts } from '@/context/ProductContext';
import { useMemo } from 'react';
import styles from './BusinessDashboard.module.scss';

export default function BusinessDashboard() {
  const { orders } = useOrders();
  const { products } = useProducts();

  // Calcular métricas
  const metrics = useMemo(() => {
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const averageTicket = totalOrders > 0 ? totalSales / totalOrders : 0;

    // Ventas por producto
    const salesByProduct: Record<string, { name: string; quantity: number; revenue: number }> = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        if (!salesByProduct[item.product.id]) {
          salesByProduct[item.product.id] = {
            name: item.product.name,
            quantity: 0,
            revenue: 0,
          };
        }
        salesByProduct[item.product.id].quantity += item.quantity;
        salesByProduct[item.product.id].revenue += item.price * item.quantity;
      });
    });

    // Ranking de productos
    const productRanking = Object.entries(salesByProduct)
      .map(([id, data]) => ({ id, ...data }))
      .sort((a, b) => b.revenue - a.revenue);

    // Clientes frecuentes
    const customerFrequency: Record<string, { name: string; email: string; orders: number; total: number }> = {};
    orders.forEach(order => {
      if (!order.user) return;
      const key = order.user.id;
      if (!customerFrequency[key]) {
        customerFrequency[key] = {
          name: order.user.name,
          email: order.user.email,
          orders: 0,
          total: 0,
        };
      }
      customerFrequency[key].orders += 1;
      customerFrequency[key].total += order.total;
    });

    const topCustomers = Object.values(customerFrequency)
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    return {
      totalSales,
      totalOrders,
      averageTicket,
      productRanking,
      topCustomers,
    };
  }, [orders]);

  return (
    <div className={styles.dashboard}>
      <h2 className={styles.title}>Dashboard de Negocio</h2>

      {/* Métricas principales */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>💰</div>
          <div className={styles.metricContent}>
            <span className={styles.metricLabel}>Ventas Totales</span>
            <span className={styles.metricValue}>
              ${metrics.totalSales.toLocaleString('es-AR')}
            </span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>📦</div>
          <div className={styles.metricContent}>
            <span className={styles.metricLabel}>Total Pedidos</span>
            <span className={styles.metricValue}>{metrics.totalOrders}</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>🎯</div>
          <div className={styles.metricContent}>
            <span className={styles.metricLabel}>Ticket Promedio</span>
            <span className={styles.metricValue}>
              ${metrics.averageTicket.toLocaleString('es-AR', { maximumFractionDigits: 0 })}
            </span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>📊</div>
          <div className={styles.metricContent}>
            <span className={styles.metricLabel}>Productos Activos</span>
            <span className={styles.metricValue}>{products.length}</span>
          </div>
        </div>
      </div>

      {/* Secciones de análisis */}
      <div className={styles.analysisGrid}>
        {/* Ranking de productos */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>🏆 Ranking de Productos</h3>
          {metrics.productRanking.length === 0 ? (
            <p className={styles.emptyMessage}>No hay ventas registradas</p>
          ) : (
            <div className={styles.rankingList}>
              {metrics.productRanking.slice(0, 5).map((product, index) => (
                <div key={product.id} className={styles.rankingItem}>
                  <div className={styles.rankingPosition}>#{index + 1}</div>
                  <div className={styles.rankingInfo}>
                    <span className={styles.rankingName}>{product.name}</span>
                    <span className={styles.rankingStats}>
                      {product.quantity} unidades • ${product.revenue.toLocaleString('es-AR')}
                    </span>
                  </div>
                  <div className={styles.rankingBar}>
                    <div 
                      className={styles.rankingBarFill}
                      style={{ 
                        width: `${(product.revenue / metrics.productRanking[0].revenue) * 100}%` 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Clientes frecuentes */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>👥 Clientes Frecuentes</h3>
          {metrics.topCustomers.length === 0 ? (
            <p className={styles.emptyMessage}>No hay clientes registrados</p>
          ) : (
            <div className={styles.customerList}>
              {metrics.topCustomers.map((customer, index) => (
                <div key={customer.email} className={styles.customerItem}>
                  <div className={styles.customerAvatar}>
                    {customer.name.charAt(0).toUpperCase()}
                  </div>
                  <div className={styles.customerInfo}>
                    <span className={styles.customerName}>{customer.name}</span>
                    <span className={styles.customerEmail}>{customer.email}</span>
                  </div>
                  <div className={styles.customerStats}>
                    <span className={styles.customerOrders}>{customer.orders} pedidos</span>
                    <span className={styles.customerTotal}>
                      ${customer.total.toLocaleString('es-AR')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Ventas por producto (tabla completa) */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>📈 Ventas por Producto</h3>
        {metrics.productRanking.length === 0 ? (
          <p className={styles.emptyMessage}>No hay ventas registradas</p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Unidades</th>
                  <th>Ingresos</th>
                  <th>% del Total</th>
                </tr>
              </thead>
              <tbody>
                {metrics.productRanking.map((product) => (
                  <tr key={product.id}>
                    <td className={styles.productName}>{product.name}</td>
                    <td>{product.quantity}</td>
                    <td>${product.revenue.toLocaleString('es-AR')}</td>
                    <td>
                      <span className={styles.percentage}>
                        {((product.revenue / metrics.totalSales) * 100).toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
