'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button/Button';
import { useToast } from '@/context/ToastContext';
import styles from './BackendTester.module.scss';

/**
 * Componente para probar el backend
 * SOLO PARA DESARROLLO - Eliminar en producción
 */

export default function BackendTester() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const toast = useToast();

  const testSeed = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      setResult(data);
      toast.success('Base de datos inicializada!');
    } catch (error) {
      toast.error('Error al inicializar DB');
      setResult({ error: String(error) });
    } finally {
      setLoading(false);
    }
  };

  const testLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'admin@test.com',
          password: '1234',
        }),
      });
      const data = await res.json();
      setResult(data);
      if (data.token) {
        localStorage.setItem('api_token', data.token);
        toast.success('Login exitoso! Token guardado');
      }
    } catch (error) {
      toast.error('Error en login');
      setResult({ error: String(error) });
    } finally {
      setLoading(false);
    }
  };

  const testProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setResult(data);
      toast.success(`${data.products?.length || 0} productos obtenidos`);
    } catch (error) {
      toast.error('Error al obtener productos');
      setResult({ error: String(error) });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '70px',
          left: '20px',
          zIndex: 999,
          padding: '8px 12px',
          background: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '0.85rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        }}
      >
        🧪 Test API
      </button>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>🧪 Backend Tester</h3>
        <button onClick={() => setIsOpen(false)} className={styles.close}>
          ✕
        </button>
      </div>

      <div className={styles.actions}>
        <Button onClick={testSeed} loading={loading} size="small" style={{ width: '100%' }}>
          1. Inicializar DB
        </Button>
        <Button onClick={testLogin} loading={loading} size="small" variant="secondary" style={{ width: '100%' }}>
          2. Login (admin)
        </Button>
        <Button onClick={testProducts} loading={loading} size="small" variant="secondary" style={{ width: '100%' }}>
          3. Listar Productos
        </Button>
      </div>

      {result && (
        <div className={styles.result}>
          <h4>Resultado:</h4>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      <div className={styles.info}>
        <p>💡 Orden recomendado:</p>
        <ol>
          <li>Inicializar DB (crea usuarios y productos)</li>
          <li>Login (obtiene token)</li>
          <li>Probar endpoints</li>
        </ol>
      </div>
    </div>
  );
}
