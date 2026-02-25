'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { useToast } from '@/hooks/useToast';
import APSList from '@/components/aps/APSList';
import { APS } from '@/lib/types';
import { aps720Client } from '@/lib/api720';

export default function APSPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { addToast } = useToast();
  const { handleError } = useErrorHandler();
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (aps: APS) => {
    router.push(`/aps/${aps.id}/editar`);
  };

  const handleDelete = async (aps: APS) => {
    if (!confirm(`¿Estás seguro de que deseas desactivar el APS "${aps.name}"?`)) {
      return;
    }

    const { error, errorCode } = await aps720Client.deleteAPS(aps.id);

    if (error) {
      const { message } = handleError(
        { error, errorCode },
        { showToast: true }
      );
      return;
    }

    addToast(`APS "${aps.name}" desactivado correctamente`, 'success');
    // Forzar reload de la lista
    setRefreshKey(prev => prev + 1);
  };

  if (!user || !user.company_id) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800">
            Debes pertenecer a una empresa para ver las Áreas de Prestación del Servicio.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Áreas de Prestación del Servicio
            </h1>
            <p className="mt-2 text-gray-600">
              Gestiona las APS de tu empresa según la Resolución CRA 720 de 2015
            </p>
          </div>
          
          <button
            onClick={() => router.push('/aps/nuevo')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Crear APS
          </button>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">APS Activos</p>
              <p className="text-3xl font-bold mt-2">-</p>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Datos Completos</p>
              <p className="text-3xl font-bold mt-2">-</p>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Cálculos Este Mes</p>
              <p className="text-3xl font-bold mt-2">-</p>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* APS List */}
      <APSList
        key={refreshKey}
        companyId={user.company_id}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
