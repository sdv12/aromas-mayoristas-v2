'use client';

import { ReactNode } from 'react';
import SessionProviderWrapper from '@/components/providers/SessionProviderWrapper';
import { AuthProvider } from '@/context/AuthContext';
import { ProductProvider } from '@/context/ProductContext';
import { OrderProvider } from '@/context/OrderContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';

export default function AppProvider({ children }: { children: ReactNode }) {
  return (
    <SessionProviderWrapper>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <ProductProvider>
              <OrderProvider>
                <WishlistProvider>
                  {children}
                </WishlistProvider>
              </OrderProvider>
            </ProductProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </SessionProviderWrapper>
  );
}
