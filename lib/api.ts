import { LoginRequest, RegisterRequest, AuthResponse, User, Company, CompanyCreate, CompanyUpdate, UserCreate, UserUpdate } from './types';
import { useAuthStore } from '@/store/auth.store';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
  }

  /**
   * Obtener el token actual desde el store
   * Esto garantiza que siempre tengamos el token más actualizado
   */
  private getToken(): string | null {
    // Primero intenta obtener del store (para usuario autenticado)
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
        // Extraer mensaje de error del formato nuevo {error: {code, message}}
        const errorMessage = 
          data?.error?.message ||  // Nuevo formato
          data?.detail ||           // FastAPI default
          `HTTP ${response.status}`;
        
        const errorCode = data?.error?.code || `HTTP_${response.status}`;

        return {
          data: null,
          error: errorMessage,
          status: response.status,
          errorCode: errorCode,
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
      };
    }
  }

  // Auth endpoints
  async login(credentials: LoginRequest) {
    return this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getCurrentUser() {
    return this.request<User>('/auth/me', {
      method: 'GET',
    });
  }

  // Company endpoints (SYSTEM only for CUD operations)
  async getCompanies() {
    return this.request<Company[]>('/companies', {
      method: 'GET',
    });
  }

  async getCompany(id: number) {
    return this.request<Company>(`/companies/${id}`, {
      method: 'GET',
    });
  }

  async createCompany(data: CompanyCreate) {
    return this.request<Company>('/companies', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateCompany(id: number, data: CompanyUpdate) {
    return this.request<Company>(`/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteCompany(id: number) {
    return this.request<void>(`/companies/${id}`, {
      method: 'DELETE',
    });
  }

  // User endpoints
  async getUsers() {
    return this.request<User[]>('/users', {
      method: 'GET',
    });
  }

  async getUser(id: number) {
    return this.request<User>(`/users/${id}`, {
      method: 'GET',
    });
  }

  async createUser(data: UserCreate) {
    return this.request<User>('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateUser(id: number, data: UserUpdate) {
    return this.request<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteUser(id: number) {
    return this.request<void>(`/users/${id}`, {
      method: 'DELETE',
    });
  }

  // Tariff calculations use api720.ts instead
  // See api720.ts for TariffCalculation720 endpoints
}

export const apiClient = new ApiClient();
