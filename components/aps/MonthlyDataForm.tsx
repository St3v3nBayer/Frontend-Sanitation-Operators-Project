'use client';

import { useState } from 'react';
import { APSMonthlyDataCreate } from '@/lib/types';
import { getErrorMessage } from '@/lib/errorMessages';
import { ErrorAlert } from '@/components/common/ErrorAlertModern';
import { getCurrentPeriod } from '@/lib/utils/formatters';

interface MonthlyDataFormProps {
  apsId: number;
  apsName: string;
  initialData?: Partial<APSMonthlyDataCreate>;
  onSubmit: (data: APSMonthlyDataCreate) => Promise<void>;
  onCancel: () => void;
}

export default function MonthlyDataForm({ 
  apsId, 
  apsName, 
  initialData, 
  onSubmit, 
  onCancel 
}: MonthlyDataFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<APSMonthlyDataCreate>({
    aps_id: apsId,
    period: initialData?.period || getCurrentPeriod(),
    num_subscribers_total: initialData?.num_subscribers_total || 0,
    num_subscribers_occupied: initialData?.num_subscribers_occupied || 0,
    num_subscribers_vacant: initialData?.num_subscribers_vacant || 0,
    num_subscribers_large_producers: initialData?.num_subscribers_large_producers || 0,
    subscribers_stratum_1: initialData?.subscribers_stratum_1 || 0,
    subscribers_stratum_2: initialData?.subscribers_stratum_2 || 0,
    subscribers_stratum_3: initialData?.subscribers_stratum_3 || 0,
    subscribers_stratum_4: initialData?.subscribers_stratum_4 || 0,
    subscribers_stratum_5: initialData?.subscribers_stratum_5 || 0,
    subscribers_stratum_6: initialData?.subscribers_stratum_6 || 0,
    subscribers_commercial: initialData?.subscribers_commercial || 0,
    tons_collected_non_recyclable: initialData?.tons_collected_non_recyclable || 0,
    tons_collected_sweeping: initialData?.tons_collected_sweeping || 0,
    tons_collected_urban_cleaning: initialData?.tons_collected_urban_cleaning || 0,
    tons_collected_recyclable: initialData?.tons_collected_recyclable || 0,
    tons_rejection_recycling: initialData?.tons_rejection_recycling || 0,
    trees_pruned: initialData?.trees_pruned || 0,
    cost_tree_pruning: initialData?.cost_tree_pruning || 0,
    grass_area_cut_m2: initialData?.grass_area_cut_m2 || 0,
    public_areas_washed_m2: initialData?.public_areas_washed_m2 || 0,
    beach_cleaning_m2: initialData?.beach_cleaning_m2 || 0,
    baskets_installed: initialData?.baskets_installed || 0,
    baskets_maintained: initialData?.baskets_maintained || 0,
    sweeping_length_km: initialData?.sweeping_length_km || 0,
    tons_received_landfill: initialData?.tons_received_landfill || 0,
    leachate_volume_m3: initialData?.leachate_volume_m3 || 0,
    leachate_treatment_scenario: initialData?.leachate_treatment_scenario || 2,
    environmental_tax_rate: initialData?.environmental_tax_rate || 0,
    fleet_average_age_years: initialData?.fleet_average_age_years || 0,
    fleet_daily_shifts: initialData?.fleet_daily_shifts || 1,
    notes: initialData?.notes || '',
  });

  const handleChange = (field: keyof APSMonthlyDataCreate, value: any) => {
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
    
    if (formData.num_subscribers_total <= 0) {
      newErrors.num_subscribers_total = 'Debe ser mayor a 0';
    }
    
    const totalByStratum = 
      (formData.subscribers_stratum_1 || 0) +
      (formData.subscribers_stratum_2 || 0) +
      (formData.subscribers_stratum_3 || 0) +
      (formData.subscribers_stratum_4 || 0) +
      (formData.subscribers_stratum_5 || 0) +
      (formData.subscribers_stratum_6 || 0) +
      (formData.subscribers_commercial || 0);
    
    if (totalByStratum > formData.num_subscribers_total) {
      newErrors.subscribers_stratum_1 = 'La suma por estratos no puede superar el total';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    
    if (formData.tons_collected_non_recyclable <= 0) {
      newErrors.tons_collected_non_recyclable = getErrorMessage('INVALID_TONS', 'La cantidad de toneladas debe ser mayor a 0');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    let isValid = true;
    
    if (step === 1) isValid = validateStep1();
    else if (step === 2) isValid = validateStep2();
    
    if (isValid && step < 5) {
      setStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      setErrors({ submit: getErrorMessage('UNKNOWN_ERROR', 'Error al guardar los datos mensuales') });
    } finally {
      setLoading(false);
    }
  };

  const stepTitles = [
    'Suscriptores',
    'Toneladas Recolectadas',
    'Limpieza Urbana',
    'Disposición Final',
    'Revisión'
  ];

  const totalByStratum = 
    (formData.subscribers_stratum_1 || 0) +
    (formData.subscribers_stratum_2 || 0) +
    (formData.subscribers_stratum_3 || 0) +
    (formData.subscribers_stratum_4 || 0) +
    (formData.subscribers_stratum_5 || 0) +
    (formData.subscribers_stratum_6 || 0) +
    (formData.subscribers_commercial || 0);

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Datos Mensuales - {apsName}
        </h1>
        <p className="text-gray-600 mt-2">
          Período: {formData.period}
        </p>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                step >= s ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-300 text-gray-400'
              }`}>
                {step > s ? '✓' : s}
              </div>
              {s < 5 && (
                <div className={`flex-1 h-1 mx-2 ${
                  step > s ? 'bg-blue-600' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-blue-600">{stepTitles[step - 1]}</p>
        </div>
      </div>

      {/* Step 1: Suscriptores */}
      {step === 1 && (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Número de Suscriptores</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Suscriptores <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={formData.num_subscribers_total}
                onChange={(e) => handleChange('num_subscribers_total', parseInt(e.target.value) || 0)}
                className={`w-full px-4 py-2 border rounded-lg ${
                  errors.num_subscribers_total ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.num_subscribers_total && (
                <p className="text-red-500 text-sm mt-1">{errors.num_subscribers_total}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ocupados
              </label>
              <input
                type="number"
                value={formData.num_subscribers_occupied}
                onChange={(e) => handleChange('num_subscribers_occupied', parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Desocupados
              </label>
              <input
                type="number"
                value={formData.num_subscribers_vacant}
                onChange={(e) => handleChange('num_subscribers_vacant', parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Distribución por Estrato
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6].map((stratum) => (
                <div key={stratum}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estrato {stratum}
                  </label>
                  <input
                    type="number"
                    value={formData[`subscribers_stratum_${stratum}` as keyof APSMonthlyDataCreate] as number || 0}
                    onChange={(e) => handleChange(`subscribers_stratum_${stratum}` as keyof APSMonthlyDataCreate, parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Comercial
                </label>
                <input
                  type="number"
                  value={formData.subscribers_commercial || 0}
                  onChange={(e) => handleChange('subscribers_commercial', parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Grandes Productores
                </label>
                <input
                  type="number"
                  value={formData.num_subscribers_large_producers || 0}
                  onChange={(e) => handleChange('num_subscribers_large_producers', parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            {errors.subscribers_stratum_1 && (
              <p className="text-red-500 text-sm mt-2">{errors.subscribers_stratum_1}</p>
            )}

            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>Suma por estratos:</strong> {totalByStratum} / {formData.num_subscribers_total}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Toneladas */}
      {step === 2 && (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Toneladas Recolectadas</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                No Aprovechables (ton) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_collected_non_recyclable}
                onChange={(e) => handleChange('tons_collected_non_recyclable', parseFloat(e.target.value) || 0)}
                className={`w-full px-4 py-2 border rounded-lg ${
                  errors.tons_collected_non_recyclable ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.tons_collected_non_recyclable && (
                <p className="text-red-500 text-sm mt-1">{errors.tons_collected_non_recyclable}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reciclables (ton)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_collected_recyclable || 0}
                onChange={(e) => handleChange('tons_collected_recyclable', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rechazo de Reciclaje (ton)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_rejection_recycling || 0}
                onChange={(e) => handleChange('tons_rejection_recycling', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Barrido (ton)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_collected_sweeping || 0}
                onChange={(e) => handleChange('tons_collected_sweeping', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Limpieza Urbana (ton)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_collected_urban_cleaning || 0}
                onChange={(e) => handleChange('tons_collected_urban_cleaning', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Longitud Barrido (km)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.sweeping_length_km || 0}
                onChange={(e) => handleChange('sweeping_length_km', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Limpieza Urbana */}
      {step === 3 && (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Actividades de Limpieza Urbana</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Árboles Podados
              </label>
              <input
                type="number"
                value={formData.trees_pruned || 0}
                onChange={(e) => handleChange('trees_pruned', parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Costo Poda ($)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.cost_tree_pruning || 0}
                onChange={(e) => handleChange('cost_tree_pruning', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Área de Césped Cortado (m²)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.grass_area_cut_m2 || 0}
                onChange={(e) => handleChange('grass_area_cut_m2', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Áreas Públicas Lavadas (m²)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.public_areas_washed_m2 || 0}
                onChange={(e) => handleChange('public_areas_washed_m2', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Limpieza de Playas (m²)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.beach_cleaning_m2 || 0}
                onChange={(e) => handleChange('beach_cleaning_m2', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Canecas Instaladas
              </label>
              <input
                type="number"
                value={formData.baskets_installed || 0}
                onChange={(e) => handleChange('baskets_installed', parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Canecas Mantenidas
              </label>
              <input
                type="number"
                value={formData.baskets_maintained || 0}
                onChange={(e) => handleChange('baskets_maintained', parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Disposición Final */}
      {step === 4 && (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Disposición Final y Lixiviados</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Toneladas al Relleno <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tons_received_landfill}
                onChange={(e) => handleChange('tons_received_landfill', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Volumen de Lixiviados (m³)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.leachate_volume_m3 || 0}
                onChange={(e) => handleChange('leachate_volume_m3', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Escenario de Tratamiento
              </label>
              <select
                value={formData.leachate_treatment_scenario || 2}
                onChange={(e) => handleChange('leachate_treatment_scenario', parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value={1}>Escenario 1: SS + MO</option>
                <option value={2}>Escenario 2: SS + MO + N</option>
                <option value={3}>Escenario 3: SS + MO + SI + CO</option>
                <option value={4}>Escenario 4: SS + MO + N + SI + CO</option>
                <option value={5}>Escenario 5: Solo Recirculación</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tasa Ambiental ($/m³)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.environmental_tax_rate || 0}
                onChange={(e) => handleChange('environmental_tax_rate', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Edad Promedio Flota (años)
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.fleet_average_age_years || 0}
                onChange={(e) => handleChange('fleet_average_age_years', parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Turnos Diarios
              </label>
              <select
                value={formData.fleet_daily_shifts || 1}
                onChange={(e) => handleChange('fleet_daily_shifts', parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value={1}>1 turno</option>
                <option value={2}>2 turnos</option>
                <option value={3}>3 turnos</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Revisión */}
      {step === 5 && (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Revisión Final</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Suscriptores</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-600">Total:</span> <strong>{formData.num_subscribers_total.toLocaleString()}</strong></p>
                <p><span className="text-gray-600">Ocupados:</span> {formData.num_subscribers_occupied.toLocaleString()}</p>
                <p><span className="text-gray-600">Desocupados:</span> {formData.num_subscribers_vacant.toLocaleString()}</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Toneladas</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-600">No Aprovechables:</span> <strong>{formData.tons_collected_non_recyclable.toFixed(2)} ton</strong></p>
                <p><span className="text-gray-600">Reciclables:</span> {(formData.tons_collected_recyclable || 0).toFixed(2)} ton</p>
                <p><span className="text-gray-600">Al Relleno:</span> {formData.tons_received_landfill.toFixed(2)} ton</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Limpieza Urbana</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-600">Árboles podados:</span> {formData.trees_pruned || 0}</p>
                <p><span className="text-gray-600">Canecas mantenidas:</span> {formData.baskets_maintained || 0}</p>
                <p><span className="text-gray-600">Barrido:</span> {(formData.sweeping_length_km || 0).toFixed(2)} km</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Disposición Final</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-600">Lixiviados:</span> {(formData.leachate_volume_m3 || 0).toFixed(2)} m³</p>
                <p><span className="text-gray-600">Escenario:</span> {formData.leachate_treatment_scenario || 2}</p>
                <p><span className="text-gray-600">Edad flota:</span> {(formData.fleet_average_age_years || 0).toFixed(1)} años</p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notas Adicionales
            </label>
            <textarea
              value={formData.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="Observaciones o comentarios sobre este mes..."
            />
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 flex justify-between">
        <button
          type="button"
          onClick={step === 1 ? onCancel : handleBack}
          className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
        >
          {step === 1 ? 'Cancelar' : 'Anterior'}
        </button>

        {step < 5 ? (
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
            {loading ? 'Guardando...' : 'Guardar Datos'}
          </button>
        )}
      </div>

      {errors.submit && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{errors.submit}</p>
        </div>
      )}
    </form>
  );
}