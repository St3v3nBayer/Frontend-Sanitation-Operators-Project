/**
 * Utilidades de formateo para el Sistema Tarifario CRA 720
 */

// Formatear números como moneda colombiana
export function formatCurrency(value: number | null | undefined): string {
  if (value === null || value === undefined) return '$0';
  
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

// Formatear números con decimales
export function formatNumber(value: number | null | undefined, decimals: number = 2): string {
  if (value === null || value === undefined) return '0';
  
  return new Intl.NumberFormat('es-CO', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

// Formatear porcentajes
export function formatPercent(value: number | null | undefined, decimals: number = 2): string {
  if (value === null || value === undefined) return '0%';
  
  return new Intl.NumberFormat('es-CO', {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100);
}

// Formatear toneladas
export function formatTons(value: number | null | undefined): string {
  if (value === null || value === undefined) return '0 ton';
  
  return `${formatNumber(value, 2)} ton`;
}

// Formatear período (YYYY-MM) a texto legible
export function formatPeriod(period: string): string {
  const [year, month] = period.split('-');
  const months = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  
  return `${months[parseInt(month) - 1]} ${year}`;
}

// Formatear fecha ISO a texto legible
export function formatDate(date: string | null | undefined): string {
  if (!date) return '-';
  
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

// Formatear fecha y hora
export function formatDateTime(date: string | null | undefined): string {
  if (!date) return '-';
  
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

// Obtener período actual (YYYY-MM)
export function getCurrentPeriod(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

// Obtener período anterior
export function getPreviousPeriod(period: string): string {
  const [year, month] = period.split('-').map(Number);
  const date = new Date(year, month - 1);
  date.setMonth(date.getMonth() - 1);
  
  const newYear = date.getFullYear();
  const newMonth = String(date.getMonth() + 1).padStart(2, '0');
  return `${newYear}-${newMonth}`;
}

// Obtener últimos N períodos
export function getLastNPeriods(n: number, endPeriod?: string): string[] {
  const end = endPeriod || getCurrentPeriod();
  const periods: string[] = [];
  
  let [year, month] = end.split('-').map(Number);
  
  for (let i = 0; i < n; i++) {
    periods.push(`${year}-${String(month).padStart(2, '0')}`);
    month--;
    if (month === 0) {
      month = 12;
      year--;
    }
  }
  
  return periods.reverse();
}

// Calcular variación porcentual
export function calculateVariation(current: number, previous: number): number {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

// Formatear variación con símbolo
export function formatVariation(variation: number): string {
  const sign = variation >= 0 ? '+' : '';
  return `${sign}${formatPercent(variation, 1)}`;
}

// Obtener color según variación (para UI)
export function getVariationColor(variation: number): string {
  if (variation > 0) return 'text-red-600';
  if (variation < 0) return 'text-green-600';
  return 'text-gray-600';
}

// Obtener nombre del segmento
export function getSegmentName(segment: 1 | 2): string {
  return segment === 1 ? 'Segmento 1 (>100K suscriptores)' : 'Segmento 2 (5K-100K suscriptores)';
}

// Obtener nombre del estrato
export function getStratumName(stratum: number): string {
  if (stratum >= 1 && stratum <= 6) {
    return `Estrato ${stratum}`;
  }
  if (stratum === 7 || stratum === 0) {
    return 'Comercial';
  }
  return 'Desconocido';
}

// Obtener color del estrato (para gráficos)
export function getStratumColor(stratum: number): string {
  const colors = [
    '#ef4444', // Estrato 1 - Rojo
    '#f97316', // Estrato 2 - Naranja
    '#f59e0b', // Estrato 3 - Ámbar
    '#eab308', // Estrato 4 - Amarillo
    '#84cc16', // Estrato 5 - Lima
    '#22c55e', // Estrato 6 - Verde
    '#3b82f6', // Comercial - Azul
  ];
  
  if (stratum >= 1 && stratum <= 6) {
    return colors[stratum - 1];
  }
  return colors[6]; // Comercial
}

// Obtener nombre del escenario de lixiviados
export function getLeachateScenarioName(scenario: 1 | 2 | 3 | 4 | 5): string {
  const scenarios = {
    1: 'Escenario 1: SS + MO',
    2: 'Escenario 2: SS + MO + N',
    3: 'Escenario 3: SS + MO + SI + CO',
    4: 'Escenario 4: SS + MO + N + SI + CO',
    5: 'Escenario 5: Solo Recirculación',
  };
  return scenarios[scenario];
}

// Obtener artículo de la resolución para un componente
export function getRegulatoryArticle(component: string): string {
  const articles: Record<string, string> = {
    'CFT': 'Art. 11',
    'CCS': 'Art. 14',
    'CLUS': 'Art. 15-20',
    'CBLS': 'Art. 21-23',
    'CVNA': 'Art. 12',
    'CRT': 'Art. 24-27',
    'CDF': 'Art. 28-31',
    'CTL': 'Art. 32-33',
    'VBA': 'Art. 34-35',
    'TRNA': 'Art. 41-42',
    'TFS': 'Art. 39',
  };
  
  return articles[component] || 'Resolución CRA 720 de 2015';
}

// Validar período (YYYY-MM)
export function isValidPeriod(period: string): boolean {
  const regex = /^\d{4}-(0[1-9]|1[0-2])$/;
  return regex.test(period);
}

// Truncar texto largo
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

// Obtener iniciales de un nombre
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
}

// Clasificar alertas por severidad
export function getAlertSeverity(alert: string): 'info' | 'warning' | 'error' {
  if (alert.toLowerCase().includes('error') || alert.toLowerCase().includes('fallo')) {
    return 'error';
  }
  if (alert.toLowerCase().includes('considerar') || alert.toLowerCase().includes('revisar')) {
    return 'warning';
  }
  return 'info';
}

// Obtener color según severidad
export function getAlertColor(severity: 'info' | 'warning' | 'error'): string {
  const colors = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800',
  };
  return colors[severity];
}

// Obtener ícono según severidad
export function getAlertIcon(severity: 'info' | 'warning' | 'error'): string {
  const icons = {
    info: 'ℹ️',
    warning: '⚠️',
    error: '❌',
  };
  return icons[severity];
}
