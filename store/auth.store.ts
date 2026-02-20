import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserRole } from '@/lib/types';

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;

  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  hasRole: (role: UserRole) => boolean;
  isSystemAdmin: () => boolean;
  isCompanyAdmin: () => boolean;
  getCompanyId: () => number | null;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),

      logout: () => set({ user: null, token: null, error: null }),

      isAuthenticated: () => !!get().token,

      // Check if user has specific role
      hasRole: (role: UserRole) => {
        const user = get().user;
        return user?.role === role;
      },

      // Check if user is system admin (global admin)
      isSystemAdmin: () => {
        const user = get().user;
        return user?.role === 'system';
      },

      // Check if user is company admin (admin or system)
      isCompanyAdmin: () => {
        const user = get().user;
        return user?.role === 'admin' || user?.role === 'system';
      },

      // Get user's company ID (null for SYSTEM users)
      getCompanyId: () => {
        const user = get().user;
        return user?.company_id || null;
      },
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
);
