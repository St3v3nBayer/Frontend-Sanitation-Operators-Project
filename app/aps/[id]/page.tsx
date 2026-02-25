'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { APS, APSSummary } from '@/lib/types';
import { aps720Client } from '@/lib/api720';
import { formatNumber, getSegmentName } from '@/lib/utils/formatters';
import Link from 'next/link';

export default function APSDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const unwrappedParams = React.use(params);
  const [summary, setSummary] = useState<APSSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [unwrappedParams.id, user]);

  const loadData = async () => {
    const { data, error } = await aps720Client.getAPSSummary(parseInt(unwrappedParams.id));

    if (error) {
      setError(error);
    } else if (data) {
      setSummary(data);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">Error: {error || 'APS no encontrado'}</p>
          <button
            onClick={() => router.push('/aps')}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Volver a la lista
          </button>
        </div>
      </div>
    );
  }

  const aps = summary.aps;
  const effectiveDistance = summary.effective_distance_km;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{aps.name}</h1>
              <p className="mt-2 text-gray-600">{aps.code}</p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/aps/${aps.id}/editar`}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Editar
              </Link>
              <Link
                href={`/aps/${aps.id}/datos`}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Registrar Datos
              </Link>
            </div>
          </div>
        </div>

        {/* Main Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Ubicación</h3>
            <p className="text-lg font-semibold text-gray-900">{aps.municipality}</p>
            <p className="text-sm text-gray-600">{aps.department}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Distancia Efectiva</h3>
            <p className="text-lg font-semibold text-gray-900">{formatNumber(effectiveDistance, 1)} km</p>
            <p className="text-sm text-gray-600">Al relleno sanitario</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Segmento</h3>
            <p className="text-lg font-semibold text-gray-900">{getSegmentName(aps.segment)}</p>
          </div>
        </div>

        {/* Detailed Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Información del Relleno</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm font-medium text-gray-500">Nombre</dt>
                <dd className="mt-1 text-sm text-gray-900">{aps.landfill_name || '-'}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Ubicación</dt>
                <dd className="mt-1 text-sm text-gray-900">{aps.landfill_location || '-'}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Distancia</dt>
                <dd className="mt-1 text-sm text-gray-900">{formatNumber(aps.distance_to_landfill_km, 1)} km</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Vías sin pavimentar</dt>
                <dd className="mt-1 text-sm text-gray-900">{aps.unpaved_road_percentage}%</dd>
              </div>
            </dl>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Configuración Operativa</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm font-medium text-gray-500">Facturación</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {aps.billing_type === 'acueducto' ? '💧 Acueducto' : '⚡ Energía'}
                  {' - '}
                  {aps.billing_frequency === 'monthly' ? 'Mensual' : 'Bimestral'}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Estación de Transferencia</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {aps.uses_transfer_station ? 'Sí' : 'No'}
                  {aps.uses_transfer_station && aps.transfer_station_distance_km && (
                    <span className="text-gray-600"> ({formatNumber(aps.transfer_station_distance_km, 1)} km)</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Municipio Costero</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {aps.is_coastal_municipality ? '🌊 Sí (ajuste +1.97%)' : 'No'}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Averages */}
        {summary.six_month_averages && (
          <div className="mt-6 bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Promedios de 6 Meses</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-500">Suscriptores</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatNumber(summary.six_month_averages.num_subscribers_total || 0, 0)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Toneladas No Aprovechables</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatNumber(summary.six_month_averages.tons_collected_non_recyclable || 0, 2)} ton
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Disposición Final</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatNumber(summary.six_month_averages.tons_received_landfill || 0, 2)} ton
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Meses Registrados</p>
                <p className="text-lg font-semibold text-gray-900">
                  {summary.total_months_registered}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}