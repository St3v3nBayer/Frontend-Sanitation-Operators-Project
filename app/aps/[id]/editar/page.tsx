'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import APSForm from '@/components/aps/APSForm';
import { aps720Client } from '@/lib/api720';
import { APS, APSUpdate } from '@/lib/types';

export default function EditAPSPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { handleError } = useErrorHandler();
  const unwrappedParams = React.use(params);
  
  const [aps, setAPS] = useState<APS | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !user.company_id) {
      router.push('/aps');
      return;
    }
    
    loadAPS();
  }, [unwrappedParams.id, user, router]);

  const loadAPS = async () => {
    const { data, error: fetchError } = await aps720Client.getAPS(parseInt(unwrappedParams.id));

    if (fetchError) {
      setError('No se pudo cargar el APS');
      setLoading(false);
      return;
    }

    if (data) {
      setAPS(data);
    }
    setLoading(false);
  };

  const handleSubmit = async (data: APSUpdate) => {
    try {
      const { error: updateError, errorCode } = await aps720Client.updateAPS(
        parseInt(unwrappedParams.id),
        data
      );

      if (updateError) {
        const { message } = handleError(
          { error: updateError, errorCode },
          { showToast: false, logToConsole: true }
        );
        throw new Error(message);
      }

      // Éxito - redirigir al detalle
      router.push(`/aps/${unwrappedParams.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar el APS');
    }
  };

  const handleCancel = () => {
    router.push(`/aps/${unwrappedParams.id}`);
  };

  if (!user || !user.company_id) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800">
            Debes pertenecer a una empresa para editar un APS.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !aps) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error || 'APS no encontrado'}</p>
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Editar Área de Prestación del Servicio
          </h1>
          <p className="mt-2 text-gray-600">
            Modifica los datos del APS: {aps.name}
          </p>
        </div>

        <APSForm
          initialData={{
            company_id: aps.company_id,
            name: aps.name,
            code: aps.code,
            municipality: aps.municipality,
            department: aps.department,
            distance_to_landfill_km: aps.distance_to_landfill_km,
            centroid_lat: aps.centroid_lat ?? undefined,
            centroid_lon: aps.centroid_lon ?? undefined,
            centroid_calculation_method: aps.centroid_calculation_method,
            unpaved_road_percentage: aps.unpaved_road_percentage,
            landfill_name: aps.landfill_name ?? undefined,
            landfill_location: aps.landfill_location ?? undefined,
            segment: aps.segment,
            billing_type: aps.billing_type,
            billing_frequency: aps.billing_frequency,
            uses_transfer_station: aps.uses_transfer_station,
            transfer_station_distance_km: aps.transfer_station_distance_km ?? undefined,
            is_coastal_municipality: aps.is_coastal_municipality,
          }}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isEdit={true}
        />
      </div>
    </div>
  );
}
