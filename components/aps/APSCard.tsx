'use client';

import { APS } from '@/lib/types';
import { formatCurrency, formatNumber, getSegmentName } from '@/lib/utils/formatters';
import Link from 'next/link';

interface APSCardProps {
  aps: APS;
  onEdit?: (aps: APS) => void;
  onDelete?: (aps: APS) => void;
}

export default function APSCard({ aps, onEdit, onDelete }: APSCardProps) {
  const effectiveDistance = aps.distance_to_landfill_km * (1 + (aps.unpaved_road_percentage / 100) * 0.25);
  console.log("APS ID:", aps.id);
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-semibold text-gray-900">{aps.name}</h3>
            {!aps.is_active && (
              <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded">
                Inactivo
              </span>
            )}
            {aps.is_coastal_municipality && (
              <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded">
                🌊 Costero
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500">{aps.code}</p>
        </div>
        
        {/* Actions */}
        <div className="flex gap-2">
          {onEdit && (
            <button
              onClick={() => onEdit(aps)}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
              title="Editar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(aps)}
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
              title="Eliminar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Location Info */}
      <div className="mb-4 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="font-medium">{aps.municipality}, {aps.department}</span>
        </div>
        <div className="text-sm text-gray-500">
          Relleno: {aps.landfill_name || 'No especificado'}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">Distancia Efectiva</p>
          <p className="text-lg font-semibold text-gray-900">{formatNumber(effectiveDistance, 1)} km</p>
          {aps.unpaved_road_percentage > 0 && (
            <p className="text-xs text-gray-500">
              ({aps.unpaved_road_percentage}% sin pavimentar)
            </p>
          )}
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Segmento</p>
          <p className="text-sm font-medium text-gray-900">{getSegmentName(aps.segment)}</p>
        </div>
      </div>

      {/* Additional Info */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
          {aps.billing_type === 'acueducto' ? '💧 Acueducto' : '⚡ Energía'}
        </span>
        {aps.uses_transfer_station && (
          <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-700 rounded">
            🔄 Estación Transferencia
          </span>
        )}
        <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded">
          📅 {aps.billing_frequency === 'monthly' ? 'Mensual' : 'Bimestral'}
        </span>
      </div>

      {/* Actions Footer */}
      <div className="flex gap-2 pt-4 border-t border-gray-100">
        <Link
          href={`/aps/${aps.id}`}
          className="flex-1 px-4 py-2 text-sm font-medium text-center text-blue-600 bg-blue-50 hover:bg-blue-100 rounded transition-colors"
        >
          Ver Detalles
        </Link>
        <Link
          href={`/aps/${aps.id}/datos`}
          className="flex-1 px-4 py-2 text-sm font-medium text-center text-green-600 bg-green-50 hover:bg-green-100 rounded transition-colors"
        >
          Datos Mensuales
        </Link>
      </div>
    </div>
  );
}
