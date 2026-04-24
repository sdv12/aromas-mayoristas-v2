'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useOrders } from '@/context/OrderContext';
import { useWishlist } from '@/context/WishlistContext';
import styles from './MobileMenu.module.scss';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { orders } = useOrders();
  const { wishlist } = useWishlist();

  // Cerrar menú al cambiar de ruta
  useEffect(() => {
    setIsOpen(false);
  }, []);

  // Prevenir scroll cuando el menú está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Botón hamburguesa */}
      <button
        className={`${styles.hamburger} ${isOpen ? styles.open : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menú"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div 
          className={styles.backdrop} 
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Menú lateral */}
      <div className={`${styles.menu} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h2>Aromas Mayorista</h2>
          <button
            className={styles.closeBtn}
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar menú"
          >
            ✕
          </button>
        </div>

        {/* Usuario info */}
        {user && (
          <div className={styles.userInfo}>
            <div className={styles.avatar}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className={styles.userDetails}>
              <p className={styles.userName}>{user.name}</p>
              <p className={styles.userEmail}>{user.email}</p>
            </div>
          </div>
        )}

        {/* Navegación */}
        <nav className={styles.nav}>
          <Link href="/" onClick={handleLinkClick}>
            <span className={styles.icon}>🏠</span>
            Inicio
          </Link>
          <Link href="/catalogo" onClick={handleLinkClick}>
            <span className={styles.icon}>📦</span>
            Catálogo
          </Link>
          <Link href="/ofertas" onClick={handleLinkClick}>
            <span className={styles.icon}>🔥</span>
            Ofertas
          </Link>
          <Link href="/contacto" onClick={handleLinkClick}>
            <span className={styles.icon}>📞</span>
            Contacto
          </Link>

          {user && (
            <>
              <Link href="/mis-pedidos" onClick={handleLinkClick}>
                <span className={styles.icon}>📋</span>
                Mis Pedidos
                {orders.length > 0 && (
                  <span className={styles.badge}>{orders.length}</span>
                )}
              </Link>
              {(user.role === 'ADMIN' || user.role === 'EMPLOYEE') && (
                <Link href="/dashboard" onClick={handleLinkClick}>
                  <span className={styles.icon}>⚙️</span>
                  Dashboard
                </Link>
              )}
            </>
          )}
        </nav>

        {/* Acciones rápidas */}
        <div className={styles.quickActions}>
          <button
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label="Cambiar tema"
          >
            <span className={styles.icon}>{theme === 'light' ? '🌙' : '☀️'}</span>
            {theme === 'light' ? 'Modo Oscuro' : 'Modo Claro'}
          </button>

          {user && (
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.icon}>❤️</span>
                <span>{wishlist.length} Favoritos</span>
              </div>
            </div>
          )}
        </div>

        {/* Auth buttons */}
        <div className={styles.authSection}>
          {user ? (
            <button
              className={styles.logoutBtn}
              onClick={() => {
                logout();
                setIsOpen(false);
              }}
            >
              <span className={styles.icon}>🚪</span>
              Cerrar Sesión
            </button>
          ) : (
            <>
              <Link href="/login" onClick={handleLinkClick}>
                <button className={styles.loginBtn}>
                  Iniciar Sesión
                </button>
              </Link>
              <Link href="/registro" onClick={handleLinkClick}>
                <button className={styles.registerBtn}>
                  Registrarse
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}
