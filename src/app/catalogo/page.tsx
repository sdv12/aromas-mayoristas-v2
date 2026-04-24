'use client';

import { useAuth } from '@/context/AuthContext';
import ProductCard from '@/components/common/ProductCard';
import { useProducts } from '@/context/ProductContext';
import { categories } from '@/constants/categories';
import { useCatalog } from '@/hooks/useCatalog';
import styles from './CatalogPage.module.scss';
import Link from 'next/link';

export default function CatalogPage() {
  const { user } = useAuth();
  const { products } = useProducts();

  const {
    search,
    setSearch,
    category,
    setCategory,
    filtered,
    totalResults,
    page,
    setPage,
    totalPages,
  } = useCatalog(products);

  return (
    <section className={styles.page}>
      <h1>Catálogo {user ? 'Mayorista' : 'General'}</h1>

      {!user && (
        <div style={{ marginBottom: 20, padding: 10, background: '#f5f5f5', borderRadius: 8 }}>
          <p>
            Estás viendo precios minoristas.{' '}
            <Link href="/login" style={{ color: 'blue', fontWeight: 'bold' }}>
              Inicia sesión
            </Link>{' '}
            para ver precios mayoristas.
          </p>
        </div>
      )}

      <div className={styles.filters}>
        <input
          placeholder="Buscar producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        {totalResults} {totalResults === 1 ? 'producto encontrado' : 'productos encontrados'}
      </p>

      <div className={styles.grid}>
        {filtered.length === 0 ? (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
            No se encontraron productos con ese filtro.
          </p>
        ) : (
          filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            ← Anterior
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`${styles.pageBtn} ${p === page ? styles.activePage : ''}`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}

          <button
            className={styles.pageBtn}
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
          >
            Siguiente →
          </button>
        </div>
      )}
    </section>
  );
}
