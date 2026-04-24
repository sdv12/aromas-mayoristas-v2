'use client';

import { useProducts } from '@/context/ProductContext';
import ProductCard from '@/components/common/ProductCard';
import styles from './ofertas.module.scss';

export default function OfertasPage() {
  const { products } = useProducts();

  // Productos con descuento (ejemplo: los que tienen mayor diferencia entre retail y wholesale)
  const ofertas = products
    .map(p => ({
      ...p,
      descuento: Math.round(((p.retailPrice - p.wholesalePrice) / p.retailPrice) * 100)
    }))
    .filter(p => p.descuento > 30)
    .sort((a, b) => b.descuento - a.descuento);

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <h1>🔥 Ofertas Especiales</h1>
        <p>Aprovechá los mejores descuentos en productos seleccionados</p>
      </div>

      {ofertas.length === 0 ? (
        <div className={styles.empty}>
          <p>No hay ofertas disponibles en este momento.</p>
          <p>¡Volvé pronto para ver las novedades!</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {ofertas.map((product) => (
            <div key={product.id} className={styles.offerCard}>
              <span className={styles.badge}>-{product.descuento}%</span>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
