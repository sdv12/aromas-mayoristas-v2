'use client';

import { useOrders } from '@/context/OrderContext';

export default function EmployeeDashboard() {
  const { orders } = useOrders();

  return (
    <div style={{ padding: 20 }}>
      <h2>Pedidos recibidos</h2>
      {orders.length === 0 ? (
        <p>No hay pedidos registrados.</p>
      ) : (
        <div style={{ display: 'grid', gap: 16 }}>
          {orders.map((o) => (
            <div 
              key={o.id} 
              style={{ 
                border: '1px solid #ddd', 
                padding: 16, 
                borderRadius: 8 
              }}
            >
              <div style={{ fontWeight: 'bold' }}>
                {new Date(o.createdAt).toLocaleString()}
              </div>
              <div>Cliente: {o.user?.name ?? 'Desconocido'} ({o.user?.email ?? ''})</div>
              <div>Total: ${o.total.toLocaleString('es-AR')}</div>
              <div style={{ marginTop: 8, fontSize: '0.9em' }}>
                {o.items.length} productos
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
