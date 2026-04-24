'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { AuthUser } from '@/types/auth';
import { authAPI } from '@/services/api';

interface AuthContextProps {
  user: AuthUser | null;
  isLoading: boolean;
  login: (
    email: string,
    password: string
  ) => Promise<boolean>;
  logout: () => void;
}

const STORAGE_KEY = 'mayorista_user';

const AuthContext = createContext<
  AuthContextProps | undefined
>(undefined);

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] =
    useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 🔄 Hidratar usuario desde localStorage
  useEffect(() => {
    const stored =
      localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const login = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    try {
      // Llamar a la API
      const response = await authAPI.login({ email, password });
      
      // Guardar usuario (sin password)
      const safeUser: AuthUser = {
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        role: response.user.role as any,
      };

      setUser(safeUser);
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(safeUser)
      );

      return true;
    } catch (error) {
      console.error('Error en login:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
    authAPI.logout(); // Limpiar token
    
    // Limpiar carrito al hacer logout
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mayorista-cart-storage');
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within AuthProvider'
    );
  }

  return context;
}
