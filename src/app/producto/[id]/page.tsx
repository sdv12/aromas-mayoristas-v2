'use client';

import { useProducts } from '@/context/ProductContext';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCartStore } from '@/store/cartStore';
import { useToast } from '@/context/ToastContext';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/Button/Button';
import styles from './producto.module.scss';

export default function ProductoDetallePage() {
  const params = useParams();
  const router = useRouter();
  const { products } = useProducts();
  const { user } = useAuth();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const addItem = useCartStore((state) => state.addItem);
  const toast = useToast();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = products.find(p => p.id === params.id);

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h1>Producto no encontrado</h1>
        <Button onClick={() => router.push('/catalogo')}>
          Volver al catálogo
        </Button>
      </div>
    );
  }

  const price = user?.role === 'WHOLESALE' ? product.wholesalePrice : product.retailPrice;
  const inWishlist = isInWishlist(product.id);
  const images = product.images || [product.image || '/placeholder-product.jpg'];

  const handleAddToCart = () => {
    if (product.stock < quantity) {
      toast.error('Stock insuficiente');
      return;
    }

    try {
      for (let i = 0; i < quantity; i++) {
        addItem(product, price);
      }
      toast.success(`${quantity} ${quantity === 1 ? 'producto agregado' : 'productos agregados'} al carrito`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al agregar al carrito');
    }
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast.info('Eliminado de favoritos');
    } else {
      addToWishlist(product);
      toast.success('Agregado a favoritos');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.back()}>
          ← Volver
        </button>

        <div className={styles.content}>
          {/* Galería de imágenes */}
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
              <img src={images[selectedImage]} alt={product.name} />
              {product.stock === 0 && (
                <div className={styles.outOfStock}>Sin Stock</div>
              )}
            </div>
            {images.length > 1 && (
              <div className={styles.thumbnails}>
                {images.map((img, index) => (
                  <button
                    key={index}
                    className={`${styles.thumbnail} ${selectedImage === index ? styles.active : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={img} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información del producto */}
          <div className={styles.info}>
            <div className={styles.header}>
              <div>
                <span className={styles.category}>{product.category}</span>
                <h1 className={styles.title}>{product.name}</h1>
              </div>
              <button 
                className={styles.wishlistBtn}
                onClick={handleWishlistToggle}
              >
                {inWishlist ? '❤️' : '🤍'}
              </button>
            </div>

            <div className={styles.price}>
              <span className={styles.priceValue}>
                ${price.toLocaleString('es-AR')}
              </span>
              {user?.role === 'WHOLESALE' && (
                <span className={styles.priceLabel}>Precio mayorista</span>
              )}
            </div>

            {product.description && (
              <div className={styles.description}>
                <h3>Descripción</h3>
                <p>{product.description}</p>
              </div>
            )}

            <div className={styles.stock}>
              <span className={styles.stockLabel}>Stock disponible:</span>
              <span className={`${styles.stockValue} ${product.stock < 10 ? styles.lowStock : ''}`}>
                {product.stock} unidades
              </span>
            </div>

            <div className={styles.actions}>
              <div className={styles.quantitySelector}>
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>

              <Button 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                style={{ flex: 1 }}
              >
                {product.stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
              </Button>
            </div>

            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Envío a todo el país</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Garantía de calidad</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Pago seguro</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
