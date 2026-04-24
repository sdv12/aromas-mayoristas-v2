import { Suspense } from 'react';
import Benefits from '@/components/layout/Benefits/Benefits';
import FeaturedProducts from '@/components/layout/FeaturedProducts/FeaturedProducts';
import Hero from '@/components/layout/Hero/Hero';
import Testimonials from '@/components/layout/Testimonials/Testimonials';
import WholesaleCTA from '@/components/layout/WholesaleCTA/WholesaleCTA';

function PageSkeleton() {
  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      Cargando...
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Hero />
      <Benefits />
      <FeaturedProducts />
      <Testimonials />
      <WholesaleCTA />
    </Suspense>
  );
}
