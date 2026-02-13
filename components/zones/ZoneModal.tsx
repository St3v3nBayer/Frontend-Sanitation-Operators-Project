'use client';

import { useState, useEffect } from 'react';
import { Zone, ZoneCreate, ZoneUpdate } from '@/lib/types';
import { apiClient } from '@/lib/api';
import { X, AlertCircle } from 'lucide-react';

interface ZoneModalProps {
  isOpen: boolean;
  zone: Zone | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ZoneModal({ isOpen, zone, onClose, onSuccess }: ZoneModalProps) {
  const [name, setName] = useState('');
  const [activeUsers, setActiveUsers] = useState('0');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (zone) {
      setName(zone.name);
      setActiveUsers(zone.active_users.toString());
    } else {
      setName('');
      setActiveUsers('0');
    }
    setError(null);
  }, [zone, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (zone) {
        // Update existing zone
        const updateData: ZoneUpdate = {
          name: name.trim(),
          active_users: parseInt(activeUsers) || 0,
        };
        const { error: updateError } = await apiClient.updateZone(zone.id, updateData);
        if (updateError) {
          setError(updateError);
        } else {
          onSuccess();
          onClose();
        }
      } else {
        // Create new zone
        const createData: ZoneCreate = {
          name: name.trim(),
          active_users: parseInt(activeUsers) || 0,
        };
        const { error: createError } = await apiClient.createZone(createData);
        if (createError) {
          setError(createError);
        } else {
          onSuccess();
          onClose();
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {zone ? 'Edit Zone' : 'Create New Zone'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Zone Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter zone name"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Active Users
            </label>
            <input
              type="number"
              value={activeUsers}
              onChange={(e) => setActiveUsers(e.target.value)}
              placeholder="Number of active users"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
              disabled={loading || !name.trim()}
            >
              {loading ? 'Loading...' : zone ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
