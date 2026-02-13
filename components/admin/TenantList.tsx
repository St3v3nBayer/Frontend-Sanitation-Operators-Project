'use client';

import { useState, useEffect } from 'react';
import { Tenant } from '@/lib/types';
import { apiClient } from '@/lib/api';
import { Button } from '@/components/common/Button';
import { Card, Alert } from '@/components/common/Card';
import { Trash2, Edit2, Plus } from 'lucide-react';

interface TenantListProps {
  onEdit: (tenant: Tenant) => void;
  refreshTrigger?: number;
}

export function TenantList({ onEdit, refreshTrigger }: TenantListProps) {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTenants();
  }, [refreshTrigger]);

  const fetchTenants = async () => {
    setIsLoading(true);
    setError(null);
    const { data, error: apiError } = await apiClient.getTenants();

    if (apiError) {
      setError(apiError);
    } else {
      setTenants(data || []);
    }
    setIsLoading(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este tenant?')) return;

    const { error } = await apiClient.deleteTenant(id);
    if (error) {
      setError(error);
    } else {
      setTenants(tenants.filter((t) => t.id !== id));
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">Cargando...</div>;
  }

  return (
    <div>
      {error && <Alert type="error" message={error} onClose={() => setError(null)} />}

      <div className="grid gap-4">
        {tenants.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500">No hay tenants aún</p>
          </Card>
        ) : (
          tenants.map((tenant) => (
            <Card key={tenant.id}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{tenant.name}</h3>
                  <p className="text-sm text-gray-600">NIT: {tenant.nit}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {tenant.active ? '✓ Activo' : '✗ Inactivo'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onEdit(tenant)}
                  >
                    <Edit2 size={16} />
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(tenant.id)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
