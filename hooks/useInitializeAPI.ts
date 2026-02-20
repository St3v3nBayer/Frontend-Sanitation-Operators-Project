/**
 * Hook para inicializar el cliente API con el token del usuario
 * Usar en el layout principal o en componentes protegidos
 */

'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/auth.store';
import { apiClient } from '@/lib/api';
import { aps720Client } from '@/lib/api720';

export function useInitializeAPI() {
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (token) {
      // Configurar token en ambos clientes API
      apiClient.setToken(token);
      aps720Client.setToken(token);
    }
  }, [token]);
}
