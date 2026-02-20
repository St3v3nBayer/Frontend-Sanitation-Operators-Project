'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ValidatorForm from '@/components/tarifas720/ValidatorForm';
import ResultsDisplay from '@/components/tarifas720/ResultsDisplay';
import { TariffCalculationResult } from '@/lib/types';

export default function ValidadorPage() {
  const router = useRouter();
  const [results, setResults] = useState<TariffCalculationResult | null>(null);
  const [loading, setLoading] = useState(false);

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
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Validador de Tarifa Res 720
              </h1>
              <p className="text-gray-600 mt-1">
                Valida tus cálculos de tarifas contra los parámetros de la Resolución CRA 720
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
        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Column */}
          <div className="lg:col-span-1 lg:sticky lg:top-24 lg:h-fit">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="mb-6">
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
                isLoading={loading}
              />
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <h3 className="font-semibold text-blue-900 mb-2">💡 Consejos</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Compara con tus tarifas históricas</li>
                <li>• Verifica que CFT + CVNA coincidan</li>
                <li>• Revisa ajustes costeros y descuentos</li>
                <li>• Exporta para auditoría</li>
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
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">
                  Sin resultados aún
                </h3>
                <p className="text-gray-600 mb-6">
                  Completa el formulario y haz clic en "Calcular" para ver los resultados
                </p>
                <div className="inline-flex gap-2 text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <span className="text-2xl">1</span>
                    <span>Ingresa parámetros</span>
                  </div>
                  <div className="text-gray-400">→</div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <span className="text-2xl">2</span>
                    <span>Haz clic en Calcular</span>
                  </div>
                  <div className="text-gray-400">→</div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <span className="text-2xl">3</span>
                    <span>Ve los resultados</span>
                  </div>
                </div>
              </div>
            ) : (
              <div id="results-section" className="space-y-4">
                {/* Results Toolbar */}
                <div className="bg-white rounded-lg shadow-sm p-4 flex justify-between items-center print:hidden">
                  <h2 className="font-semibold text-gray-900">
                    Cálculo completado exitosamente
                  </h2>
                  <div className="flex gap-2">
                    <button
                      onClick={handlePrint}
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
                  </div>
                </div>

                {/* Results Display Component */}
                <ResultsDisplay results={results} mode="validator" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-100 border-t border-gray-200 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>
            Herramienta de validación basada en Resolución CRA 720 de 2015
          </p>
          <p className="mt-1">
            ¿Necesitas ayuda? Consulta la{' '}
            <a
              href="#"
              className="text-blue-600 hover:underline"
            >
              documentación de Res 720
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
