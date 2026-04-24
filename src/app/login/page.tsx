'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import Link from 'next/link';
import styles from './login.module.scss';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const toast = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error('Email y contraseña son requeridos');
      return;
    }

    setLoading(true);
    try {
      const success = await login(email, password);

      if (success) {
        toast.success('Login exitoso!');
        router.push('/');
      } else {
        toast.error('Credenciales incorrectas');
      }
    } catch (error) {
      toast.error('Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>Iniciar Sesión</h1>

        {/* Login con email */}
        <div className={styles.form}>
          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />

          <button 
            onClick={handleLogin}
            disabled={loading}
            className={styles.loginBtn}
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </div>

        <p className={styles.register}>
          ¿No tienes cuenta?{' '}
          <Link href="/registro">Regístrate</Link>
        </p>

        {process.env.NODE_ENV === 'development' && (
          <div className={styles.testUsers}>
            <p>Usuarios de prueba:</p>
            <p>admin@test.com / 1234</p>
            <p>mayorista@test.com / 1234</p>
            <p className={styles.note}>
              Primero ejecuta "Inicializar DB" desde Test API
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
