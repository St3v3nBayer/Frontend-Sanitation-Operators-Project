'use client';

import { useToast } from './useToast';

/**
 * Hook para manejar errores API y mostrar toasts
 * Uso: const { handleError, handleSuccess } = useApiErrors();
 */
export function useApiErrors() {
  const { addToast } = useToast();

  const handleError = (error: string, errorCode?: string) => {
    // Mensajes personalizados según error code
    const messages: Record<string, string> = {
      'APS_NOT_FOUND': 'El APS no existe o no tienes acceso',
      'APS_ACCESS_DENIED': 'No tienes permiso para acceder a este APS',
      'INVALID_PERIOD_FORMAT': 'El período debe estar en formato YYYY-MM (ej: 2026-01)',
      'TARIFF_ALREADY_EXISTS': 'Ya existe una tarifa para este período',
      'VALIDATION_ERROR': 'Los datos ingresados contienen errores',
      'UNAUTHORIZED': 'Debes iniciar sesión',
      'FORBIDDEN': 'No tienes permiso para esta acción',
      'NETWORK_ERROR': 'Error de conexión. Intenta nuevamente',
      'INTERNAL_SERVER_ERROR': 'Error del servidor. Intenta más tarde',
    };

    const displayMessage = messages[errorCode || 'UNKNOWN'] || error;
    addToast(displayMessage, 'error', 5000);
  };

  const handleSuccess = (message: string) => {
    addToast(message, 'success', 3000);
  };

  const handleWarning = (message: string) => {
    addToast(message, 'warning', 4000);
  };

  return { handleError, handleSuccess, handleWarning };
}
