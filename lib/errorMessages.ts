/**
 * Mapeo centralizado de códigos de error del backend a mensajes amigables en español
 * Uso: Todos los componentes deben usar esta referencia para mostrar errores
 */

export const ERROR_MESSAGES: Record<string, string> = {
  // Autenticación y credenciales
  INVALID_CREDENTIALS: 'Usuario o contraseña incorrectos',
  USER_NOT_FOUND: 'Usuario no encontrado',
  USER_INACTIVE: 'El usuario está inactivo. Contacta al administrador',
  USER_ALREADY_EXISTS: 'El usuario ya existe',
  INVALID_TOKEN: 'Sesión expirada. Por favor, inicia sesión nuevamente',
  TOKEN_EXPIRED: 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente',

  // Permisos
  INSUFFICIENT_PERMISSIONS: 'No tienes permisos para realizar esta acción',
  USER_ACCESS_DENIED: 'No puedes acceder a este usuario',
  APS_COMPANY_MISMATCH: 'El APS no pertenece a tu empresa',
  
  // Validación de entrada
  INVALID_INPUT_DATA: 'Los datos ingresados son inválidos',
  MISSING_REQUIRED_FIELD: 'Falta completar campos obligatorios',
  INVALID_EMAIL_FORMAT: 'El formato del email es inválido',
  INVALID_PASSWORD_FORMAT: 'La contraseña debe tener al menos 8 caracteres',

  // Empresas
  COMPANY_NOT_FOUND: 'Empresa no encontrada',
  COMPANY_ALREADY_EXISTS: 'La empresa ya existe',
  COMPANY_HAS_USERS: 'No puedes eliminar una empresa que tiene usuarios',
  COMPANY_HAS_APS: 'No puedes eliminar una empresa que tiene áreas de prestación',

  // Usuarios
  USER_CREATION_ERROR: 'Error al crear el usuario',
  USER_UPDATE_ERROR: 'Error al actualizar el usuario',
  USER_DELETE_ERROR: 'Error al eliminar el usuario',
  CANNOT_DELETE_SELF: 'No puedes eliminar tu propia cuenta',
  CANNOT_CHANGE_OWN_ROLE: 'No puedes cambiar tu propio rol',

  // APS
  APS_NOT_FOUND: 'Área de Prestación (APS) no encontrada',
  APS_ALREADY_EXISTS: 'El APS ya existe',
  APS_CODE_DUPLICATE: 'El código del APS ya está en uso',
  APS_CREATION_ERROR: 'Error al crear el aarea de prestación',
  APS_UPDATE_ERROR: 'Error al actualizar el área de prestación',
  APS_DELETE_ERROR: 'Error al eliminar el área de prestación',

  // Tarifas
  TARIFF_NOT_FOUND: 'Tarifa no encontrada',
  TARIFF_ALREADY_EXISTS: 'La tarifa ya existe',
  TARIFF_CREATION_ERROR: 'Error al crear la tarifa',
  TARIFF_UPDATE_ERROR: 'Error al actualizar la tarifa',
  TARIFF_CALCULATION_ERROR: 'Error al calcular la tarifa',
  INVALID_TARIFF_INPUT: 'Los parámetros de cálculo son inválidos',

  // Cálculos CRA 720
  INVALID_DISTANCE: 'La distancia debe estar entre 0.5 y 500 km',
  INVALID_TONS: 'La cantidad de toneladas debe ser mayor a 0',
  INVALID_CTL_SCENARIO: 'El escenario CTL debe estar entre 1 y 5',
  CALCULATION_VALIDATION_ERROR: 'Error en la validación de los parámetros de cálculo',

  // Datos
  TARIFF_CALCULATION_INPUT_VALIDATION_ERROR: 'Los parámetros del cálculo no son válidos',
  USER_OWNS_APS_VALIDATION_ERROR: 'No tienes acceso a este APS',

  // Errores generales
  UNKNOWN_ERROR: 'Ocurrió un error desconocido',
  NETWORK_ERROR: 'Error de conexión. Verifica tu conexión a internet',
  SERVER_ERROR: 'Error en el servidor. Por favor, intenta más tarde',
  DATABASE_ERROR: 'Error en la base de datos. Por favor, intenta más tarde',

  // Errores HTTP genéricos
  'HTTP_400': 'Solicitud inválida',
  'HTTP_401': 'Debes iniciar sesión para continuar',
  'HTTP_403': 'No tienes permisos para realizar esta acción',
  'HTTP_404': 'Recurso no encontrado',
  'HTTP_422': 'Los datos ingresados son inválidos',
  'HTTP_429': 'Demasiados intentos. Por favor, intenta más tarde',
  'HTTP_500': 'Error interno del servidor',
  'HTTP_503': 'El servicio no está disponible. Intenta más tarde',
};

/**
 * Obtener mensaje de error amigable en español
 * @param errorCode Código de error del backend o número HTTP
 * @param fallback Mensaje por defecto si no se encuentra el código
 * @returns Mensaje de error en español
 */
export function getErrorMessage(
  errorCode?: string,
  fallback?: string
): string {
  if (!errorCode) {
    return fallback || ERROR_MESSAGES.UNKNOWN_ERROR;
  }

  // Método 1: búsqueda directa por código
  if (ERROR_MESSAGES[errorCode]) {
    return ERROR_MESSAGES[errorCode];
  }

  // Método 2: búsqueda con prefijo HTTP
  if (errorCode.startsWith('HTTP')) {
    const httpKey = `HTTP_${errorCode.split('HTTP_')[1]}`;
    if (ERROR_MESSAGES[httpKey]) {
      return ERROR_MESSAGES[httpKey];
    }
  }

  // Método 3: búsqueda con prefijo HTTP (solo número)
  const httpMatch = errorCode.match(/^\d{3}$/);
  if (httpMatch) {
    const httpKey = `HTTP_${httpMatch[0]}`;
    if (ERROR_MESSAGES[httpKey]) {
      return ERROR_MESSAGES[httpKey];
    }
  }

  // Fallback
  return fallback || ERROR_MESSAGES.UNKNOWN_ERROR;
}

/**
 * Extraer el código de error de una respuesta del backend o error string
 * @param error Peut être un string, un objeto de error, o respuesta del API
 * @param errorCode Código de error opcional si se pasa por separado
 * @returns Objeto con {code, message}
 */
export function extractErrorInfo(
  error: any,
  errorCode?: string
): {
  code?: string;
  message: string;
} {
  // Si es un string simple
  if (typeof error === 'string') {
    return {
      code: errorCode,
      message: error || ERROR_MESSAGES.UNKNOWN_ERROR,
    };
  }

  // Si es un objeto con la estructura adecuada
  if (error && typeof error === 'object') {
    // Formato nuevo: {error: {code, message, details, timestamp}}
    if (error.error?.message) {
      return {
        code: error.error.code || errorCode,
        message: error.error.message,
      };
    }

    // Formato: {errorCode: "...", message: "..."}
    if (error.errorCode && error.message) {
      return {
        code: error.errorCode,
        message: error.message,
      };
    }

    // Formato antiguo: {detail: "..."}
    if (error.detail) {
      return {
        code: errorCode,
        message: error.detail,
      };
    }

    // Último recurso: si tiene message
    if (error.message) {
      return {
        code: errorCode,
        message: error.message,
      };
    }
  }

  return {
    code: errorCode,
    message: ERROR_MESSAGES.UNKNOWN_ERROR,
  };
}
