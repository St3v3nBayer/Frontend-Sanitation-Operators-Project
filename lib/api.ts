import { LoginRequest, RegisterRequest, AuthResponse, User, Tenant, TenantCreate, TenantUpdate, Company, CompanyCreate, CompanyUpdate, Zone, ZoneCreate, ZoneUpdate, TenantUser, TenantUserCreate, TenantUserUpdate } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<{ data: T | null; error: string | null; status: number }> {
    const url = `${API_BASE}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        return {
          data: null,
          error: data?.detail || `HTTP ${response.status}`,
          status: response.status,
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

  async register(data: RegisterRequest) {
    return this.request<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async initAdmin(username: string, password: string) {
    return this.request<User>('/auth/init', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  }

  // Tenant endpoints (admin only)
  async getTenants() {
    return this.request<Tenant[]>('/admin/tenants', {
      method: 'GET',
    });
  }

  async getTenant(id: number) {
    return this.request<Tenant>(`/admin/tenants/${id}`, {
      method: 'GET',
    });
  }

  async createTenant(data: TenantCreate) {
    return this.request<Tenant>('/admin/tenants', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateTenant(id: number, data: TenantUpdate) {
    return this.request<Tenant>(`/admin/tenants/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteTenant(id: number) {
    return this.request<void>(`/admin/tenants/${id}`, {
      method: 'DELETE',
    });
  }

  // Company endpoints
  async getCompanies() {
    return this.request<Company[]>('/companies', {
      method: 'GET',
    });
  }

  async getCompany(id: string) {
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

  async updateCompany(id: string, data: CompanyUpdate) {
    return this.request<Company>(`/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteCompany(id: string) {
    return this.request<void>(`/companies/${id}`, {
      method: 'DELETE',
    });
  }

  // Zone endpoints
  async getZones() {
    return this.request<Zone[]>('/zones', {
      method: 'GET',
    });
  }

  async getZone(id: number) {
    return this.request<Zone>(`/zones/${id}`, {
      method: 'GET',
    });
  }

  async createZone(data: ZoneCreate) {
    return this.request<Zone>('/zones', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateZone(id: number, data: ZoneUpdate) {
    return this.request<Zone>(`/zones/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteZone(id: number) {
    return this.request<void>(`/zones/${id}`, {
      method: 'DELETE',
    });
  }

  // User endpoints
  async getUsers() {
    return this.request<TenantUser[]>('/users', {
      method: 'GET',
    });
  }

  async getUser(id: number) {
    return this.request<TenantUser>(`/users/${id}`, {
      method: 'GET',
    });
  }

  async createUser(data: TenantUserCreate) {
    return this.request<TenantUser>('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateUser(id: number, data: TenantUserUpdate) {
    return this.request<TenantUser>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteUser(id: number) {
    return this.request<void>(`/users/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiClient = new ApiClient();
