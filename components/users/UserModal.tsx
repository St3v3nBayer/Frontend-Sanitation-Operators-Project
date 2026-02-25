'use client';

import { useState, useEffect } from 'react';
import { User, UserCreate, UserUpdate, Company } from '@/lib/types';
import { apiClient } from '@/lib/api';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { ErrorAlert } from '@/components/common/ErrorAlertModern';
import { PasswordInput } from '@/components/common/PasswordInput';
import { X } from 'lucide-react';

interface UserModalProps {
  isOpen: boolean;
  user: User | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function UserModal({ isOpen, user, onClose, onSuccess }: UserModalProps) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'system' | 'admin' | 'user'>('user');
  const [companyId, setCompanyId] = useState<number | null>(null);
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [companiesLoading, setCompaniesLoading] = useState(false);
  const { handleError } = useErrorHandler();

  useEffect(() => {
    if (isOpen) {
      // Load companies when opening modal for create
      loadCompanies();
    }
  }, [isOpen]);

  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setEmail(user.email || '');
      setPassword('');
      setRole(user.role);
      setCompanyId(user.company_id);
      setIsActive(user.active);
    } else {
      setUsername('');
      setEmail('');
      setPassword('');
      setRole('user');
      setCompanyId(null);
      setIsActive(true);
    }
    setError(null);
  }, [user, isOpen]);

  const loadCompanies = async () => {
    setCompaniesLoading(true);
    try {
      const { data } = await apiClient.getCompanies();
      if (data) {
        setCompanies(data);
      }
    } catch (err) {
      console.error('Error loading companies:', err);
    } finally {
      setCompaniesLoading(false);
    }
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (user) {
        // Update existing user
        const updateData: UserUpdate = {
          email: email.trim() || undefined,
          is_active: isActive,
        };
        if (password.trim()) {
          updateData.password = password;
        }
        const { error: updateError, errorCode } = await apiClient.updateUser(user.id, updateData);
        console.log('Update user response:', { updateError, errorCode });
        if (updateError) {
          const { message } = handleError(
            { error: updateError, errorCode },
            { showToast: false, logToConsole: true }
          );
          setError(message);
        } else {
          onSuccess();
          onClose();
        }
      } else {
        // Create new user
        // Validate company_id requirement
        if ((role === 'admin' || role === 'user') && !companyId) {
          setError('Empresa es requerida para usuarios ADMIN y USER');
          setLoading(false);
          return;
        }

        const createData: UserCreate = {
          username: username.trim(),
          email: email.trim(),
          password: password.trim(),
          role,
          company_id: companyId || undefined,
        };
        const { error: createError, errorCode } = await apiClient.createUser(createData);
        if (createError) {
          const { message } = handleError(
            { error: createError, errorCode },
            { showToast: false, logToConsole: true }
          );
          setError(message);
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

  // Determine if company_id field should be shown
  const showCompanyField = role !== 'system';
  const companyRequired = (role === 'admin' || role === 'user') && !user;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-lg font-semibold text-gray-900">
            {user ? 'Editar Usuario' : 'Crear Nuevo Usuario'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <ErrorAlert error={error} onDismiss={() => setError(null)} />}

          {!user && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de Usuario *
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ingrese nombre de usuario"
                required
                disabled={!!user}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:bg-gray-100"
              />
            </div>
          )}

          {user && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de Usuario
              </label>
              <input
                type="text"
                value={username}
                disabled
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Correo
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ingrese correo"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña {user && '(Dejar vacío para mantener el estado actual)'}
            </label>
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={user ? 'Dejar vacío para mantener el estado actual' : 'Ingrese contraseña (mínimo 8 caracteres)'}
              required={!user}
              minLength={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rol *
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'system' | 'admin' | 'user')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
              {!user && <option value="system">System</option>}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              {role === 'system' ? 'Los usuarios del sistema no tienen empresa' : 'La empresa es requerida para este rol'}
            </p>
          </div>

          {showCompanyField && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Empresa {companyRequired && '*'}
              </label>
              {companiesLoading ? (
                <div className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 text-sm">
                  Cargando empresas...
                </div>
              ) : (
                <select
                  value={companyId || ''}
                  onChange={(e) => setCompanyId(e.target.value ? parseInt(e.target.value) : null)}
                  required={companyRequired}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                >
                  <option value="">-- Seleccione una empresa --</option>
                  {companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.name} (NIT: {company.nit})
                    </option>
                  ))}
                </select>
              )}
              {companyRequired && (
                <p className="text-xs text-red-600 mt-1">Requerido para los roles Admin y User</p>
              )}
            </div>
          )}

          <div className="flex items-center">
            <input
              type="checkbox"
              id="active"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="rounded border-gray-300 h-4 w-4 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="active" className="ml-2 block text-sm text-gray-700">
              Activar
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
              disabled={loading || !username.trim() || (!user && !password.trim()) || (companyRequired && !companyId)}
            >
              {loading ? 'Cargando...' : user ? 'Actualizar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
