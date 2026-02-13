'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';
import { Company } from '@/lib/types';
import { Button } from '@/components/common/Button';
import { Alert, Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';

interface CompanyModalProps {
  isOpen: boolean;
  company?: Company | null;
  onClose: () => void;
  onSave: (company: Company) => void;
}

export function CompanyModal({ isOpen, company, onClose, onSave }: CompanyModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    nit: '',
    address: '',
    phone: '',
    email: '',
  });

  useEffect(() => {
    if (company) {
      setFormData({
        name: company.name,
        nit: company.nit,
        address: company.address,
        phone: company.phone,
        email: company.email,
      });
    } else {
      setFormData({
        name: '',
        nit: '',
        address: '',
        phone: '',
        email: '',
      });
    }
    setError(null);
  }, [company, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      let response;
      if (company?.id) {
        response = await apiClient.updateCompany(company.id, formData);
      } else {
        response = await apiClient.createCompany(formData);
      }

      if (response.error) {
        setError(response.error);
      } else if (response.data) {
        onSave(response.data);
        onClose();
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">
          {company?.id ? 'Editar Empresa' : 'Nueva Empresa'}
        </h2>

        {error && <Alert type="error" message={error} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nombre"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <Input
            label="NIT"
            value={formData.nit}
            onChange={(e) => setFormData({ ...formData, nit: e.target.value })}
            required
          />

          <Input
            label="Dirección"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            required
          />

          <Input
            label="Teléfono"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />

          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          <div className="flex gap-2 justify-end">
            <Button variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button loading={isLoading} disabled={isLoading}>
              {company?.id ? 'Actualizar' : 'Crear'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
