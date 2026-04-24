import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem } from '@/types/cart';
import { Product } from '@/types/product';

interface CartState {
  items: CartItem[];
  userId: string | null;
  addItem: (product: Product, price: number) => void;
  removeItem: (productId: string) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  clearCart: () => void;
  setUserId: (userId: string | null) => void;
  total: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      userId: null,

      setUserId: (userId) => {
        const currentUserId = get().userId;
        
        // Si cambia el usuario, limpiar el carrito
        if (currentUserId !== userId) {
          set({ userId, items: [] });
        }
      },

      addItem: (product, price) => {
        const items = get().items;
        const existing = items.find(
          (item) => item.product.id === product.id
        );

        // Validar stock disponible
        if (existing) {
          const newQuantity = existing.quantity + 1;
          if (newQuantity > product.stock) {
            throw new Error(`Stock insuficiente. Disponible: ${product.stock}`);
          }
          set({
            items: items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: newQuantity, price: price }
                : item
            ),
          });
        } else {
          if (product.stock < 1) {
            throw new Error('Producto sin stock');
          }
          set({
            items: [...items, { product, quantity: 1, price }],
          });
        }
      },

      removeItem: (productId) =>
        set({
          items: get().items.filter(
            (item) => item.product.id !== productId
          ),
        }),

      increaseQuantity: (productId) => {
        const items = get().items;
        const item = items.find(i => i.product.id === productId);
        
        if (item && item.quantity + 1 > item.product.stock) {
          throw new Error(`Stock insuficiente. Disponible: ${item.product.stock}`);
        }

        set({
          items: items.map((item) =>
            item.product.id === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        });
      },

      decreaseQuantity: (productId) => {
        set({
          items: get().items
            .map((item) =>
              item.product.id === productId
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0),
        });
      },

      clearCart: () => set({ items: [] }),

      total: () =>
        get().items.reduce(
          (sum, item) =>
            sum + item.price * item.quantity,
          0
        ),
    }),
    {
      name: 'mayorista-cart-storage',
    }
  )
);
