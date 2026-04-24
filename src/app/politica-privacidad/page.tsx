import styles from './legal.module.scss';

export default function PoliticaPrivacidadPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>Política de Privacidad</h1>
        <p className={styles.date}>Última actualización: {new Date().toLocaleDateString('es-AR')}</p>

        <section>
          <h2>1. Información que Recopilamos</h2>
          <p>
            En Aromas Córdoba recopilamos información personal que usted nos proporciona directamente, 
            incluyendo nombre, dirección de correo electrónico, número de teléfono y datos de facturación.
          </p>
        </section>

        <section>
          <h2>2. Uso de la Información</h2>
          <p>
            Utilizamos la información recopilada para:
          </p>
          <ul>
            <li>Procesar y gestionar sus pedidos</li>
            <li>Comunicarnos con usted sobre productos y servicios</li>
            <li>Mejorar nuestros servicios y experiencia de usuario</li>
            <li>Cumplir con obligaciones legales</li>
          </ul>
        </section>

        <section>
          <h2>3. Protección de Datos</h2>
          <p>
            Implementamos medidas de seguridad técnicas y organizativas para proteger sus datos personales 
            contra acceso no autorizado, pérdida o alteración.
          </p>
        </section>

        <section>
          <h2>4. Compartir Información</h2>
          <p>
            No vendemos ni compartimos su información personal con terceros, excepto cuando sea necesario 
            para procesar pedidos o cumplir con requisitos legales.
          </p>
        </section>

        <section>
          <h2>5. Sus Derechos</h2>
          <p>
            Usted tiene derecho a acceder, rectificar o eliminar sus datos personales. Para ejercer estos 
            derechos, contáctenos a través de ventas@aromascordoba.com
          </p>
        </section>

        <section>
          <h2>6. Cookies</h2>
          <p>
            Utilizamos cookies para mejorar su experiencia de navegación. Puede configurar su navegador 
            para rechazar cookies, aunque esto puede afectar la funcionalidad del sitio.
          </p>
        </section>

        <section>
          <h2>7. Contacto</h2>
          <p>
            Si tiene preguntas sobre esta política de privacidad, contáctenos en:
          </p>
          <p>Email: ventas@aromascordoba.com</p>
          <p>Teléfono: +54 9 351 234-5678</p>
        </section>
      </div>
    </div>
  );
}
