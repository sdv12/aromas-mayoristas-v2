'use client';

import { useAuth } from '@/context/AuthContext';
import RequireRole from '@/components/auth/RequireRole';

import AdminDashboard from '@/components/dashboard/AdminDashboard';
import EmployeeDashboard from '@/components/dashboard/EmployeeDashboard';
import BusinessDashboard from '@/components/dashboard/BusinessDashboard';
import UserManagement from '@/components/dashboard/UserManagement';
import OrderManagement from '@/components/dashboard/OrderManagement';

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  const dashboards = {
    ADMIN: (
      <RequireRole allowedRoles={['ADMIN']}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <BusinessDashboard />
          <OrderManagement />
          <AdminDashboard />
          <UserManagement />
        </div>
      </RequireRole>
    ),
    EMPLOYEE: (
      <RequireRole allowedRoles={['EMPLOYEE', 'ADMIN']}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <BusinessDashboard />
          <OrderManagement />
          <EmployeeDashboard />
        </div>
      </RequireRole>
    ),
    WHOLESALE: (
      <div style={{ padding: 40 }}>
        <h1>Panel Mayorista</h1>
        <p>Bienvenido, {user.name}. Tienes acceso a precios mayoristas.</p>
      </div>
    ),
    RETAIL: (
      <div style={{ padding: 40 }}>
        <h1>Panel Minorista</h1>
        <p>Bienvenido, {user.name}. Gracias por tu compra.</p>
      </div>
    ),
  };

  return dashboards[user.role] || (
    <div style={{ padding: 40 }}>
      <h1>Rol no reconocido</h1>
    </div>
  );
}
