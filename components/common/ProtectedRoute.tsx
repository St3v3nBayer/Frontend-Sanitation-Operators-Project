'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';

interface ProtectedRouteProps {
  children: React.ReactNode;
  adminOnly?: boolean;
}

export function ProtectedRoute({ children, adminOnly = false }: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, isAdmin } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/');
      return;
    }

    if (adminOnly && !isAdmin()) {
      router.push('/dashboard');
      return;
    }

    setIsChecking(false);
  }, [isAuthenticated, isAdmin, router, adminOnly]);

  if (isChecking) {
    return <div className="flex items-center justify-center min-h-screen">Cargando...</div>;
  }

  return <>{children}</>;
}
