'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCartStore } from '@/store/cartStore';
import { useTheme } from '@/context/ThemeContext';
import MobileMenu from '../MobileMenu/MobileMenu';
import styles from './Navbar.module.scss';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { wishlist } = useWishlist();
  const items = useCartStore((state) => state.items);
  const { theme, toggleTheme, isAutoMode } = useTheme();
  const router = useRouter();
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const getThemeTitle = () => {
    if (isAutoMode) {
      return `Modo automático (${theme === 'light' ? 'Día' : 'Noche'})`;
    }
    return theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro';
  };

  return (
    <>
      <header className={styles.navbar}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            Aromas Córdoba
          </Link>

          <nav className={styles.nav}>
            <Link href="/">Inicio</Link>
            <Link href="/catalogo">Catálogo</Link>
            <Link href="/ofertas">Ofertas</Link>
            <Link href="/contacto">Contacto</Link>
            {user && (
              <Link href="/mis-pedidos">Mis Pedidos</Link>
            )}
            {(user?.role === 'ADMIN' || user?.role === 'EMPLOYEE') && (
              <Link href="/dashboard">Dashboard</Link>
            )}
          </nav>

          <div className={styles.actions}>
            {/* Theme Toggle */}
            <button
              className={`${styles.iconBtn} ${styles.hideOnMobile} ${isAutoMode ? styles.autoMode : ''}`}
              onClick={toggleTheme}
              title={getThemeTitle()}
            >
              {theme === 'light' ? '🌙' : '☀️'}
              {isAutoMode && <span className={styles.autoIndicator}>●</span>}
            </button>

            {/* Wishlist */}
            <button
              className={`${styles.iconBtn} ${styles.hideOnMobile}`}
              onClick={() => setShowWishlist(!showWishlist)}
              title="Lista de deseos"
            >
              ❤️
              {wishlist.length > 0 && (
                <span className={styles.badge}>{wishlist.length}</span>
              )}
            </button>

            {/* Cart */}
            <button 
              className={styles.iconBtn}
              onClick={() => setShowCart(!showCart)}
              title="Carrito"
            >
              🛒
              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </button>

            {/* User */}
            {user ? (
              <div className={styles.userActions}>
                <span className={styles.userName}>{user.name}</span>
                <button 
                  onClick={handleLogout}
                  className={styles.login}
                  style={{ background: '#ff4444', border: 'none' }}
                >
                  Salir
                </button>
              </div>
            ) : (
              <Link href="/login">
                <button className={styles.login}>Ingresar</button>
              </Link>
            )}

            {/* Mobile Menu Button - Only visible on mobile */}
            <MobileMenu />
          </div>
        </div>

        {/* Mini Cart Dropdown */}
        {showCart && (
          <div className={styles.dropdown}>
            <h3>Carrito ({cartCount} items)</h3>
            {items.length === 0 ? (
              <p className={styles.empty}>Tu carrito está vacío</p>
            ) : (
              <>
                <div className={styles.items}>
                  {items.slice(0, 3).map((item) => (
                    <div key={item.product.id} className={styles.item}>
                      <span>{item.product.name}</span>
                      <span>x{item.quantity}</span>
                    </div>
                  ))}
                </div>
                <Link href="/catalogo" onClick={() => setShowCart(false)}>
                  <button className={styles.viewCart}>Ver carrito completo</button>
                </Link>
              </>
            )}
          </div>
        )}

        {/* Wishlist Dropdown */}
        {showWishlist && (
          <div className={styles.dropdown} style={{ right: '120px' }}>
            <h3>Lista de Deseos ({wishlist.length})</h3>
            {wishlist.length === 0 ? (
              <p className={styles.empty}>No tienes favoritos</p>
            ) : (
              <div className={styles.items}>
                {wishlist.slice(0, 3).map((product) => (
                  <div key={product.id} className={styles.item}>
                    <span>{product.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </header>
    </>
  );
}
