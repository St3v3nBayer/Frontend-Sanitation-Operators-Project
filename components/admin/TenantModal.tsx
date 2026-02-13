'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';
import { Tenant } from '@/lib/types';
import { Button } from '@/components/common/Button';
import { Alert, Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';

interface TenantModalProps {
  isOpen: boolean;
  tenant?: Tenant | null;
  onClose: () => void;
  onSave: (tenant: Tenant) => void;
}

export function TenantModal({ isOpen, tenant, onClose, onSave }: TenantModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    nit: '',
    database_url: '',
  });

  useEffect(() => {
    if (tenant) {
      setFormData({
        name: tenant.name,
        nit: tenant.nit,
        database_url: tenant.database_url || '',
      });
    } else {
      setFormData({ name: '', nit: '', database_url: '' });
    }
    setError(null);
  }, [tenant, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      let response;
      if (tenant?.id) {
        response = await apiClient.updateTenant(tenant.id, {
          name: formData.name,
          nit: formData.nit,
          database_url: formData.database_url,
        });
      } else {
        response = await apiClient.createTenant(formData);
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
          {tenant?.id ? 'Editar Tenant' : 'Nuevo Tenant'}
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
            label="URL Base de Datos"
            value={formData.database_url}
            onChange={(e) => setFormData({ ...formData, database_url: e.target.value })}
            required
          />

          <div className="flex gap-2 justify-end">
            <Button variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button loading={isLoading} disabled={isLoading}>
              {tenant?.id ? 'Actualizar' : 'Crear'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
