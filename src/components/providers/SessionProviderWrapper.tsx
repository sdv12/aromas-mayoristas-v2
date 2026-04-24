'use client';

import { ReactNode } from 'react';

// next-auth removido — autenticación manejada por AuthContext + JWT custom
export default function SessionProviderWrapper({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
