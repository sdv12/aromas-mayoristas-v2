'use client';

import styles from './ProductCard.module.scss';
import { useCartStore } from '@/store/cartStore';
import { Product } from '@/types/product';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProductBadge from './ProductBadge';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const setUserId = useCartStore((state) => state.setUserId);
  const { user } = useAuth();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const toast = useToast();

  // Sincronizar userId con el carrito
  useEffect(() => {
    setUserId(user?.id || null);
  }, [user?.id, setUserId]);

  const price =
    user?.role === 'WHOLESALE'
      ? product.wholesalePrice
      : product.retailPrice;

  const inWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast.info('Eliminado de favoritos');
    } else {
      addToWishlist(product);
      toast.success('Agregado a favoritos');
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock > 0) {
      try {
        addItem(product, price);
        toast.success('Producto agregado al carrito');
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Error al agregar al carrito');
      }
    } else {
      toast.error('Producto sin stock');
    }
  };

  const handleCardClick = () => {
    router.push(`/producto/${product.id}`);
  };

  return (
    <div className={styles.card} onClick={handleCardClick}>
      {/* Badges */}
      {product.stock === 0 && <ProductBadge type="outOfStock" />}
      {product.stock > 0 && product.stock <= 10 && <ProductBadge type="lowStock" />}
      {product.featured && product.stock > 10 && <ProductBadge type="featured" />}
      {product.discount && product.stock > 0 && <ProductBadge type="sale" value={product.discount} />}

      <button 
        className={styles.wishlistBtn}
        onClick={handleWishlistToggle}
        title={inWishlist ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      >
        {inWishlist ? '❤️' : '🤍'}
      </button>

      <div className={styles.image}>
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          'Imagen'
        )}
      </div>

      <h3 className={styles.name}>{product.name}</h3>

      <span className={styles.price}>
        ${price.toLocaleString('es-AR')}
      </span>

      {product.stock !== undefined && (
        <span className={styles.stock}>
          {product.stock > 0 ? `Stock: ${product.stock}` : 'Sin stock'}
        </span>
      )}

      <button
        className={styles.button}
        onClick={handleAddToCart}
        disabled={product.stock === 0}
      >
        {product.stock === 0 ? 'Sin stock' : 'Añadir al carrito'}
      </button>
    </div>
  );
}
