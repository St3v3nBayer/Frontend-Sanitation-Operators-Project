'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { Button } from '@/components/common/Button';

export function DashboardNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout, isSystemAdmin, isCompanyAdmin } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  // Función helper para determinar si una ruta está activa
  const isActive = (path: string) => {
    return pathname?.startsWith(path);
  };

  // Clases para link activo/inactivo
  const getLinkClasses = (path: string) => {
    const baseClasses = "px-3 py-2 rounded-md text-sm font-medium transition-colors";
    if (isActive(path)) {
      return `${baseClasses} bg-gray-800 text-white`;
    }
    return `${baseClasses} text-gray-300 hover:bg-gray-700 hover:text-white`;
  };

  // Determinar rol del usuario
  const getUserRole = (): 'SYSTEM' | 'ADMIN' | 'USER' => {
    if (!user) return 'USER';
    const role = user.role?.toUpperCase();
    if (role === 'SYSTEM') return 'SYSTEM';
    if (role === 'ADMIN') return 'ADMIN';
    return 'USER';
  };

  const userRole = getUserRole();

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span className="text-2xl">🚛</span>
              <div>
                <div className="text-xl font-bold">SanitationOps</div>
                <div className="text-xs text-gray-400">CRA 720 de 2015</div>
              </div>
            </Link>
            
            <div className="hidden md:flex gap-1">
              {/* Dashboard - Todos */}
              <Link href="/dashboard" className={getLinkClasses('/dashboard')}>
                Dashboard
              </Link>

              {/* ==================== NUEVO SISTEMA (CRA 720) ==================== */}
              
              {/* APS - ADMIN y SYSTEM */}
              {(userRole === 'SYSTEM' || userRole === 'ADMIN' || userRole === 'USER') && (
                <Link href="/aps" className={getLinkClasses('/aps')}>
                  📍 APS
                </Link>
              )}

              {/* Tarifas 720 - Todos los usuarios */}
              <Link href="/tarifas720" className={getLinkClasses('/tarifas720')}>
                💰 Tarifas CRA 720
              </Link>

              {/* ==================== GESTIÓN (Solo ADMIN y SYSTEM) ==================== */}

              {/* Empresas - Solo SYSTEM */}
              {userRole === 'SYSTEM' && (
                <Link href="/companies" className={getLinkClasses('/companies')}>
                  🏢 Empresas
                </Link>
              )}

              {/* Usuarios - ADMIN y SYSTEM */}
              {(userRole === 'SYSTEM' || userRole === 'ADMIN') && (
                <Link href="/users" className={getLinkClasses('/users')}>
                  👥 Usuarios
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* User Info */}
            <div className="hidden sm:block">
              <div className="text-sm">
                <div className="font-medium">{user?.username}</div>
                <div className="text-xs text-gray-400">
                  {user?.role?.toUpperCase()}
                  {user?.company_id && ` • Empresa ${user.company_id}`}
                </div>
              </div>
            </div>

            {/* Role Badge */}
            <span className={`hidden md:inline-flex px-2 py-1 text-xs font-semibold rounded ${
              userRole === 'SYSTEM' 
                ? 'bg-purple-600 text-white' 
                : userRole === 'ADMIN'
                ? 'bg-blue-600 text-white'
                : 'bg-green-600 text-white'
            }`}>
              {userRole}
            </span>

            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-gray-600 hover:bg-gray-800"
            >
              Cerrar Sesión
            </Button>
          </div>
        </div>

        {/* Mobile Menu - Opcional para futuro */}
        {/* <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            Mobile menu items here
          </div>
        </div> */}
      </div>
    </nav>
  );
}
