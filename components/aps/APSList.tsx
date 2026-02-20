'use client';

import { useState, useEffect } from 'react';
import { APS } from '@/lib/types';
import { aps720Client } from '@/lib/api720';
import APSCard from './APSCard';

interface APSListProps {
  companyId: number;
  onEdit?: (aps: APS) => void;
  onDelete?: (aps: APS) => void;
}

export default function APSList({ companyId, onEdit, onDelete }: APSListProps) {
  const [apsList, setAPSList] = useState<APS[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('');
  const [showInactive, setShowInactive] = useState(false);

  useEffect(() => {
    loadAPS();
  }, [companyId, showInactive]);

  const loadAPS = async () => {
    setLoading(true);
    setError(null);
    
    const { data, error } = await aps720Client.getAPSByCompany(companyId, !showInactive);
    
    if (error) {
      setError(error);
    } else if (data) {
      setAPSList(data);
    }
    
    setLoading(false);
  };

  const filteredAPS = apsList.filter(aps =>
    aps.name.toLowerCase().includes(filter.toLowerCase()) ||
    aps.code.toLowerCase().includes(filter.toLowerCase()) ||
    aps.municipality.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Error al cargar APS: {error}</p>
        <button
          onClick={loadAPS}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar por nombre, código o municipio..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <svg
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Show Inactive Toggle */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="show-inactive"
              checked={showInactive}
              onChange={(e) => setShowInactive(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="show-inactive" className="text-sm text-gray-700">
              Mostrar inactivos
            </label>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>
            <strong className="text-gray-900">{filteredAPS.length}</strong> APS{' '}
            {filter && 'encontrados'}
          </span>
          {filteredAPS.length !== apsList.length && (
            <span className="text-gray-400">
              de {apsList.length} total
            </span>
          )}
        </div>
      </div>

      {/* APS Grid */}
      {filteredAPS.length === 0 ? (
        <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-400 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {filter ? 'No se encontraron APS' : 'No hay APS registrados'}
          </h3>
          <p className="text-gray-600">
            {filter
              ? 'Intenta con otros términos de búsqueda'
              : 'Crea tu primer Área de Prestación del Servicio para empezar'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAPS.map((aps) => (
            <APSCard
              key={aps.id}
              aps={aps}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
