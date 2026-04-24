'use client';

import { useAuth } from '@/context/AuthContext';
import { UserRole } from '@/types/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function RequireRole({
  allowedRoles,
  children,
}: {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      router.push('/');
    }
  }, [user, allowedRoles, router]); // Added allowedRoles and router to dependency array

  if (!user || !allowedRoles.includes(user.role))
    return null;

  return <>{children}</>;
}
