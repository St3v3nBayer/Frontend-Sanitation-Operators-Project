'use client';

import { useCallback } from 'react';
import { useToast } from './useToast';
import { getErrorMessage, extractErrorInfo } from '@/lib/errorMessages';

interface ErrorHandlerOptions {
  showToast?: boolean; // Mostrar notificación (default: true)
  logToConsole?: boolean; // Mostrar en console (default: false)
  customMessage?: string; // Mensaje personalizado
}

/**
 * Hook centralizado para manejar errores de forma consistente
 * Mapea códigos de error del backend a mensajes amigables en español
 * 
 * Uso:
 * const { handleError } = useErrorHandler();
 * handleError(error, { showToast: true });
 */
export function useErrorHandler() {
  const { addToast } = useToast();

  const handleError = useCallback(
    (
      error: any,
      options: ErrorHandlerOptions = {}
    ): { code?: string; message: string } => {
      const { showToast = false, logToConsole = false, customMessage } = options;

      // Extraer información del error
      const errorInfo = extractErrorInfo(error);
      const displayMessage =
        customMessage || getErrorMessage(errorInfo.code, errorInfo.message);

      // Log a consola (solo desarrollo)
      if (logToConsole) {
        console.warn('[ErrorHandler]', {
          code: errorInfo.code,
          message: displayMessage,
          raw: error,
        });
      }

      // Mostrar toast de notificación
      if (showToast) {
        addToast(displayMessage, 'error');
      }

      return {
        code: errorInfo.code,
        message: displayMessage,
      };
    },
    [addToast]
  );

  /**
   * Manejar errores de API y devolver mensaje consistente
   */
  const handleApiError = useCallback(
    (
      apiResponse: { error: string | null; status: number },
      options: ErrorHandlerOptions = {}
    ): { code?: string; message: string } => {
      if (!apiResponse.error) {
        return { message: '' };
      }

      // Intentar parsear como JSON si es un string
      let errorData: any = apiResponse.error;
      try {
        if (typeof apiResponse.error === 'string') {
          // Si viene sin el wrapper {error: ...}, envolver
          if (!apiResponse.error.includes('"error"')) {
            errorData = { error: { message: apiResponse.error } };
          } else {
            errorData = JSON.parse(apiResponse.error);
          }
        }
      } catch (e) {
        // Si no puede parsear, usar como mensaje directo
        errorData = { error: { message: apiResponse.error } };
      }

      return handleError(errorData, options);
    },
    [handleError]
  );

  return {
    handleError,
    handleApiError,
  };
}
