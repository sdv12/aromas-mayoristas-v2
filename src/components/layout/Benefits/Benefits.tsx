import styles from './Benefits.module.scss';

const benefits = [
  {
    title: 'Precios Exclusivos',
    description: 'Condiciones especiales para compras mayoristas.',
    icon: '💰',
  },
  {
    title: 'Envíos a Todo el País',
    description: 'Despachamos rápido y seguro a cualquier provincia.',
    icon: '🚚',
  },
  {
    title: 'Compra Segura',
    description: 'Proceso simple, claro y confiable.',
    icon: '🛡️',
  },
];

export default function Benefits() {
  return (
    <section className={styles.benefits}>
      <div className={styles.container}>
        {benefits.map((benefit) => (
          <div key={benefit.title} className={styles.card}>
            <div className={styles.icon}>{benefit.icon}</div>
            <h3 className={styles.title}>{benefit.title}</h3>
            <p className={styles.description}>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
