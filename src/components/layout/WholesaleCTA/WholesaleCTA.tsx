'use client';

import { useState } from 'react';
import styles from './WholesaleCTA.module.scss';

export default function WholesaleCTA() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const mensaje = `Hola! Quiero solicitar el catálogo mayorista.\n\nNombre: ${formData.nombre}\nEmail: ${formData.email}\nTeléfono: ${formData.telefono}`;
    const whatsappUrl = `https://wa.me/5493512345678?text=${encodeURIComponent(mensaje)}`;
    
    window.open(whatsappUrl, '_blank');
    setFormData({ nombre: '', email: '', telefono: '' });
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2>Solicitá tu Catálogo Mayorista</h2>
          <p>
            Registrate y obtené acceso a nuestro catálogo completo y precios exclusivos.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <input
            type="tel"
            placeholder="Teléfono"
            value={formData.telefono}
            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            required
          />
          <button type="submit" className={styles.submitBtn}>
            SOLICITAR ACCESO →
          </button>
        </form>
      </div>
    </section>
  );
}
