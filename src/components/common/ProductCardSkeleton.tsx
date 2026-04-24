import Skeleton from '@/components/ui/Skeleton/Skeleton';
import styles from './ProductCard.module.scss';

export default function ProductCardSkeleton() {
  return (
    <div className={styles.card}>
      <Skeleton height={160} variant="rectangular" />
      <div style={{ marginTop: '16px' }}>
        <Skeleton height={16} width="80%" />
      </div>
      <div style={{ marginTop: '8px' }}>
        <Skeleton height={20} width="40%" />
      </div>
      <div style={{ marginTop: '12px' }}>
        <Skeleton height={36} variant="rectangular" />
      </div>
    </div>
  );
}
