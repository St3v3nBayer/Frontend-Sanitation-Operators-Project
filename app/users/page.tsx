'use client';

import { useState } from 'react';
import { User } from '@/lib/types';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { DashboardNav } from '@/components/common/DashboardNav';
import UserList from '@/components/users/UserList';
import UserModal from '@/components/users/UserModal';
import { Plus } from 'lucide-react';

export default function UsersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <ProtectedRoute>
      <DashboardNav />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gestión de Usuarios</h1>
              <p className="text-gray-600 mt-2">Administra usuarios y miembros del equipo para tu empresa</p>
            </div>
            <button
              onClick={() => {
                setSelectedUser(null);
                setIsModalOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="h-5 w-5" />
              Nuevo Usuario
            </button>
          </div>

          <div className="bg-white rounded-lg shadow">
            <UserList onEdit={handleEdit} refreshTrigger={refreshTrigger} />
          </div>
        </div>

        <UserModal
          isOpen={isModalOpen}
          user={selectedUser}
          onClose={handleCloseModal}
          onSuccess={handleSuccess}
        />
      </div>
    </ProtectedRoute>
  );
}
