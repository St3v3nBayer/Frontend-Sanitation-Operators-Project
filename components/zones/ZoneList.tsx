'use client';

import { useEffect, useState } from 'react';
import { Zone } from '@/lib/types';
import { apiClient } from '@/lib/api';
import { Trash2, Edit2, AlertCircle } from 'lucide-react';

interface ZoneListProps {
  onEdit: (zone: Zone) => void;
  refreshTrigger: number;
}

export default function ZoneList({ onEdit, refreshTrigger }: ZoneListProps) {
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchZones = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await apiClient.getZones();
      if (fetchError) {
        setError(fetchError);
      } else if (data) {
        setZones(data);
      }
    } catch (err) {
      setError('Failed to fetch zones');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchZones();
  }, [refreshTrigger]);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this zone?')) return;

    try {
      const { error: deleteError } = await apiClient.deleteZone(id);
      if (deleteError) {
        setError(deleteError);
      } else {
        setZones(zones.filter(z => z.id !== id));
      }
    } catch (err) {
      setError('Failed to delete zone');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 border border-red-200 p-4 flex items-center gap-3">
        <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-red-800">Error</p>
          <p className="text-sm text-red-700 mt-0.5">{error}</p>
        </div>
      </div>
    );
  }

  if (zones.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No zones created yet</p>
        <p className="text-sm text-gray-500 mt-1">Create your first zone to get started</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Active Users</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {zones.map((zone) => (
            <tr key={zone.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">{zone.name}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{zone.active_users}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  zone.active
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {zone.active ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(zone)}
                    className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                    title="Edit zone"
                  >
                    <Edit2 className="h-4 w-4 text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(zone.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                    title="Delete zone"
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
