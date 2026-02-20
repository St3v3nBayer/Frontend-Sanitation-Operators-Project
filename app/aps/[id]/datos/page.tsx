'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MonthlyDataForm from '@/components/aps/MonthlyDataForm';
import { aps720Client } from '@/lib/api720';
import { APSMonthlyDataCreate, APS } from '@/lib/types';

export default function RegistrarDatosPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [aps, setAPS] = useState<APS | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAPS();
  }, [params.id]);

  const loadAPS = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      aps720Client.setToken(token);
    }

    const { data } = await aps720Client.getAPS(parseInt(params.id));
    if (data) {
      setAPS(data);
    }
    setLoading(false);
  };

  const handleSubmit = async (data: APSMonthlyDataCreate) => {
    const { error } = await aps720Client.createMonthlyData(parseInt(params.id), data);

    if (error) {
      throw new Error(error);
    }

    alert('Datos guardados exitosamente');
    router.push(`/aps/${params.id}`);
  };

  const handleCancel = () => {
    router.push(`/aps/${params.id}`);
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