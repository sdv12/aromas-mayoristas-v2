'use client';

import styles from './ProductBadge.module.scss';

export type BadgeType = 'new' | 'sale' | 'lowStock' | 'outOfStock' | 'featured';

interface ProductBadgeProps {
  type: BadgeType;
  value?: string | number;
}

export default function ProductBadge({ type, value }: ProductBadgeProps) {
  const badges = {
    new: {
      label: 'NUEVO',
      icon: '✨',
      className: styles.new,
    },
    sale: {
      label: value ? `-${value}%` : 'OFERTA',
      icon: '🔥',
      className: styles.sale,
    },
    lowStock: {
      label: 'ÚLTIMAS UNIDADES',
      icon: '⚡',
      className: styles.lowStock,
    },
    outOfStock: {
      label: 'AGOTADO',
      icon: '❌',
      className: styles.outOfStock,
    },
    featured: {
      label: 'DESTACADO',
      icon: '⭐',
      className: styles.featured,
    },
  };

  const badge = badges[type];

  return (
    <div className={`${styles.badge} ${badge.className}`}>
      <span className={styles.icon}>{badge.icon}</span>
      <span className={styles.label}>{badge.label}</span>
    </div>
  );
}
