'use client';

import { useState } from 'react';
import styles from './contacto.module.scss';

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Crear mensaje para WhatsApp
    const mensaje = `Hola! Mi nombre es ${formData.nombre}.\n\nEmail: ${formData.email}\nTeléfono: ${formData.telefono}\n\nMensaje: ${formData.mensaje}`;
    const whatsappUrl = `https://wa.me/5493512345678?text=${encodeURIComponent(mensaje)}`;
    
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className={styles.page}>
      <div className={styles.container}>
        <div className={styles.info}>
          <h1>Contactanos</h1>
          <p>Estamos para ayudarte. Envianos tu consulta y te responderemos a la brevedad.</p>

          <div className={styles.contactInfo}>
            <div className={styles.item}>
              <span className={styles.icon}>📍</span>
              <div>
                <strong>Dirección</strong>
                <p>Córdoba Capital, Argentina</p>
              </div>
            </div>

            <div className={styles.item}>
              <span className={styles.icon}>📞</span>
              <div>
                <strong>Teléfono</strong>
                <p>+54 9 351 234-5678</p>
              </div>
            </div>

            <div className={styles.item}>
              <span className={styles.icon}>✉️</span>
              <div>
                <strong>Email</strong>
                <p>ventas@aromascordoba.com</p>
              </div>
            </div>

            <div className={styles.item}>
              <span className={styles.icon}>⏰</span>
              <div>
                <strong>Horarios</strong>
                <p>Lun a Vie: 9:00 - 18:00hs</p>
              </div>
            </div>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <h2>Envianos un mensaje</h2>

          <input
            type="text"
            name="nombre"
            placeholder="Tu nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Tu email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="telefono"
            placeholder="Tu teléfono"
            value={formData.telefono}
            onChange={handleChange}
            required
          />

          <textarea
            name="mensaje"
            placeholder="Tu mensaje"
            rows={5}
            value={formData.mensaje}
            onChange={handleChange}
            required
          />

          <button type="submit" className={styles.submitBtn}>
            Enviar por WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
