'use client';

import Link from 'next/link';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Truck, BarChart3, Users, Lock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-2xl font-bold">🚛 SanitationOps</div>
          <div className="flex gap-4">
            <Link href="/login" className="hover:text-blue-400">Iniciar Sesión</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Gestiona tu operación de saneamiento
            </h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Solución integral para operadores de servicios de saneamiento en Colombia y Latinoamérica
            </p>
            <Link href="/login">
              <Button variant="secondary">
                Comenzar Ahora
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Características</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <Card>
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 mb-4">
              <Truck className="text-blue-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Multi-tenant</h3>
            <p className="text-gray-600">Soporta múltiples empresas operadoras en un único sistema centralizado</p>
          </Card>

          <Card>
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-100 mb-4">
              <BarChart3 className="text-green-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Análisis Real-time</h3>
            <p className="text-gray-600">Dashboards y reportes en tiempo real de tus operaciones</p>
          </Card>

          <Card>
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-purple-100 mb-4">
              <Users className="text-purple-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Gestión de Usuarios</h3>
            <p className="text-gray-600">Control granular de permisos y roles para tu equipo</p>
          </Card>

          <Card>
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-red-100 mb-4">
              <Lock className="text-red-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Seguridad Enterprise</h3>
            <p className="text-gray-600">Autenticación JWT y encriptación de datos en tránsito y reposo</p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">¿Listo para optimizar tu operación?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Únete a operadores que ya confían en SanitationOps
          </p>
          <Link href="/login">
            <Button>Iniciar Sesión Ahora</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2026 SanitationOps. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

