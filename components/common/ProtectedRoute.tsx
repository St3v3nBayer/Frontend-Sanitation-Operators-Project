'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { UserRole } from '@/lib/types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  adminOnly?: boolean;  // Deprecated: Use requiredRole instead
  requiredRole?: UserRole | UserRole[];  // "system" | "admin" | "user" or array
}

export function ProtectedRoute({ 
  children, 
  adminOnly = false,
  requiredRole 
}: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, hasRole, isCompanyAdmin } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/');
      return;
    }

    // Handle deprecated adminOnly prop
    if (adminOnly && !isCompanyAdmin()) {
      router.push('/dashboard');
      return;
    }

    // Handle new requiredRole prop
    if (requiredRole) {
      const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
      const hasRequiredRole = roles.some(role => hasRole(role));
      if (!hasRequiredRole) {
        router.push('/dashboard');
        return;
      }
    }

    setIsChecking(false);
  }, [isAuthenticated, hasRole, isCompanyAdmin, router, adminOnly, requiredRole]);

  if (isChecking) {
    return <div className="flex items-center justify-center min-h-screen">Cargando...</div>;
  }

  return <>{children}</>;
}
