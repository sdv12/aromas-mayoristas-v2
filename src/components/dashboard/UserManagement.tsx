'use client';

import { useState } from 'react';
import { users as mockUsers } from '@/services/users.mock';
import { useToast } from '@/context/ToastContext';
import Button from '@/components/ui/Button/Button';
import ConfirmDialog from '@/components/ui/ConfirmDialog/ConfirmDialog';
import styles from './UserManagement.module.scss';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'EMPLOYEE' | 'WHOLESALE' | 'RETAIL';
}

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(
    mockUsers.map(({ password, ...user }) => user)
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'RETAIL' as User['role'],
  });
  const toast = useToast();

  const handleCreate = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.warning('Nombre y email son requeridos');
      return;
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      ...formData,
    };

    setUsers([...users, newUser]);
    toast.success('Usuario creado exitosamente');
    resetForm();
  };

  const handleEdit = (user: User) => {
    setEditingId(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
    });
  };

  const handleUpdate = () => {
    if (!editingId) return;

    setUsers(users.map(u => 
      u.id === editingId 
        ? { ...u, ...formData }
        : u
    ));

    toast.success('Usuario actualizado exitosamente');
    resetForm();
  };

  const handleDelete = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
    toast.success('Usuario eliminado');
    setDeleteConfirm(null);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', role: 'RETAIL' });
    setEditingId(null);
  };

  const getRoleBadge = (role: string) => {
    const badges = {
      ADMIN: { label: 'Admin', color: '#ef4444' },
      EMPLOYEE: { label: 'Empleado', color: '#3b82f6' },
      WHOLESALE: { label: 'Mayorista', color: '#10b981' },
      RETAIL: { label: 'Minorista', color: '#6b7280' },
    };
    return badges[role as keyof typeof badges] || badges.RETAIL;
  };

  return (
    <div className={styles.container}>
      <h2>Gestión de Usuarios</h2>

      <div className={styles.form}>
        <h3>{editingId ? 'Editar Usuario' : 'Crear Usuario'}</h3>
        
        <div className={styles.formGrid}>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Nombre completo"
          />

          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Email"
          />

          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value as User['role'] })}
          >
            <option value="RETAIL">Minorista</option>
            <option value="WHOLESALE">Mayorista</option>
            <option value="EMPLOYEE">Empleado</option>
            <option value="ADMIN">Administrador</option>
          </select>

          <div className={styles.formActions}>
            {editingId ? (
              <>
                <Button onClick={handleUpdate} style={{ flex: 1 }}>
                  Actualizar
                </Button>
                <Button variant="ghost" onClick={resetForm}>
                  Cancelar
                </Button>
              </>
            ) : (
              <Button onClick={handleCreate} style={{ flex: 1 }}>
                Crear usuario
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className={styles.userList}>
        <h3>Usuarios ({users.length})</h3>
        <div className={styles.users}>
          {users.map((user) => {
            const badge = getRoleBadge(user.role);
            return (
              <div key={user.id} className={styles.userCard}>
                <div className={styles.userInfo}>
                  <div className={styles.userDetails}>
                    <h4>{user.name}</h4>
                    <p>{user.email}</p>
                  </div>
                  <span 
                    className={styles.roleBadge}
                    style={{ backgroundColor: badge.color }}
                  >
                    {badge.label}
                  </span>
                </div>
                <div className={styles.userActions}>
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() => handleEdit(user)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="danger"
                    size="small"
                    onClick={() => setDeleteConfirm(user.id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {deleteConfirm && (
        <ConfirmDialog
          title="Eliminar Usuario"
          message="¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer."
          confirmText="Eliminar"
          cancelText="Cancelar"
          type="danger"
          onConfirm={() => handleDelete(deleteConfirm)}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
}
