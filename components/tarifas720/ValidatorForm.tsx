'use client';

import { useState } from 'react';
import { TariffCalculationInput, TariffCalculationResult } from '@/lib/types';
import { aps720Client } from '@/lib/api720';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { ErrorAlert } from '@/components/common/ErrorAlertModern';

interface ValidatorFormProps {
  onCalculateComplete: (results: TariffCalculationResult) => void;
  onReset: () => void;
  isLoading?: boolean;
  onFormDataChange?: (data: TariffCalculationInput) => void;
}

const DEFAULT_INPUT: TariffCalculationInput = {
  segment: 1,
  billing_type: 'acueducto',
  has_recycling: false,
  green_area_m2: 0,
  beach_km: 0,
  baskets_count: 0,
  sweep_area_m2: 10000,
  crt_function: 'f1',
  distance_km: 15,
  unpaved_roads_km: 0,
  fleet_age_years: 0,
  is_coastal: false,
  avg_tons_collected: 100,
  tolls_per_ton: 0,
  avg_tons_landfill: 100,
  is_small_landfill: false,
  ctl_scenario: 1,
  leachate_volume_m3: 100,
  tons_per_subscriber_sweep: 0.12,
  tons_per_subscriber_urban: 0.08,
  tons_per_subscriber_recycled: 0.05,
  tons_per_subscriber_rejected: 0.02,
  tons_per_subscriber_non_recoverable: 0.06,
  subsidy_contribution_factor: 0,
  inflation_rate: 0,
};

export default function ValidatorForm({
  onCalculateComplete,
  onReset,
  isLoading: externalLoading = false,
  onFormDataChange,
}: ValidatorFormProps) {
  const [formData, setFormData] = useState<TariffCalculationInput>(DEFAULT_INPUT);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { handleError } = useErrorHandler();

  const handleInputChange = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onFormDataChange?.(newData);
  };

  const handleCalculate = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error: apiError, errorCode } = await aps720Client.simulateTariffValidation({
        input_data: formData,
      });

      if (apiError) {
        const { message } = handleError(
          { error: apiError, errorCode },
          { showToast: false, logToConsole: true }
        );
        setError(message);
        return;
      }

      if (data) {
        onCalculateComplete(data);
      }
    } catch (err) {
      const errorData = err instanceof Error ? err.message : 'Error al calcular tarifa';
      const { message } = handleError({ error: errorData }, { showToast: false });
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData(DEFAULT_INPUT);
    setError(null);
    onReset();
  };

  return (
    <div className="space-y-6">
      {/* Error Banner con componente moderno */}
      {error && (
        <ErrorAlert error={error} onDismiss={() => setError(null)} />
      )}

      {/* Form Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CFT - Costo Fijo */}
        <section className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            CFT - Costo Fijo Total
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Segmento
              </label>
              <select
                value={formData.segment}
                onChange={(e) => handleInputChange('segment', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value={1}>Segmento 1</option>
                <option value={2}>Segmento 2</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de Facturación
              </label>
              <select
                value={formData.billing_type}
                onChange={(e) => handleInputChange('billing_type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="acueducto">Acueducto</option>
                <option value="energia">Energía</option>
              </select>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                checked={formData.has_recycling}
                onChange={(e) => handleInputChange('has_recycling', e.target.checked)}
                className="rounded"
              />
              <label className="ml-2 text-sm text-gray-700">
                ¿Hay aprovechamiento?
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Área Verde (m²)
              </label>
              <input
                type="number"
                value={formData.green_area_m2}
                onChange={(e) => handleInputChange('green_area_m2', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Baskets
              </label>
              <input
                type="number"
                value={formData.baskets_count}
                onChange={(e) => handleInputChange('baskets_count', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* CRT - Recolección y Transporte */}
        <section className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            CRT - Recolección y Transporte
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Función
              </label>
              <select
                value={formData.crt_function}
                onChange={(e) => handleInputChange('crt_function', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="f1">f1 - Directo al relleno</option>
                <option value="f2">f2 - Con estación de transferencia</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Distancia a Relleno (km)
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.distance_km}
                onChange={(e) => handleInputChange('distance_km', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tons/mes Promedio
              </label>
              <input
                type="number"
                step="1"
                value={formData.avg_tons_collected}
                onChange={(e) => handleInputChange('avg_tons_collected', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Km sin pavimentar
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.unpaved_roads_km}
                onChange={(e) => handleInputChange('unpaved_roads_km', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Antigüedad Flota (años)
              </label>
              <input
                type="number"
                value={formData.fleet_age_years}
                onChange={(e) => handleInputChange('fleet_age_years', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                checked={formData.is_coastal}
                onChange={(e) => handleInputChange('is_coastal', e.target.checked)}
                className="rounded"
              />
              <label className="ml-2 text-sm text-gray-700">
                ¿Municipio costero? (+1.97%)
              </label>
            </div>
          </div>
        </section>

        {/* CTL - Lixiviados */}
        <section className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            CTL - Tratamiento Lixiviados
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Escenario (1-5)
              </label>
              <select
                value={formData.ctl_scenario}
                onChange={(e) => handleInputChange('ctl_scenario', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                {[1, 2, 3, 4, 5].map((s) => (
                  <option key={s} value={s}>
                    Escenario {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Volumen Lixiviados (m³/mes)
              </label>
              <input
                type="number"
                step="10"
                value={formData.leachate_volume_m3}
                onChange={(e) => handleInputChange('leachate_volume_m3', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tons en Relleno (promedio/mes)
              </label>
              <input
                type="number"
                step="1"
                value={formData.avg_tons_landfill}
                onChange={(e) => handleInputChange('avg_tons_landfill', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                checked={formData.is_small_landfill}
                onChange={(e) => handleInputChange('is_small_landfill', e.target.checked)}
                className="rounded"
              />
              <label className="ml-2 text-sm text-gray-700">
                ¿Relleno pequeño? (&lt;2,400 ton/mes)
              </label>
            </div>
          </div>
        </section>

        {/* Toneladas por Suscriptor */}
        <section className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Toneladas por Suscriptor
          </h3>
          
          <div className="space-y-3 text-sm">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Barrido
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_per_subscriber_sweep}
                onChange={(e) => handleInputChange('tons_per_subscriber_sweep', parseFloat(e.target.value))}
                className="w-full px-2 py-1 border border-gray-300 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Limpieza Urbana
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_per_subscriber_urban}
                onChange={(e) => handleInputChange('tons_per_subscriber_urban', parseFloat(e.target.value))}
                className="w-full px-2 py-1 border border-gray-300 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Recicladas
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_per_subscriber_recycled}
                onChange={(e) => handleInputChange('tons_per_subscriber_recycled', parseFloat(e.target.value))}
                className="w-full px-2 py-1 border border-gray-300 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Rechazo
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_per_subscriber_rejected}
                onChange={(e) => handleInputChange('tons_per_subscriber_rejected', parseFloat(e.target.value))}
                className="w-full px-2 py-1 border border-gray-300 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                No Aprovechables
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_per_subscriber_non_recoverable}
                onChange={(e) => handleInputChange('tons_per_subscriber_non_recoverable', parseFloat(e.target.value))}
                className="w-full px-2 py-1 border border-gray-300 rounded"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2">
        <button
          onClick={handleCalculate}
          disabled={loading || externalLoading}
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium transition"
        >
          {loading || externalLoading ? '⏳ Calculando...' : '🧮 Calcular Tarifa'}
        </button>
        <button
          onClick={resetForm}
          className="w-full px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
        >
          ↺ Limpiar
        </button>
      </div>
    </div>
  );
}
