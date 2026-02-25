'use client';

import { useState } from 'react';
import { APSCreate, APSUpdate } from '@/lib/types';
import { getErrorMessage } from '@/lib/errorMessages';
import { ErrorAlert } from '@/components/common/ErrorAlertModern';

interface APSFormProps {
  initialData?: Partial<APSCreate>;
  onSubmit: (data: APSCreate | APSUpdate) => Promise<void>;
  onCancel: () => void;
  isEdit?: boolean;
}

export default function APSForm({ initialData, onSubmit, onCancel, isEdit = false }: APSFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<APSCreate>({
    company_id: initialData?.company_id || 0,
    name: initialData?.name || '',
    code: initialData?.code || '',
    municipality: initialData?.municipality || '',
    department: initialData?.department || '',
    distance_to_landfill_km: initialData?.distance_to_landfill_km || 0,
    centroid_lat: initialData?.centroid_lat,
    centroid_lon: initialData?.centroid_lon,
    centroid_calculation_method: initialData?.centroid_calculation_method || 'manual',
    unpaved_road_percentage: initialData?.unpaved_road_percentage ?? 0, // ← Cambio aquí
    landfill_name: initialData?.landfill_name || '',
    landfill_location: initialData?.landfill_location || '',
    uses_transfer_station: initialData?.uses_transfer_station || false,
    transfer_station_distance_km: initialData?.transfer_station_distance_km ?? 0, // ← Cambio aquí
    segment: initialData?.segment || 2,
    is_coastal_municipality: initialData?.is_coastal_municipality || false,
    billing_type: initialData?.billing_type || 'acueducto',
    billing_frequency: initialData?.billing_frequency || 'monthly',
  });

  const handleChange = (field: keyof APSCreate, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name) newErrors.name = 'El nombre es requerido';
    if (!formData.code) newErrors.code = 'El código es requerido';
    if (!formData.municipality) newErrors.municipality = 'El municipio es requerido';
    if (!formData.department) newErrors.department = 'El departamento es requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};

    if (formData.distance_to_landfill_km <= 0) {
      // Usar getErrorMessage para mapear el código de error a español
      newErrors.distance_to_landfill_km = getErrorMessage('INVALID_DISTANCE', 'La distancia debe ser mayor a 0');
    }

    const unpavedPercentage = formData.unpaved_road_percentage ?? 0; // ← Cambio aquí
    if (unpavedPercentage < 0 || unpavedPercentage > 100) {
      newErrors.unpaved_road_percentage = 'Debe estar entre 0 y 100';
    }

    const transferDistance = formData.transfer_station_distance_km ?? 0; // ← Cambio aquí
    if (formData.uses_transfer_station && transferDistance <= 0) {
      newErrors.transfer_station_distance_km = 'Requerido si usa estación de transferencia';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep2()) return;

    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      setErrors({ submit: getErrorMessage('UNKNOWN_ERROR', 'Error al guardar el APS') });
    } finally {
      setLoading(false);
    }
  };

  const unpavedPercentage = formData.unpaved_road_percentage ?? 0; // ← Cambio aquí
  const effectiveDistance = formData.distance_to_landfill_km * (1 + (unpavedPercentage / 100) * 0.25);

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      {/* Progress Indicator */}
      <div className="mb-10 w-full">
        {/* Steps */}
        <div className="relative flex items-center justify-between">

          {[
            { id: 1, label: "Información Básica" },
            { id: 2, label: "Ubicación y Distancias" },
            { id: 3, label: "Configuración Operativa" }
          ].map((item, index, array) => (

            <div key={item.id} className="relative flex flex-col items-center flex-1">

              {/* Línea conectora */}
              {index !== 0 && (
                <div className="absolute top-5 -left-1/2 w-full h-1 bg-gray-200">
                  <div
                    className={`h-1 transition-all duration-500 ${step > item.id - 1 ? "bg-blue-600 w-full" : "w-0"
                      }`}
                  />
                </div>
              )}

              {/* Círculo */}
              <div
                className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 font-semibold transition-all duration-300
                ${step > item.id
                    ? "bg-blue-600 border-blue-600 text-white scale-105"
                    : step === item.id
                      ? "border-blue-600 text-blue-600 bg-white"
                      : "border-gray-300 text-gray-400 bg-white"
                  }`}
              >
                {step > item.id ? "✓" : item.id}
              </div>

              {/* Label */}
              <span
                className={`mt-3 text-sm text-center transition-colors duration-300
                ${step >= item.id
                    ? "text-blue-600 font-medium"
                    : "text-gray-500"
                  }`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Información Básica */}
      {step === 1 && (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Información Básica del APS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del APS <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                placeholder="Ej: APS Norte Cali"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Código <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) => handleChange('code', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${errors.code ? 'border-red-500' : 'border-gray-300'
                  }`}
                placeholder="Ej: CALI-NOR-001"
              />
              {errors.code && <p className="text-red-500 text-sm mt-1">{errors.code}</p>}
              <p className="text-sm text-gray-500 mt-1">
                Código único del APS
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Municipio <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.municipality}
                onChange={(e) => handleChange('municipality', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${errors.municipality ? 'border-red-500' : 'border-gray-300'
                  }`}
                placeholder="Ej: Cali"
              />
              {errors.municipality && <p className="text-red-500 text-sm mt-1">{errors.municipality}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Departamento <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => handleChange('department', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${errors.department ? 'border-red-500' : 'border-gray-300'
                  }`}
                placeholder="Ej: Valle del Cauca"
              />
              {errors.department && <p className="text-red-500 text-sm mt-1">{errors.department}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ¿Es municipio costero?
              </label>
              <div className="flex items-center gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={formData.is_coastal_municipality === false}
                    onChange={() => handleChange('is_coastal_municipality', false)}
                    className="mr-2"
                  />
                  No
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={formData.is_coastal_municipality === true}
                    onChange={() => handleChange('is_coastal_municipality', true)}
                    className="mr-2"
                  />
                  Sí 🌊
                </label>
              </div>
              {formData.is_coastal_municipality && (
                <p className="text-sm text-blue-600 mt-2">
                  ℹ️ Se aplicará ajuste de salinidad (+1.97%) según Art. 24 Parágrafo 1
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Ubicación y Distancias */}
      {step === 2 && (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ubicación y Distancias
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Distancia al Relleno (km) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={formData.distance_to_landfill_km}
                onChange={(e) => handleChange('distance_to_landfill_km', parseFloat(e.target.value) || 0)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${errors.distance_to_landfill_km ? 'border-red-500' : 'border-gray-300'
                  }`}
              />
              {errors.distance_to_landfill_km && (
                <p className="text-red-500 text-sm mt-1">{errors.distance_to_landfill_km}</p>
              )}
              <p className="text-sm text-gray-500 mt-1">
                Distancia desde el centroide del APS al relleno sanitario
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vías sin Pavimentar (%)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={unpavedPercentage}
                onChange={(e) => handleChange('unpaved_road_percentage', parseFloat(e.target.value) || 0)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${errors.unpaved_road_percentage ? 'border-red-500' : 'border-gray-300'
                  }`}
              />
              {errors.unpaved_road_percentage && (
                <p className="text-red-500 text-sm mt-1">{errors.unpaved_road_percentage}</p>
              )}
              <p className="text-sm text-gray-500 mt-1">
                Porcentaje de vías sin pavimentar (ajusta distancia efectiva)
              </p>
            </div>

            {/* Distancia Efectiva Calculada */}
            <div className="col-span-2 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="font-semibold text-blue-900">Distancia Efectiva</h3>
              </div>
              <p className="text-2xl font-bold text-blue-700">
                {effectiveDistance.toFixed(2)} km
              </p>
              <p className="text-sm text-blue-600 mt-1">
                Incluye ajuste por vías sin pavimentar (×1.25)
              </p>
            </div>

            <div className="col-span-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.uses_transfer_station}
                  onChange={(e) => handleChange('uses_transfer_station', e.target.checked)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm font-medium text-gray-700">
                  Usa Estación de Transferencia
                </span>
              </label>
            </div>

            {formData.uses_transfer_station && (
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Distancia a Estación (km) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.transfer_station_distance_km ?? 0}
                  onChange={(e) => handleChange('transfer_station_distance_km', parseFloat(e.target.value) || 0)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${errors.transfer_station_distance_km ? 'border-red-500' : 'border-gray-300'
                    }`}
                />
                {errors.transfer_station_distance_km && (
                  <p className="text-red-500 text-sm mt-1">{errors.transfer_station_distance_km}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Relleno
              </label>
              <input
                type="text"
                value={formData.landfill_name || ''}
                onChange={(e) => handleChange('landfill_name', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: Relleno Sanitario Navarro"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ubicación del Relleno
              </label>
              <input
                type="text"
                value={formData.landfill_location || ''}
                onChange={(e) => handleChange('landfill_location', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: Cali, Valle del Cauca"
              />
            </div>

            {effectiveDistance > 50 && (
              <div className="col-span-2 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="font-medium text-yellow-900">Alerta Normativa</p>
                    <p className="text-sm text-yellow-700 mt-1">
                      La distancia efectiva supera los 50 km. Se recomienda considerar una estación de transferencia según el Art. 24 de la Resolución 720.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Step 3: Configuración Operativa */}
      {step === 3 && (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Configuración Operativa
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Segmento
              </label>
              <select
                value={formData.segment}
                onChange={(e) => handleChange('segment', parseInt(e.target.value) as 1 | 2)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value={1}>Segmento 1 - Más de 100,000 suscriptores</option>
                <option value={2}>Segmento 2 - Entre 5,000 y 100,000 suscriptores</option>
              </select>
              <p className="text-sm text-gray-500 mt-1">
                Según el número de suscriptores del APS
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Facturación
              </label>
              <select
                value={formData.billing_type}
                onChange={(e) => handleChange('billing_type', e.target.value as 'acueducto' | 'energia')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="acueducto">💧 Con Acueducto</option>
                <option value="energia">⚡ Con Energía</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Frecuencia de Facturación
              </label>
              <select
                value={formData.billing_frequency}
                onChange={(e) => handleChange('billing_frequency', e.target.value as 'monthly' | 'bimonthly')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="monthly">Mensual</option>
                <option value="bimonthly">Bimestral</option>
              </select>
            </div>
          </div>

          {/* Resumen Final */}
          <div className="mt-8 bg-gray-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Resumen de Configuración</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Nombre:</p>
                <p className="font-medium">{formData.name}</p>
              </div>
              <div>
                <p className="text-gray-600">Código:</p>
                <p className="font-medium">{formData.code}</p>
              </div>
              <div>
                <p className="text-gray-600">Ubicación:</p>
                <p className="font-medium">{formData.municipality}, {formData.department}</p>
              </div>
              <div>
                <p className="text-gray-600">Distancia Efectiva:</p>
                <p className="font-medium">{effectiveDistance.toFixed(2)} km</p>
              </div>
              <div>
                <p className="text-gray-600">Segmento:</p>
                <p className="font-medium">{formData.segment === 1 ? 'Segmento 1' : 'Segmento 2'}</p>
              </div>
              <div>
                <p className="text-gray-600">Facturación:</p>
                <p className="font-medium">
                  {formData.billing_type === 'acueducto' ? '💧 Acueducto' : '⚡ Energía'}
                  {' - '}
                  {formData.billing_frequency === 'monthly' ? 'Mensual' : 'Bimestral'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-8 flex justify-between">
        <button
          type="button"
          onClick={step === 1 ? onCancel : handleBack}
          className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
        >
          {step === 1 ? 'Cancelar' : 'Anterior'}
        </button>

        <div className="flex gap-4">
          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Siguiente
            </button>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? 'Guardando...' : isEdit ? 'Actualizar APS' : 'Crear APS'}
            </button>
          )}
        </div>
      </div>

      {errors.submit && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{errors.submit}</p>
        </div>
      )}
    </form>
  );
}