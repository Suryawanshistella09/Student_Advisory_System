import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import type { Role } from '../types';

interface RoleGuardProps {
  allow: Role[];
}

export function RoleGuard({ allow }: RoleGuardProps) {
  const { user } = useAuth();

  if (!user || !allow.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

