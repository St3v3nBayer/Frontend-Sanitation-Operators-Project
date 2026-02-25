'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MonthlyDataForm from '@/components/aps/MonthlyDataForm';
import { aps720Client } from '@/lib/api720';
import { APSMonthlyDataCreate, APS } from '@/lib/types';

export default function RegistrarDatosPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = React.use(params);
  const router = useRouter();
  const [aps, setAPS] = useState<APS | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAPS();
  }, [unwrappedParams.id]);

  const loadAPS = async () => {
    const { data } = await aps720Client.getAPS(parseInt(unwrappedParams.id));
    if (data) {
      setAPS(data);
    }
    setLoading(false);
  };

  const handleSubmit = async (data: APSMonthlyDataCreate) => {
    const { error } = await aps720Client.createMonthlyData(parseInt(unwrappedParams.id), data);

    if (error) {
      throw new Error(error);
    }

    alert('Datos guardados exitosamente');
    router.push(`/aps/${unwrappedParams.id}`);
  };

  const handleCancel = () => {
    router.push(`/aps/${unwrappedParams.id}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!aps) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">APS no encontrado</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MonthlyDataForm
          apsId={aps.id}
          apsName={aps.name}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}