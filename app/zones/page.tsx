'use client';

import { useState } from 'react';
import { Zone } from '@/lib/types';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import ZoneList from '@/components/zones/ZoneList';
import ZoneModal from '@/components/zones/ZoneModal';
import { Plus } from 'lucide-react';

export default function ZonesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleEdit = (zone: Zone) => {
    setSelectedZone(zone);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedZone(null);
  };

  const handleSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Zones Management</h1>
              <p className="text-gray-600 mt-2">Manage service zones for your company</p>
            </div>
            <button
              onClick={() => {
                setSelectedZone(null);
                setIsModalOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="h-5 w-5" />
              New Zone
            </button>
          </div>

          <div className="bg-white rounded-lg shadow">
            <ZoneList onEdit={handleEdit} refreshTrigger={refreshTrigger} />
          </div>
        </div>

        <ZoneModal
          isOpen={isModalOpen}
          zone={selectedZone}
          onClose={handleCloseModal}
          onSuccess={handleSuccess}
        />
      </div>
    </ProtectedRoute>
  );
}
