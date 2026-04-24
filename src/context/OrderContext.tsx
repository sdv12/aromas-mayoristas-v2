'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Order } from '@/types/order';
import { ordersAPI, productsAPI } from '@/services/api';
import { useAuth } from './AuthContext';

interface OrderContextProps {
  orders: Order[];
  loading: boolean;
  addOrder: (order: Pick<Order, 'user' | 'items' | 'total'>) => Promise<void>;
  refreshOrders: () => Promise<void>;
}

const OrderContext = createContext<
  OrderContextProps | undefined
>(undefined);

export function OrderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // Cargar pedidos desde la API y enriquecer con datos de productos
  const refreshOrders = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const data = await ordersAPI.getAll();
      
      // Obtener todos los productos para enriquecer los pedidos
      const products = await productsAPI.getAll();
      
      // Enriquecer pedidos con información de productos
      const enrichedOrders = data.map((order: any) => ({
        id: order.id,
        userId: order.userId,
        user: order.user,
        total: order.total,
        status: order.status,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
        items: (order.items ?? []).map((item: any) => {
          const product = products.find(p => p.id === (item.productId ?? item.product?.id));
          return {
            product: product ?? item.product ?? {
              id: item.productId ?? '',
              name: 'Producto no encontrado',
              retailPrice: 0,
              wholesalePrice: 0,
              category: '',
              stock: 0
            },
            quantity: item.quantity,
            price: item.price,
          };
        }),
      }));

      setOrders(enrichedOrders);
    } catch (error) {
      console.error('Error al cargar pedidos:', error);
    } finally {
      setLoading(false);
    }
  };

  // Cargar pedidos cuando el usuario cambia
  useEffect(() => {
    if (user) {
      refreshOrders();
    } else {
      setOrders([]);
    }
  }, [user?.id]);

  const addOrder = async (order: Pick<Order, 'user' | 'items' | 'total'>) => {
    try {
      // Preparar items para la API
      const orderItems = order.items.map(item => ({
        productId: item.product.id,
        quantity: item.quantity,
        price: item.price,
      }));

      // Crear pedido en la API
      await ordersAPI.create({
        items: orderItems,
        total: order.total,
      });

      // Actualizar lista de pedidos
      await refreshOrders();
    } catch (error) {
      console.error('Error al crear pedido:', error);
      throw error;
    }
  };

  return (
    <OrderContext.Provider
      value={{ orders, loading, addOrder, refreshOrders }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context)
    throw new Error(
      'useOrders must be used within OrderProvider'
    );
  return context;
}
