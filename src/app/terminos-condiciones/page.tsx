import styles from '../politica-privacidad/legal.module.scss';

export default function TerminosCondicionesPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>Términos y Condiciones</h1>
        <p className={styles.date}>Última actualización: {new Date().toLocaleDateString('es-AR')}</p>

        <section>
          <h2>1. Aceptación de Términos</h2>
          <p>
            Al acceder y utilizar este sitio web, usted acepta estar sujeto a estos términos y condiciones. 
            Si no está de acuerdo, no utilice nuestros servicios.
          </p>
        </section>

        <section>
          <h2>2. Ventas Mayoristas</h2>
          <p>
            Nuestros servicios están dirigidos exclusivamente a clientes mayoristas. Los precios y condiciones 
            pueden variar según el volumen de compra y la frecuencia.
          </p>
        </section>

        <section>
          <h2>3. Registro de Cuenta</h2>
          <p>
            Para acceder a precios mayoristas, debe registrarse y proporcionar información precisa y completa. 
            Es su responsabilidad mantener la confidencialidad de sus credenciales.
          </p>
        </section>

        <section>
          <h2>4. Pedidos y Pagos</h2>
          <ul>
            <li>Todos los pedidos están sujetos a disponibilidad de stock</li>
            <li>Los precios pueden cambiar sin previo aviso</li>
            <li>Aceptamos múltiples métodos de pago</li>
            <li>Los pedidos se procesan una vez confirmado el pago</li>
          </ul>
        </section>

        <section>
          <h2>5. Envíos y Entregas</h2>
          <p>
            Realizamos envíos a todo el país. Los tiempos de entrega varían según la ubicación. 
            Los costos de envío se calculan según el peso y destino del pedido.
          </p>
        </section>

        <section>
          <h2>6. Devoluciones y Cambios</h2>
          <p>
            Aceptamos devoluciones de productos defectuosos o dañados dentro de los 7 días posteriores 
            a la recepción. El producto debe estar en su empaque original y sin uso.
          </p>
        </section>

        <section>
          <h2>7. Propiedad Intelectual</h2>
          <p>
            Todo el contenido de este sitio, incluyendo textos, imágenes y logotipos, es propiedad de 
            Aromas Córdoba y está protegido por leyes de propiedad intelectual.
          </p>
        </section>

        <section>
          <h2>8. Limitación de Responsabilidad</h2>
          <p>
            No nos hacemos responsables por daños indirectos, incidentales o consecuentes derivados 
            del uso de nuestros productos o servicios.
          </p>
        </section>

        <section>
          <h2>9. Modificaciones</h2>
          <p>
            Nos reservamos el derecho de modificar estos términos en cualquier momento. 
            Las modificaciones entrarán en vigor inmediatamente después de su publicación.
          </p>
        </section>

        <section>
          <h2>10. Contacto</h2>
          <p>
            Para consultas sobre estos términos, contáctenos en:
          </p>
          <p>Email: ventas@aromascordoba.com</p>
          <p>Teléfono: +54 9 351 234-5678</p>
        </section>
      </div>
    </div>
  );
}
