'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Product } from '@/types/product';
import { productsAPI } from '@/services/api';
import { useAuth } from './AuthContext';

interface ProductContextProps {
  products: Product[];
  loading: boolean;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  refreshProducts: () => Promise<void>;
}

const ProductContext = createContext<
  ProductContextProps | undefined
>(undefined);

export function ProductProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Cargar productos desde la API
  const refreshProducts = async () => {
    try {
      setLoading(true);
      const data = await productsAPI.getAll();
      setProducts(data);
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setLoading(false);
    }
  };

  // Cargar productos al montar
  useEffect(() => {
    refreshProducts();
  }, []);

  const addProduct = async (product: Omit<Product, 'id'>) => {
    try {
      const newProduct = await productsAPI.create({
        name: product.name,
        description: product.description,
        retailPrice: product.retailPrice,
        wholesalePrice: product.wholesalePrice,
        category: product.category,
        stock: product.stock,
        images: product.images,
      });
      setProducts((prev) => [...prev, newProduct]);
    } catch (error) {
      console.error('Error al crear producto:', error);
      throw error;
    }
  };

  const updateProduct = async (product: Product) => {
    try {
      const updated = await productsAPI.update(product.id, {
        name: product.name,
        description: product.description,
        retailPrice: product.retailPrice,
        wholesalePrice: product.wholesalePrice,
        category: product.category,
        stock: product.stock,
        images: product.images,
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    } catch (error) {
      console.error('Error al actualizar producto:', error);
      throw error;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await productsAPI.delete(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      throw error;
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
        refreshProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  const { user } = useAuth();

  if (!context)
    throw new Error(
      'useProducts must be used within ProductProvider'
    );

  // Validación de permisos para operaciones de escritura
  const validateAdmin = () => {
    if (user?.role !== 'ADMIN') {
      throw new Error('Solo los administradores pueden realizar esta acción');
    }
  };

  return {
    products: context.products,
    loading: context.loading,
    refreshProducts: context.refreshProducts,
    addProduct: async (product: Omit<Product, 'id'>) => {
      validateAdmin();
      await context.addProduct(product);
    },
    updateProduct: async (product: Product) => {
      validateAdmin();
      await context.updateProduct(product);
    },
    deleteProduct: async (id: string) => {
      validateAdmin();
      await context.deleteProduct(id);
    },
  };
}
