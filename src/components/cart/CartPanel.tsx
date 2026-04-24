'use client';

import { useCartStore } from '@/store/cartStore';
import styles from './CartPanel.module.scss';

import { useAuth } from '@/context/AuthContext';
import { useOrders } from '@/context/OrderContext';
import { useProducts } from '@/context/ProductContext';
import { useToast } from '@/context/ToastContext';
import { generateOrderMessage, getWhatsAppUrl } from '@/config/whatsapp';
import { useEffect } from 'react';

export default function CartPanel() {
  const {
    items,
    removeItem,
    total,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    setUserId,
  } = useCartStore();

  const { user } = useAuth();
  const { addOrder } = useOrders();
  const { products } = useProducts();
  const toast = useToast();

  // Sincronizar userId con el carrito
  useEffect(() => {
    setUserId(user?.id || null);
  }, [user?.id, setUserId]);

  const handleCheckout = async () => {
    if (!user) {
      toast.error('Debes iniciar sesión para realizar un pedido');
      return;
    }

    // Validar stock antes de confirmar
    for (const item of items) {
      const product = products.find(p => p.id === item.product.id);
      if (!product) {
        toast.error(`Producto ${item.product.name} no encontrado`);
        return;
      }
      if (product.stock < item.quantity) {
        toast.error(`Stock insuficiente para ${item.product.name}. Disponible: ${product.stock}`);
        return;
      }
    }

    const orderData = {
      user,
      items,
      total: total(),
    };

    try {
      // Primero guardar el pedido en la API
      await addOrder(orderData);

      // Solo si el pedido se guardó correctamente, abrir WhatsApp y limpiar carrito
      const message = generateOrderMessage({ ...orderData, createdAt: new Date().toISOString() });
      const whatsappUrl = getWhatsAppUrl(message);
      window.open(whatsappUrl, '_blank');

      clearCart();
      toast.success('Pedido registrado! Se abrirá WhatsApp para confirmar.');
    } catch {
      toast.error('No se pudo registrar el pedido. Intentá de nuevo.');
    }
  };

  const handleIncrease = (productId: string) => {
    try {
      increaseQuantity(productId);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al aumentar cantidad');
    }
  };

  const handleDecrease = (productId: string) => {
    try {
      decreaseQuantity(productId);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al disminuir cantidad');
    }
  };

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        Tu lista de pedido está vacía
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <h3>Lista de Pedido</h3>

      <div className={styles.items}>
        {items.map((item) => (
          <div key={item.product.id} className={styles.item}>
            <div>
              <h4>{item.product.name}</h4>
              <p>
                $
                {(
                  item.price * item.quantity
                ).toLocaleString('es-AR')}
              </p>
            </div>

            <div className={styles.controls}>
              <button
                onClick={() =>
                  handleDecrease(item.product.id)
                }
              >
                −
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  handleIncrease(item.product.id)
                }
              >
                +
              </button>
            </div>

            <button
              className={styles.remove}
              onClick={() => removeItem(item.product.id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <h3>Total: ${total().toLocaleString('es-AR')}</h3>

        <button
          className={styles.whatsapp}
          onClick={handleCheckout}
          title="Enviar pedido por WhatsApp"
        >
          📱 Confirmar por WhatsApp
        </button>

        <button
          className={styles.clear}
          onClick={clearCart}
        >
          Vaciar carrito
        </button>
      </div>
    </div>
  );
}
