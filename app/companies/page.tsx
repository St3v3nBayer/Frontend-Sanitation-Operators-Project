'use client';

import { useState } from 'react';
import { DashboardNav } from '@/components/common/DashboardNav';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { CompanyList } from '@/components/companies/CompanyList';
import { CompanyModal } from '@/components/companies/CompanyModal';
import { Button } from '@/components/common/Button';
import { Company } from '@/lib/types';
import { Plus } from 'lucide-react';

export default function CompaniesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleOpenModal = (company?: Company) => {
    setSelectedCompany(company || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCompany(null);
  };

  const handleSaveCompany = (company: Company) => {
    setRefreshTrigger((prev) => prev + 1);
    handleCloseModal();
  };

  return (
    <ProtectedRoute requiredRole="system">
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Empresas</h1>
          <Button onClick={() => handleOpenModal()}>
            <Plus size={20} className="mr-2" />
            Nueva Empresa
          </Button>
        </div>

        <CompanyList onEdit={handleOpenModal} refreshTrigger={refreshTrigger} />

        <CompanyModal
          isOpen={isModalOpen}
          company={selectedCompany}
          onClose={handleCloseModal}
          onSave={handleSaveCompany}
        />
      </main>
    </ProtectedRoute>
  );
}
