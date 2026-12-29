// src/pages/ProtectedRoute.tsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const { isAuthenticated, loading, user } = useAuth();
  const token = localStorage.getItem('auth_token');

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}>
        <p>Проверка авторизации</p>
      </div>
    );
  }

  if (!isAuthenticated || !token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles?.length) {
    const role = user?.role;
    if (!role || !allowedRoles.includes(role)) {
      return (
        <div style={{ padding: 24 }}>
          <h2>403 — Доступ запрещён</h2>
          <p>Ваша роль: <b>{role ?? 'неизвестна'}</b></p>
        </div>
      );
    }
  }

  return <>{children}</>;
};