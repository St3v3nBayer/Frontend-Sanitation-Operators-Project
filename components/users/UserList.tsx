'use client';

import { useEffect, useState } from 'react';
import { User } from '@/lib/types';
import { apiClient } from '@/lib/api';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { ErrorAlert } from '@/components/common/ErrorAlertModern';
import { Trash2, Edit2 } from 'lucide-react';

interface UserListProps {
  onEdit: (user: User) => void;
  refreshTrigger: number;
}

export default function UserList({ onEdit, refreshTrigger }: UserListProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { handleError } = useErrorHandler();

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError, errorCode } = await apiClient.getUsers();
      if (fetchError) {
        const { message } = handleError(
          { error: fetchError, errorCode },
          { showToast: false, logToConsole: true }
        );
        setError(message);
      } else if (data) {
        setUsers(data);
      }
    } catch (err) {
      const errorData = err instanceof Error ? err.message : 'Error al obtener usuarios';
      const { message } = handleError(
        { error: errorData },
        { showToast: false, logToConsole: true }
      );
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshTrigger]);

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este usuario?')) return;

    try {
      const { error: deleteError, errorCode } = await apiClient.deleteUser(id);
      if (deleteError) {
        const { message } = handleError(
          { error: deleteError, errorCode },
          { showToast: true, logToConsole: true }
        );
        setError(message);
      } else {
        setUsers(users.filter(u => u.id !== id));
      }
    } catch (err) {
      const errorData = err instanceof Error ? err.message : 'Error al eliminar usuario';
      const { message } = handleError(
        { error: errorData },
        { showToast: true, logToConsole: true }
      );
      setError(message);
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
    return <ErrorAlert error={error} onDismiss={() => setError(null)} />;
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No se han creado usuarios aún</p>
        <p className="text-sm text-gray-500 mt-1">Crea tu primer usuario para comenzar</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Usuario</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Correo Electrónico</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Rol</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Empresa</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Estado</th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">{user.username}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{user.email || '-'}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  user.role === 'system'
                    ? 'bg-purple-100 text-purple-700'
                    : user.role === 'admin'
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">
                {user.company_id ? `${user.company_id}` : 'Global'}
              </td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  user.active
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {user.active ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(user)}
                    className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                    title="Edit user"
                  >
                    <Edit2 className="h-4 w-4 text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                    title="Delete user"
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
