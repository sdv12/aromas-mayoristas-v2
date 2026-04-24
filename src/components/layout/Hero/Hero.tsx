'use client';

import styles from './Hero.module.scss';
import Link from 'next/link';
import { useState } from 'react';

export default function Hero() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    negocio: '',
  });

  const handleSolicitarAcceso = () => {
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const mensaje = `Hola! Quiero solicitar acceso mayorista.\n\nNombre: ${formData.nombre}\nEmail: ${formData.email}\nTeléfono: ${formData.telefono}\nNegocio: ${formData.negocio}`;
    const whatsappUrl = `https://wa.me/5493512345678?text=${encodeURIComponent(mensaje)}`;
    
    window.open(whatsappUrl, '_blank');
    setShowModal(false);
    setFormData({ nombre: '', email: '', telefono: '', negocio: '' });
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={`${styles.container} ${showModal ? styles.hidden : ''}`}>
          <div className={styles.content}>
            <h1>
              Ventas Mayoristas <br />
              de Aromas y Perfumería
            </h1>

            <p>
              Los mejores precios para tu negocio. Productos premium,
              stock permanente y envíos a todo el país.
            </p>

            <div className={styles.actions}>
              <Link href="/catalogo">
                <button className={styles.primary}>
                  Ver Catálogo
                </button>
              </Link>
              <button 
                className={styles.secondary}
                onClick={handleSolicitarAcceso}
              >
                Solicitar Acceso
              </button>
            </div>
          </div>

          <div className={styles.image}>
            <div className={styles.placeholder}>
              Imagen Hero
            </div>
          </div>
        </div>
      </section>

      {showModal && (
        <div className={styles.modal} onClick={() => setShowModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button 
              className={styles.closeBtn}
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>
            
            <h2>Solicitar Acceso Mayorista</h2>
            <p>Completá tus datos y nos contactaremos a la brevedad</p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Nombre completo"
                value={formData.nombre}
                onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
              <input
                type="tel"
                placeholder="Teléfono"
                value={formData.telefono}
                onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Nombre del negocio"
                value={formData.negocio}
                onChange={(e) => setFormData({...formData, negocio: e.target.value})}
                required
              />
              <button type="submit" className={styles.submitBtn}>
                Enviar Solicitud
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
