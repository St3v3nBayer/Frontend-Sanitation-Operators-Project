'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ValidatorForm from '@/components/tarifas720/ValidatorForm';
import ResultsDisplay from '@/components/tarifas720/ResultsDisplay';
import { TariffCalculationResult, TariffCalculationInput } from '@/lib/types';
import { aps720Client } from '@/lib/api720';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { ErrorAlert } from '@/components/common/ErrorAlertModern';

export default function CrearTarifaPage() {
  const router = useRouter();
  const [period, setPeriod] = useState('');
  const [apsId, setApsId] = useState('');
  const [notes, setNotes] = useState('');
  const [results, setResults] = useState<TariffCalculationResult | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const { handleError } = useErrorHandler();
  const [formData, setFormData] = useState<TariffCalculationInput | null>(null);

  const handleCalculateComplete = (calculatedResults: TariffCalculationResult) => {
    setResults(calculatedResults);
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({
        behavior: 'smooth',
      });
    }, 100);
  };

  const handleReset = () => {
    setResults(null);
    setSaveSuccess(null);
  };

  const handleSaveTariff = async () => {
    if (!results || !period || !apsId || !formData) {
      setSaveError('Por favor completa todos los campos requeridos');
      return;
    }

    setSaving(true);
    setSaveError(null);
    setSaveSuccess(null);

    try {
      const { data, error: apiError, errorCode } = await aps720Client.createMonthlyTariff({
        aps_id: parseInt(apsId),
        period,
        input_data: formData,
        notes,
        calculation_type: 'official',
      });

      if (apiError) {
        const { message } = handleError(
          { error: apiError, errorCode },
          { showToast: true, logToConsole: true }
        );
        setSaveError(message);
        return;
      }

      if (data) {
        setSaveSuccess(
          `✓ Tarifa guardada exitosamente para ${period}. ID: ${data.id}`
        );
        // Reset form after 2 seconds
        setTimeout(() => {
          setResults(null);
          setPeriod('');
          setNotes('');
          setFormData(null);
        }, 2000);
      }
    } catch (err) {
      const errorData = err instanceof Error ? err.message : 'Error al guardar la tarifa';
      const { message } = handleError({ error: errorData }, { showToast: true });
      setSaveError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Crear Tarifa Mensual
              </h1>
              <p className="text-gray-600 mt-1">
                Calcula y guarda la tarifa oficial para el período especificado
              </p>
            </div>
            <button
              onClick={() => router.back()}
              className="text-gray-500 hover:text-gray-700 text-sm font-medium"
            >
              ← Atrás
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Column */}
          <div className="lg:col-span-1 lg:sticky lg:top-24 lg:h-fit">
            <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Período y APS
                </h2>
                <p className="text-sm text-gray-600">
                  Especifica cuándo y a qué APS aplica esta tarifa
                </p>
              </div>

              {/* Period Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Período (YYYY-MM) *
                </label>
                <input
                  type="month"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-600 mt-1">
                  Ej: 2024-01 para enero 2024
                </p>
              </div>

              {/* APS ID Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ID del APS *
                </label>
                <input
                  type="number"
                  value={apsId}
                  onChange={(e) => setApsId(e.target.value)}
                  placeholder="Ej: 1, 2, 3..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-600 mt-1">
                  Identificador del Área de Prestación de Servicio
                </p>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notas (Opcional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Incluye ajuste costero, descuento por antigüedad..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Parámetros de Cálculo
                </h2>
                <p className="text-sm text-gray-600">
                  Ingresa todos los parámetros según Resolución 720
                </p>
              </div>

              <ValidatorForm
                onCalculateComplete={handleCalculateComplete}
                onReset={handleReset}
                isLoading={saving}
                onFormDataChange={setFormData}
              />
            </div>

            {/* Info Box */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
              <h3 className="font-semibold text-green-900 mb-2">
                💾 Importante
              </h3>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Esta es la tarifa OFICIAL para guardar</li>
                <li>• Se guardará en la base de datos</li>
                <li>• Consulta siempre el validador primero</li>
                <li>• Usa notas para documentar decisiones</li>
              </ul>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-2">
            {!results ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="mb-4">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m0 0h6m-6-6H6m0 0H0"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">
                  Sin resultados aún
                </h3>
                <p className="text-gray-600 mb-6">
                  Completa el formulario y haz clic en "Calcular" para obtener
                  la tarifa
                </p>
              </div>
            ) : (
              <div id="results-section" className="space-y-4">
                {/* Success Banner */}
                {saveSuccess && (
                  <div className="bg-green-50 border border-green-300 rounded-lg p-4">
                    <p className="text-green-800 font-medium">{saveSuccess}</p>
                  </div>
                )}

                {/* Error Banner */}
                {saveError && (
                  <div className="bg-red-50 border border-red-300 rounded-lg p-4">
                    <p className="text-red-800 font-medium">Error: {saveError}</p>
                  </div>
                )}

                {/* Results Toolbar */}
                <div className="bg-white rounded-lg shadow-sm p-4 space-y-3 print:hidden">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="font-semibold text-gray-900">
                        Cálculo completado
                      </h2>
                      <p className="text-sm text-gray-600 mt-1">
                        Período: <span className="font-medium">{period}</span> |
                        APS ID: <span className="font-medium">{apsId}</span>
                      </p>
                    </div>
                    <button
                      onClick={handleReset}
                      className="text-gray-500 hover:text-gray-700 text-sm"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={window.print}
                      className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
                    >
                      🖨️ Imprimir
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
                    >
                      ↺ Nuevo Cálculo
                    </button>
                    <button
                      onClick={handleSaveTariff}
                      disabled={saving || !period || !apsId}
                      className="ml-auto px-6 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition font-medium"
                    >
                      {saving ? '💾 Guardando...' : '💾 Guardar Tarifa Oficial'}
                    </button>
                  </div>
                </div>

                {/* Results Display */}
                <ResultsDisplay results={results} mode="creator" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-100 border-t border-gray-200 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>
            Herramienta de creación de tarifas basada en Resolución CRA 720 de
            2015
          </p>
        </div>
      </div>
    </div>
  );
}
