'use client';

import { useEffect } from 'react';

interface ErrorAlertProps {
  error: string | null;
  onDismiss?: () => void;
  dismissible?: boolean; // Default: true
  dismissTimeout?: number; // Time in ms before auto-dismiss (0 = no auto-dismiss)
}

/**
 * Componente para mostrar errores de forma consistente
 * Mapea automáticamente códigos de error a mensajes en español
 * 
 * Uso:
 * const [error, setError] = useState<string | null>(null);
 * <ErrorAlert error={error} onDismiss={() => setError(null)} />
 */
export function ErrorAlert({
  error,
  onDismiss,
  dismissible = true,
  dismissTimeout = 0,
}: ErrorAlertProps) {
  useEffect(() => {
    if (error && dismissTimeout > 0) {
      const timer = setTimeout(() => {
        onDismiss?.();
      }, dismissTimeout);
      return () => clearTimeout(timer);
    }
  }, [error, dismissTimeout, onDismiss]);

  if (!error) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3 animate-in fade-in-50 duration-200">
      {/* Icon */}
      <div className="flex-shrink-0 pt-0.5">
        <span className="text-red-600 text-lg">✕</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-red-800 font-medium text-sm">Error</p>
        <p className="text-red-700 text-sm break-words mt-0.5">{error}</p>
      </div>

      {/* Close button */}
      {dismissible && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 text-red-600 hover:text-red-800 transition-colors p-1"
          aria-label="Cerrar"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
