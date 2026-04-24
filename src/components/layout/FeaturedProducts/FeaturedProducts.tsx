import ProductCard from '@/components/common/ProductCard';
import { Product } from '@/types/product';
import styles from './FeaturedProducts.module.scss';

const featuredProducts: Product[] = [
  {
    id: '1',
    name: 'Set Difusores Luxury',
    retailPrice: 5000,
    wholesalePrice: 3200,
    category: 'Difusores',
    stock: 50,
    featured: true,
  },
  {
    id: '2',
    name: 'Aceite Esencial Lavanda',
    retailPrice: 4500,
    wholesalePrice: 2000,
    category: 'Esencias',
    stock: 100,
  },
  {
    id: '3',
    name: 'Vela Aromática Tropical',
    retailPrice: 5500,
    wholesalePrice: 3800,
    category: 'Velas',
    stock: 8,
  },
  {
    id: '4',
    name: 'Home Spray Floral',
    retailPrice: 4200,
    wholesalePrice: 2500,
    category: 'Home Spray',
    stock: 60,
  },
];

export default function FeaturedProducts() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Nuestros Productos Destacados</h2>

        <div className={styles.grid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
