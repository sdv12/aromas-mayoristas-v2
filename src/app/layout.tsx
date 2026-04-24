import '@/app/globals.scss';
import { ReactNode } from 'react';
import AppProvider from '@/components/providers/AppProvider';
import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import CartPanel from '@/components/cart/CartPanel';
import ResetButton from '@/components/dev/ResetButton';
import BackendTester from '@/components/dev/BackendTester';

export const metadata = {
  title: 'Aromas Córdoba | Mayoristas',
  description: 'Ventas mayoristas de aromas y perfumería',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AppProvider>
          <Navbar />
          <main>{children}</main>
          <CartPanel />
          <Footer />
          {process.env.NODE_ENV === 'development' && <ResetButton />}
          {process.env.NODE_ENV === 'development' && <BackendTester />}
        </AppProvider>
      </body>
    </html>
  );
}
