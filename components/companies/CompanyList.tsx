'use client';

import { useState, useEffect } from 'react';
import { Company } from '@/lib/types';
import { apiClient } from '@/lib/api';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { ErrorAlert } from '@/components/common/ErrorAlertModern';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Trash2, Edit2 } from 'lucide-react';

interface CompanyListProps {
  onEdit: (company: Company) => void;
  refreshTrigger?: number;
}

export function CompanyList({ onEdit, refreshTrigger }: CompanyListProps) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { handleError } = useErrorHandler();

  useEffect(() => {
    fetchCompanies();
  }, [refreshTrigger]);

  const fetchCompanies = async () => {
    setIsLoading(true);
    setError(null);
    const { data, error: apiError } = await apiClient.getCompanies();

    if (apiError) {
      setError(apiError);
    } else {
      setCompanies(data || []);
    }
    setIsLoading(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta empresa?')) return;

    const { error } = await apiClient.deleteCompany(id);
    if (error) {
      setError(error);
    } else {
      setCompanies(companies.filter((c) => c.id !== id));
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">Cargando empresas...</div>;
  }

  return (
    <div>
      <ErrorAlert error={error} onDismiss={() => setError(null)} />

      <div className="grid gap-4">
        {companies.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500">No hay empresas registradas</p>
          </Card>
        ) : (
          companies.map((company) => (
            <Card key={company.id}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{company.name}</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mt-2">
                    <p><strong>NIT:</strong> {company.nit}</p>
                    <p><strong>Estado:</strong> {company.is_active ? '✓ Activa' : '✗ Inactiva'}</p>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onEdit(company)}
                  >
                    <Edit2 size={16} />
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(company.id)}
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
