'use client';

import { useState } from 'react';
import { DashboardNav } from '@/components/common/DashboardNav';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { TenantList } from '@/components/admin/TenantList';
import { TenantModal } from '@/components/admin/TenantModal';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Tenant } from '@/lib/types';
import { Plus } from 'lucide-react';

export default function AdminTenantsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleOpenModal = (tenant?: Tenant) => {
    setSelectedTenant(tenant || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTenant(null);
  };

  const handleSaveTenant = (tenant: Tenant) => {
    setRefreshTrigger((prev) => prev + 1);
    handleCloseModal();
  };

  return (
    <ProtectedRoute adminOnly>
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Administración de Tenants</h1>
          <Button onClick={() => handleOpenModal()}>
            <Plus size={20} className="mr-2" />
            Nuevo Tenant
          </Button>
        </div>

        <TenantList onEdit={handleOpenModal} refreshTrigger={refreshTrigger} />

        <TenantModal
          isOpen={isModalOpen}
          tenant={selectedTenant}
          onClose={handleCloseModal}
          onSave={handleSaveTenant}
        />
      </main>
    </ProtectedRoute>
  );
}
