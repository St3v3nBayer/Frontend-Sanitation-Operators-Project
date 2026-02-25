'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';
import { Company } from '@/lib/types';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { ErrorAlert } from '@/components/common/ErrorAlertModern';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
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
  const { handleError } = useErrorHandler();
  const [formData, setFormData] = useState({
    name: '',
    nit: '',
  });

  useEffect(() => {
    if (company) {
      setFormData({
        name: company.name,
        nit: company.nit,
      });
    } else {
      setFormData({
        name: '',
        nit: '',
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
        const { message } = handleError(
          { error: response.error, errorCode: response.errorCode },
          { showToast: false, logToConsole: true }
        );
        setError(message);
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

        {error && <ErrorAlert error={error} onDismiss={() => setError(null)} />}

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

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="secondary" onClick={onClose}>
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
