'use client';

import { ReactNode } from 'react';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import { ToastProvider } from '@/hooks/useToast';
import ToastContainer from '@/components/common/ToastContainer';
import { useInitializeAPI } from '@/hooks/useInitializeAPI';

export function Providers({ children }: { children: ReactNode }) {
  // Inicializar API con token del usuario al cargar la app
  useInitializeAPI();

  return (
    <ErrorBoundary>
      <ToastProvider>
        {children}
        <ToastContainer />
      </ToastProvider>
    </ErrorBoundary>
  );
}
