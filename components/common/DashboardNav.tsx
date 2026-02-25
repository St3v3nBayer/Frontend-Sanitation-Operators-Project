'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { Button } from '@/components/common/Button';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function DashboardNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout, isSystemAdmin, isCompanyAdmin } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const isActive = (path: string) => {
    return pathname?.startsWith(path);
  };

  const getLinkClasses = (path: string) => {
    const baseClasses = "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300";
    if (isActive(path)) {
      return `${baseClasses} bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/50`;
    }
    return `${baseClasses} text-gray-400 hover:text-white hover:bg-gray-800/50`;
  };

  const getMobileLinkClasses = (path: string) => {
    const baseClasses = "px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 block w-full text-left";
    if (isActive(path)) {
      return `${baseClasses} bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg`;
    }
    return `${baseClasses} text-gray-400 hover:text-white hover:bg-gray-800/50`;
  };

  const getUserRole = (): 'SYSTEM' | 'ADMIN' | 'USER' => {
    if (!user) return 'USER';
    const role = user.role?.toUpperCase();
    if (role === 'SYSTEM') return 'SYSTEM';
    if (role === 'ADMIN') return 'ADMIN';
    return 'USER';
  };

  const userRole = getUserRole();

  const getRoleColor = () => {
    switch (userRole) {
      case 'SYSTEM':
        return 'from-purple-600 to-purple-400';
      case 'ADMIN':
        return 'from-blue-600 to-cyan-500';
      default:
        return 'from-green-600 to-emerald-500';
    }
  };

  const getRoleBgColor = () => {
    switch (userRole) {
      case 'SYSTEM':
        return 'bg-purple-500/20 border border-purple-500/30';
      case 'ADMIN':
        return 'bg-blue-500/20 border border-blue-500/30';
      default:
        return 'bg-green-500/20 border border-green-500/30';
    }
  };

  return (
    <>
      <nav className="bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 text-white shadow-xl border-b border-gray-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-500/50">
                🛡️
              </div>
              <div className="hidden sm:block">
                <div className="text-lg font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  SanitationOps
                </div>
                <div className="text-xs text-gray-500">CRA 720 de 2015</div>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex gap-2">
              <Link href="/dashboard" className={getLinkClasses('/dashboard')}>
                📊 Dashboard
              </Link>

              {(userRole === 'SYSTEM' || userRole === 'ADMIN' || userRole === 'USER') && (
                <Link href="/aps" className={getLinkClasses('/aps')}>
                  📍 APS
                </Link>
              )}

              <Link href="/tarifas720" className={getLinkClasses('/tarifas720')}>
                💰 Tarifas
              </Link>

              {userRole === 'SYSTEM' && (
                <Link href="/companies" className={getLinkClasses('/companies')}>
                  🏢 Empresas
                </Link>
              )}

              {(userRole === 'SYSTEM' || userRole === 'ADMIN') && (
                <Link href="/users" className={getLinkClasses('/users')}>
                  👥 Usuarios
                </Link>
              )}
            </div>

            {/* Desktop User Menu Icon */}
            <div
              className="relative hidden lg:block"
              onMouseEnter={() => setUserMenuOpen(true)}
              onMouseLeave={() => setUserMenuOpen(false)}
            >
              <button
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white transition-all duration-300 ${'bg-gradient-to-br ' + getRoleColor()}`}
              >
                {user?.username?.charAt(0).toUpperCase()}
              </button>

              {/* Dropdown Menu */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-0 w-48 bg-gradient-to-b from-slate-900 via-gray-900 to-slate-900 rounded-lg shadow-2xl border border-gray-800 p-3 space-y-3 animate-fadeInDown z-50">
                  {/* User Info */}
                  <div>
                    <div className="text-white font-semibold text-xs capitalize truncate">{user?.username}</div>
                    <div className="text-xs text-gray-400 truncate">{user?.email}</div>
                  </div>

                  {/* Role Badge */}
                  <div className={`px-2 py-1 rounded-lg ${getRoleBgColor()} text-center`}>
                    <div className={`text-xs font-bold bg-gradient-to-r ${getRoleColor()} bg-clip-text text-transparent`}>
                      {userRole}
                    </div>
                  </div>
                  {/* Logout Button */}
                  <button
                    onClick={() => {
                      handleLogout();
                      setUserMenuOpen(false);
                    }}
                    className="w-full px-2 py-1 rounded-lg font-medium text-xs transition-all duration-300 bg-red-600/20 border border-red-600/30 text-red-300 hover:bg-red-600/30 hover:text-red-200"
                  >
                    Cerrar
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Sidebar */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
            <div
              className="fixed left-0 top-16 bottom-0 w-screen h-screen bg-gradient-to-b from-slate-900 via-gray-900 to-slate-900 border-r border-gray-800 overflow-y-auto shadow-2xl animate-slideInLeft"
              onClick={(e) => e.stopPropagation()}
            >
              {/* User Profile Card */}
              <div className={`m-4 p-4 rounded-xl ${getRoleBgColor()} backdrop-blur-sm`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getRoleColor()} flex items-center justify-center text-lg font-bold`}>
                    {user?.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-white text-sm">{user?.username}</div>
                    <div className="text-xs text-gray-400">{user?.email}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className={`flex-1 px-3 py-2 rounded-lg bg-black/20 text-center`}>
                    <div className="text-xs text-gray-400">Rol</div>
                    <div className="text-xs font-bold text-white">{userRole}</div>
                  </div>                  
                </div>
              </div>

              {/* Mobile Menu Items */}
              <div className="p-4 space-y-2">
                <div className="text-xs font-semibold text-gray-500 uppercase px-2 mb-3">Navegación</div>

                <Link
                  href="/dashboard"
                  className={getMobileLinkClasses('/dashboard')}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  📊 Dashboard
                </Link>

                {(userRole === 'SYSTEM' || userRole === 'ADMIN' || userRole === 'USER') && (
                  <Link
                    href="/aps"
                    className={getMobileLinkClasses('/aps')}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    📍 APS
                  </Link>
                )}

                <Link
                  href="/tarifas720"
                  className={getMobileLinkClasses('/tarifas720')}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  💰 Tarifas CRA 720
                </Link>

                {userRole === 'SYSTEM' && (
                  <>
                    <div className="text-xs font-semibold text-gray-500 uppercase px-2 mt-4 mb-2">Administración</div>
                    <Link
                      href="/companies"
                      className={getMobileLinkClasses('/companies')}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      🏢 Empresas
                    </Link>
                  </>
                )}

                {(userRole === 'SYSTEM' || userRole === 'ADMIN') && (
                  <Link
                    href="/users"
                    className={getMobileLinkClasses('/users')}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    👥 Usuarios
                  </Link>
                )}

                <div className="pt-4 border-t border-gray-800 mt-4">
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full px-4 py-3 bg-red-600/20 border border-red-600/30 text-red-400 rounded-lg hover:bg-red-600/30 transition-all font-medium text-sm"
                  >
                    Cerrar Sesión
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      <style jsx>{`
        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes fadeInDown {
          from {
            transform: translateY(-10px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.3s ease-out;
        }

        .animate-fadeInDown {
          animation: fadeInDown 0.2s ease-out;
        }
      `}</style>
    </>
  );
}
