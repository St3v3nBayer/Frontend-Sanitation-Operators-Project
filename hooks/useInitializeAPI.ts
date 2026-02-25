/**
 * Hook para inicializar el cliente API con el token del usuario
 * Se ejecuta en el Providers y mantiene el apiClient sincronizado
 */

'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/auth.store';
import { apiClient } from '@/lib/api';
import { aps720Client } from '@/lib/api720';

export function useInitializeAPI() {
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    // SIEMPRE propagar el token al apiClient cuando el store cambia
    // Esto asegura que incluso después de navegaciones el token se mantiene
    if (token) {
      apiClient.setToken(token);
      aps720Client.setToken(token);
    } else {
      // Si no hay token, limpiar los clientes
      apiClient.setToken(null);
      aps720Client.setToken(null);
    }
  }, [token]);

  // Retornar el hook también para que pueda usarse en otros lugares
  return { token };
}
