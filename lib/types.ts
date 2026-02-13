// User & Auth
export interface User {
  id: string;
  username: string;
  email: string | null;
  role: "system" | "admin" | "user";
  tenant_id: number;
  active: boolean;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: {
    id: number;
    username: string;
    email: string | null;
    role: "system" | "admin" | "user";
    tenant_id: number;
    is_active: boolean;
  };
}

// Tenant
export interface Tenant {
  id: number;
  name: string;
  nit: string;
  database_url?: string;
  active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface TenantCreate {
  name: string;
  nit: string;
  database_url: string;
}

export interface TenantUpdate {
  name?: string;
  nit?: string;
  database_url?: string;
  active?: boolean;
}

// Company
export interface Company {
  id: string;
  name: string;
  nit: string;
  address: string;
  phone: string;
  email: string;
  active: boolean;
  tenant_id: number;
  created_at?: string;
  updated_at?: string;
}

export interface CompanyCreate {
  name: string;
  nit: string;
  address: string;
  phone: string;
  email: string;
}

export interface CompanyUpdate {
  name?: string;
  nit?: string;
  address?: string;
  phone?: string;
  email?: string;
  active?: boolean;
}

// Zone
export interface Zone {
  id: number;
  tenant_id: number;
  name: string;
  active_users: number;
  active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ZoneCreate {
  name: string;
  active_users?: number;
}

export interface ZoneUpdate {
  name?: string;
  active_users?: number;
  active?: boolean;
}

// TenantUser (for user management)
export type UserRole = "system" | "admin" | "user";

export interface TenantUser {
  id: number;
  tenant_id: number;
  username: string;
  email: string | null;
  role: UserRole;
  is_active: boolean;
  zone_id: number | null;
}

export interface TenantUserCreate {
  username: string;
  email?: string;
  password: string;
  role?: UserRole;
  zone_id?: number | null;
}

export interface TenantUserUpdate {
  email?: string;
  password?: string;
  role?: UserRole;
  zone_id?: number | null;
  is_active?: boolean;
}

// API Response
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: number;
}
