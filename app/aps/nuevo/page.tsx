'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { useToast } from '@/hooks/useToast';
import APSForm from '@/components/aps/APSForm';
import { aps720Client } from '@/lib/api720';
import { APSCreate, APSUpdate } from '@/lib/types';

export default function NuevoAPSPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { handleError } = useErrorHandler();
  const { addToast } = useToast();

  const handleSubmit = async (data: APSCreate | APSUpdate) => {
    const { data: result, error, errorCode } = await aps720Client.createAPS(data as APSCreate);

    if (error) {
      const { message } = handleError(
        { error, errorCode },
        { showToast: true }
      );
      throw new Error(message);
    }

    addToast('APS creado exitosamente', 'success');
    router.push('/aps');
  };

  const handleCancel = () => {
    router.push('/aps');
  };

  if (!user || !user.company_id) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800">
            Debes pertenecer a una empresa para crear APS.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Crear Nueva Área de Prestación del Servicio
          </h1>
          <p className="mt-2 text-gray-600">
            Complete el siguiente formulario para registrar un nuevo APS
          </p>
        </div>

        <APSForm
          initialData={{ company_id: user.company_id }}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}