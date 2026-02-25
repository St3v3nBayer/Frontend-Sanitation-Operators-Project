import { 
  APS, 
  APSCreate, 
  APSUpdate, 
  APSSummary,
  APSMonthlyData,
  APSMonthlyDataCreate,
  TariffCalculation720,
  TariffCalculationRequest720,
  TariffComparisonResult,
  TariffCalculationInput,
  TariffCalculationResult,
  SimulateTariffRequest,
  CreateTariffRequest,
  TariffHistoryResponse
} from './types';
import { useAuthStore } from '@/store/auth.store';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class APS720Client {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
  }

  /**
   * Obtener el token actual desde el store
   * Esto garantiza que siempre tengamos el token más actualizado
   */
  private getToken(): string | null {
    try {
      const storeToken = useAuthStore.getState().token;
      if (storeToken) {
        return storeToken;
      }
    } catch (e) {
      // En caso de error, usa el token guardado internamente
    }
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<{ data: T | null; error: string | null; status: number; errorCode?: string }> {
    const url = `${API_BASE}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    // Obtener token actualizado del store
    const currentToken = this.getToken();
    if (currentToken) {
      headers['Authorization'] = `Bearer ${currentToken}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        // Extraer mensaje de error en formato estandarizado del backend
        let errorMessage = `HTTP ${response.status}`;
        let errorCode = 'UNKNOWN_ERROR';

        if (data?.error) {
          errorMessage = data.error.message || errorMessage;
          errorCode = data.error.code || errorCode;
        } else if (data?.detail) {
          errorMessage = data.detail;
        }

        return {
          data: null,
          error: errorMessage,
          status: response.status,
          errorCode,
        };
      }

      return {
        data: data as T,
        error: null,
        status: response.status,
      };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error.message : 'Network error',
        status: 0,
        errorCode: 'NETWORK_ERROR',
      };
    }
  }

  // ==========================================
  // APS Endpoints
  // ==========================================

  async getAPSByCompany(companyId: number, onlyActive: boolean = true) {
    const params = new URLSearchParams({ only_active: onlyActive.toString() });
    return this.request<APS[]>(`/api/aps/company/${companyId}?${params}`, {
      method: 'GET',
    });
  }

  async getAPS(apsId: number) {
    return this.request<APS>(`/api/aps/${apsId}`, {
      method: 'GET',
    });
  }

  async getAPSSummary(apsId: number) {
    return this.request<APSSummary>(`/api/aps/${apsId}/summary`, {
      method: 'GET',
    });
  }

  async createAPS(data: APSCreate) {
    return this.request<APS>('/api/aps/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateAPS(apsId: number, data: APSUpdate) {
    return this.request<APS>(`/api/aps/${apsId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteAPS(apsId: number) {
    return this.request<{ message: string }>(`/api/aps/${apsId}`, {
      method: 'DELETE',
    });
  }

  // ==========================================
  // Monthly Data Endpoints
  // ==========================================

  async createMonthlyData(apsId: number, data: APSMonthlyDataCreate) {
    return this.request<APSMonthlyData>(`/api/aps/${apsId}/monthly-data`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getMonthlyData(apsId: number, period: string) {
    return this.request<APSMonthlyData>(`/api/aps/${apsId}/monthly-data/${period}`, {
      method: 'GET',
    });
  }

  async getAllMonthlyData(apsId: number, year?: number) {
    const params = year ? `?year=${year}` : '';
    return this.request<APSMonthlyData[]>(`/api/aps/${apsId}/monthly-data${params}`, {
      method: 'GET',
    });
  }

  async get6MonthAverages(apsId: number, endPeriod: string) {
    return this.request<Record<string, number>>(`/api/aps/${apsId}/averages/${endPeriod}`, {
      method: 'GET',
    });
  }

  async verifyMonthlyData(dataId: number) {
    return this.request<APSMonthlyData>(`/api/aps/monthly-data/${dataId}/verify`, {
      method: 'PUT',
    });
  }

  // ==========================================
  // Tariff Calculation Endpoints
  // ==========================================

  async calculateTariff(request: TariffCalculationRequest720) {
    return this.request<TariffCalculation720>('/api/tariff/calculate', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async simulateTariff(request: TariffCalculationRequest720) {
    return this.request<TariffCalculation720>('/api/tariff/simulate', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getCalculation(calculationId: number) {
    return this.request<TariffCalculation720>(`/api/tariff/calculation/${calculationId}`, {
      method: 'GET',
    });
  }

  async getCalculationHistory(apsId: number, onlyOfficial: boolean = true, limit: number = 20) {
    const params = new URLSearchParams({
      only_official: onlyOfficial.toString(),
      limit: limit.toString(),
    });
    return this.request<TariffCalculation720[]>(`/api/tariff/aps/${apsId}/history?${params}`, {
      method: 'GET',
    });
  }

  async compareCalculations(calculationId1: number, calculationId2: number) {
    const params = new URLSearchParams({
      calculation_id_1: calculationId1.toString(),
      calculation_id_2: calculationId2.toString(),
    });
    return this.request<TariffComparisonResult>(`/api/tariff/compare?${params}`, {
      method: 'POST',
    });
  }

  async deleteCalculation(calculationId: number) {
    return this.request<{ message: string; calculation_id: number }>(`/api/tariff/calculation/${calculationId}`, {
      method: 'DELETE',
    });
  }

  // ==========================================
  // VALIDADOR - Simular tarifas (Res 720)
  // ==========================================

  /**
   * Simula un cálculo de tarifa SIN guardar en BD
   * Usado para validar que la fórmula es correcta comparando contra históricos
   */
  async simulateTariffValidation(request: SimulateTariffRequest) {
    return this.request<TariffCalculationResult>('/api/tariff-calculation/validator/simulate', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  /**
   * Crea una tarifa mensual oficial para un APS
   * Guarda en BD y genera histórico
   */
  async createMonthlyTariff(request: CreateTariffRequest) {
    return this.request<{
      id: number;
      aps_id: number;
      period: string;
      tariff_final: number;
      tariff_base: number;
      calculated_by: number;
      calculation_date: string;
      message: string;
    }>('/api/tariff-calculation/monthly/create', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  /**
   * Obtiene histórico de tarifas de un APS
   * Muestra tendencias mensuales
   */
  async getTariffHistory(apsId: number) {
    return this.request<TariffHistoryResponse>(`/api/tariff-calculation/aps/${apsId}/history`, {
      method: 'GET',
    });
  }

  /**
   * Obtiene detalles completos de una tarifa calculada
   * Incluye todos los componentes CFT, CVNA, etc.
   */
  async getTariffDetail(period: string, apsId: number) {
    return this.request<{
      period: string;
      aps_id: number;
      aps_name: string;
      cft: number;
      ccs: number;
      clus: number;
      cbls: number;
      cvna: number;
      crt: number;
      cdf: number;
      ctl: number;
      vba: number;
      tariff_base: number;
      tariff_final: number;
      calculation_type: string;
      calculated_date: string;
      calculated_by_username: string;
      notes: string;
    }>(`/api/tariff-calculation/period/${period}/aps-detail?aps_id=${apsId}`, {
      method: 'GET',
    });
  }
}

export const aps720Client = new APS720Client();
