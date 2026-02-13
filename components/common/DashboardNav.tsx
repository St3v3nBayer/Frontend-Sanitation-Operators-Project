'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { Button } from '@/components/common/Button';

export function DashboardNav() {
  const router = useRouter();
  const { user, logout, isAdmin } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="text-xl font-bold">
              🚛 SanitationOps
            </Link>
            <div className="hidden md:flex gap-4">
              <Link
                href="/dashboard"
                className="hover:text-blue-400 transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="/companies"
                className="hover:text-blue-400 transition-colors"
              >
                Empresas
              </Link>
              <Link
                href="/zones"
                className="hover:text-blue-400 transition-colors"
              >
                Zonas
              </Link>
              <Link
                href="/users"
                className="hover:text-blue-400 transition-colors"
              >
                Usuarios
              </Link>
              {isAdmin() && (
                <Link
                  href="/admin/tenants"
                  className="hover:text-blue-400 transition-colors"
                >
                  Admin
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">
              {user?.username} ({user?.role})
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
            >
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
