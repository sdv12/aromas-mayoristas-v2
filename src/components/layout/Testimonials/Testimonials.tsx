import styles from './Testimonials.module.scss';

const testimonials = [
  {
    name: 'María González',
    business: 'Perfumería Bella Vista',
    comment: 'Excelente calidad y precios. Llevo 2 años comprando y siempre cumplen con los tiempos de entrega.',
    rating: 5,
    avatar: '👩',
  },
  {
    name: 'Carlos Rodríguez',
    business: 'Distribuidora El Sol',
    comment: 'Los mejores precios mayoristas que encontré. Muy recomendable para negocios.',
    rating: 5,
    avatar: '👨',
  },
  {
    name: 'Laura Martínez',
    business: 'Aromas del Valle',
    comment: 'Productos de primera calidad. Mis clientes están encantados con los aromas.',
    rating: 5,
    avatar: '👩‍💼',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Lo que dicen nuestros clientes</h2>
        <p className={styles.subtitle}>
          Más de 500 negocios confían en nosotros
        </p>

        <div className={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.rating}>
                {'⭐'.repeat(testimonial.rating)}
              </div>

              <p className={styles.comment}>"{testimonial.comment}"</p>

              <div className={styles.author}>
                <span className={styles.avatar}>{testimonial.avatar}</span>
                <div>
                  <strong>{testimonial.name}</strong>
                  <p>{testimonial.business}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
