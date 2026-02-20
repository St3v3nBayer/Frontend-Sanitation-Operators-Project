'use client';

import { TariffCalculationResult } from '@/lib/types';

interface ResultsDisplayProps {
  results: TariffCalculationResult;
  mode: 'validator' | 'creator';
}

export default function ResultsDisplay({ results, mode }: ResultsDisplayProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Resultados del Cálculo</h2>
        <p className="text-blue-100">
          Resolución CRA 720 de 2015 - Tarifa Final por Suscriptor
        </p>
        <div className="mt-6 bg-white bg-opacity-20 rounded p-4">
          <p className="text-sm text-blue-100 mb-1">Tarifa Final</p>
          <p className="text-4xl font-bold">{formatCurrency(results.tariff_final)}</p>
        </div>
      </div>

      {/* CFT - Costo Fijo Total */}
      <section className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            CFT - Costo Fijo Total
          </h3>
          <p className="text-2xl font-bold text-blue-600 mt-2">
            {formatCurrency(results.cft)}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {results.cft_breakdown.map((item, idx) => (
            <div key={idx} className="bg-blue-50 rounded p-4">
              <p className="text-sm text-gray-600 mb-1">{item.name}</p>
              <p className="text-xl font-bold text-gray-900">
                {formatCurrency(item.value)}
              </p>
              {item.description && (
                <p className="text-xs text-gray-500 mt-2">{item.description}</p>
              )}
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-600 mt-4 bg-gray-50 p-3 rounded">
          CFT = CCS + CLUS + CBLS (Art. 11, Res 720)
        </p>
      </section>

      {/* CVNA - Costo Variable */}
      <section className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            CVNA - Costo Variable No Aprovechable
          </h3>
          <p className="text-2xl font-bold text-yellow-600 mt-2">
            {formatCurrency(results.cvna)}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-yellow-50 rounded p-4">
            <p className="text-sm text-gray-600 mb-1">CRT - Recolección</p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(results.crt)}
            </p>
            <details className="mt-2 cursor-pointer">
              <summary className="text-xs text-blue-600 hover:underline">
                Ver detalles
              </summary>
              <div className="text-xs text-gray-600 mt-2 space-y-1">
                <p>
                  Función:{' '}
                  {results.crt_details.function}
                </p>
                <p>Distancia: {results.crt_details.distance_km} km</p>
                <p>Tons/mes: {results.crt_details.tons_collected}</p>
                {results.crt_details.is_coastal && (
                  <p className="text-green-600 font-medium">
                    ✓ Ajuste costero: {results.crt_details.coastal_adjustment}
                  </p>
                )}
                {results.crt_details.fleet_age_discount && (
                  <p className="text-green-600 font-medium">
                    ✓ Descto. flota: {results.crt_details.fleet_age_discount}
                  </p>
                )}
              </div>
            </details>
          </div>

          <div className="bg-yellow-50 rounded p-4">
            <p className="text-sm text-gray-600 mb-1">CDF - Disposición</p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(results.cdf)}
            </p>
            <details className="mt-2 cursor-pointer">
              <summary className="text-xs text-blue-600 hover:underline">
                Ver detalles
              </summary>
              <div className="text-xs text-gray-600 mt-2 space-y-1">
                <p>Tons relleno: {results.cdf_details.tons_landfill}</p>
                {results.cdf_details.is_small_landfill && (
                  <p className="text-green-600 font-medium">
                    ✓ Relleno pequeño
                  </p>
                )}
              </div>
            </details>
          </div>

          <div className="bg-yellow-50 rounded p-4">
            <p className="text-sm text-gray-600 mb-1">CTL - Lixiviados</p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(results.ctl)}
            </p>
            <details className="mt-2 cursor-pointer">
              <summary className="text-xs text-blue-600 hover:underline">
                Ver detalles
              </summary>
              <div className="text-xs text-gray-600 mt-2 space-y-1">
                <p>Escenario: {results.ctl_details.scenario} de 5</p>
                <p>Volumen: {results.ctl_details.volume_m3} m³</p>
              </div>
            </details>
          </div>
        </div>

        <p className="text-xs text-gray-600 bg-gray-50 p-3 rounded">
          CVNA = CRT + CDF + CTL (Art. 12, Res 720)
        </p>
      </section>

      {/* VBA - Aprovechamiento */}
      <section className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              VBA - Valor Base Aprovechamiento
            </h3>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(results.vba)}
            </p>
            <p className="text-xs text-gray-600 mt-2">Art. 34-35, Res 720</p>
          </div>

          <div className="bg-green-50 rounded p-4">
            <p className="font-medium text-green-900 mb-3">Toneladas por Suscriptor</p>
            <div className="space-y-1 text-sm">
              <p>
                Recicladas:{' '}
                <span className="font-bold">
                  {results.total_tons_recyclable.toFixed(4)} ton
                </span>
              </p>
              <p>
                No Aprovechables:{' '}
                <span className="font-bold">
                  {results.total_tons_non_recyclable.toFixed(4)} ton
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resumen de Cálculo */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sumario de Cálculo</h3>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span>Base CFT</span>
            <span className="font-medium">{formatCurrency(results.cft)}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span>Base CVNA</span>
            <span className="font-medium">{formatCurrency(results.cvna)}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span>VBA (Aprovechamiento)</span>
            <span className="font-medium">{formatCurrency(results.vba)}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b-2 border-gray-400 bg-blue-50 px-3">
            <span className="font-semibold">Tarifa Base</span>
            <span className="font-bold text-lg">
              {formatCurrency(results.tariff_base)}
            </span>
          </div>

          {results.subsidy_contribution !== 0 && (
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span>Subsidio/Contribución</span>
              <span
                className={`font-medium ${
                  results.subsidy_contribution < 0
                    ? 'text-green-600'
                    : 'text-orange-600'
                }`}
              >
                {formatCurrency(results.subsidy_contribution)}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center py-3 bg-gradient-to-r from-green-50 to-green-100 px-3 rounded font-bold">
            <span className="text-lg">TARIFA FINAL</span>
            <span className="text-2xl text-green-600">
              {formatCurrency(results.tariff_final)}
            </span>
          </div>
        </div>
      </section>

      {/* Ajustes Aplicados */}
      {results.applied_adjustments.length > 0 && (
        <section className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Ajustes Aplicados
          </h3>
          <ul className="space-y-2">
            {results.applied_adjustments.map((adjustment, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">✓</span>
                <span className="text-gray-700">{adjustment}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Notas de Fórmula */}
      <section className="bg-gray-50 rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Referencia Normativa
        </h3>
        <ul className="space-y-1 text-sm text-gray-700">
          {results.formula_notes.map((note, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">●</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-600 mt-4 pt-4 border-t border-gray-300">
          Todos los valores se calculan conforme a la Resolución CRA 720 de 2015.
          Los resultados pueden ser comparados con datos históricos para validar
          la precisión del sistema.
        </p>
      </section>

      {/* Download/Compare Buttons (future) */}
      <div className="flex gap-3 justify-center pt-4">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition">
          📥 Descargar PDF
        </button>
        <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition">
          📊 Descargar Excel
        </button>
      </div>
    </div>
  );
}
