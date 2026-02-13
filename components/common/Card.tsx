'use client';

import React from 'react';
import clsx from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className, ...props }) => {
  return (
    <div
      className={clsx(
        'bg-white border border-gray-200 rounded-lg shadow-sm p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

interface AlertProps {
  title?: string;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  onClose?: () => void;
}

export const Alert: React.FC<AlertProps> = ({ title, message, type = 'info', onClose }) => {
  const typeStyles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div className={clsx('border rounded-lg p-4 flex items-start gap-3', typeStyles[type])}>
      <span className="text-xl flex-shrink-0">{icons[type]}</span>
      <div className="flex-1">
        {title && <h3 className="font-medium">{title}</h3>}
        <p className="text-sm">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-auto flex-shrink-0 text-xl hover:opacity-70"
        >
          ×
        </button>
      )}
    </div>
  );
};
