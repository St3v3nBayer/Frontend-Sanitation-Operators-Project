'use client';

import { useCallback } from 'react';
import { useToast } from './useToast';
import { getErrorMessage, extractErrorInfo } from '@/lib/errorMessages';

interface ErrorHandlerOptions {
  showToast?: boolean; // Mostrar notificación (default: false)
  logToConsole?: boolean; // Mostrar en console (default: false)
  customMessage?: string; // Mensaje personalizado
  errorCode?: string; // Código de error si se conoce
}

interface ErrorInput {
  error?: string | any; // Mensaje de error o respuesta
  errorCode?: string; // Código de error
  message?: string; // Mensaje alternativo
}

/**
 * Hook centralizado para manejar errores de forma consistente
 * Mapea códigos de error del backend a mensajes amigables en español
 * 
 * Uso simplificado:
 * const { handleError } = useErrorHandler();
 * handleError({ error: "mensaje" }, { showToast: true });
 * handleError({ error: "mensaje", errorCode: "INVALID_CREDENTIALS" }, { showToast: true });
 */
export function useErrorHandler() {
  const { addToast } = useToast();

  const handleError = useCallback(
    (
      input: string | ErrorInput | any,
      options: ErrorHandlerOptions = {}
    ): { code?: string; message: string } => {
      const { showToast = false, logToConsole = false, customMessage, errorCode: optionErrorCode } = options;

      // Normalizar entrada
      let errorValue: any;
      let errorCode: string | undefined;

      if (typeof input === 'string') {
        errorValue = input;
        errorCode = optionErrorCode;
      } else if (input?.error) {
        errorValue = input.error;
        errorCode = input.errorCode || optionErrorCode;
      } else if (input?.message) {
        errorValue = input.message;
        errorCode = input.errorCode || optionErrorCode;
      } else {
        errorValue = input;
        errorCode = optionErrorCode;
      }

      // Extraer información del error
      const errorInfo = extractErrorInfo(errorValue, errorCode);
      const displayMessage =
        customMessage || getErrorMessage(errorInfo.code, errorInfo.message);

      // Log a consola (solo desarrollo)
      if (logToConsole) {
        console.warn('[ErrorHandler]', {
          code: errorInfo.code,
          message: displayMessage,
          raw: input,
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
