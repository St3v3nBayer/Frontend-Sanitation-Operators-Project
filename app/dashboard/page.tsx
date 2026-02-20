'use client';

import Link from 'next/link';
import { useInitializeAPI } from '@/hooks/useInitializeAPI';
import { useState, useEffect } from 'react';
import { DashboardNav } from '@/components/common/DashboardNav';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { apiClient } from '@/lib/api';
import { Building2, Users, MapPin, DollarSign } from 'lucide-react';

export default function DashboardPage() {
  const [companyCount, setCompanyCount] = useState(0);
  const [zoneCount, setZoneCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [tariffCount, setTariffCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [companiesRes, usersRes] = await Promise.all([
        apiClient.getCompanies(),
        apiClient.getUsers(),
      ]);
      setCompanyCount(companiesRes.data?.length || 0);
      setUserCount(usersRes.data?.length || 0);
      setIsLoading(false);
    };
    fetchData();
  }, []);
  useInitializeAPI();
  return (
    <ProtectedRoute>
      <DashboardNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-600 text-sm font-medium">Empresas Registradas</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {isLoading ? '-' : companyCount}
                </p>
              </div>
              <Building2 className="text-blue-500 opacity-20" size={40} />
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-600 text-sm font-medium">Usuarios</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {isLoading ? '-' : userCount}
                </p>
              </div>
              <Users className="text-green-500 opacity-20" size={40} />
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-600 text-sm font-medium">Zonas</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {isLoading ? '-' : zoneCount}
                </p>
              </div>
              <MapPin className="text-purple-500 opacity-20" size={40} />
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-600 text-sm font-medium">Tarifas</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {isLoading ? '-' : tariffCount}
                </p>
              </div>
              <DollarSign className="text-orange-500 opacity-20" size={40} />
            </div>
          </Card>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <h3 className="text-lg font-bold mb-4">Gestión de Empresas</h3>
            <p className="text-gray-600 mb-4">
              Crea y administra las empresas que operan en tu plataforma.
            </p>
            <Link href="/companies">
              <Button variant="primary" className="w-full">
                Ver Empresas
              </Button>
            </Link>
          </Card>

          <Card>
            <h3 className="text-lg font-bold mb-4">Gestión de Zonas</h3>
            <p className="text-gray-600 mb-4">
              Define y administra las zonas de cobertura de servicio.
            </p>
            <Link href="/zones">
              <Button variant="primary" className="w-full">
                Ver Zonas
              </Button>
            </Link>
          </Card>

          <Card>
            <h3 className="text-lg font-bold mb-4">Gestión de Usuarios</h3>
            <p className="text-gray-600 mb-4">
              Administra usuarios y permisos de tu equipo de trabajo.
            </p>
            <Link href="/users">
              <Button variant="primary" className="w-full">
                Ver Usuarios
              </Button>
            </Link>
          </Card>

          <Card>
            <h3 className="text-lg font-bold mb-4">Gestión de Tarifas</h3>
            <p className="text-gray-600 mb-4">
              Define fórmulas y cálculos de tarifas para tus servicios.
            </p>
            <Link href="/tariffs">
              <Button variant="primary" className="w-full">
                Ver Tarifas
              </Button>
            </Link>
          </Card>
        </div>

        <Card>
          <h2 className="text-xl font-bold mb-4">Bienvenido a SanitationOps</h2>
          <p className="text-gray-600">
            Una solución integral para gestionar operaciones de saneamiento en operadores de servicios.
            Administra tus empresas, zonas de cobertura y cálculos de tarifas de forma centralizada.
          </p>
        </Card>
      </main>
    </ProtectedRoute>
  );
}
