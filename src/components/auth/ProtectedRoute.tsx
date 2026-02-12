import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { hasAnyRole } from '@/config';
import type { Role } from '@/config';

const AUTH_LOGIN_PATH = '/auth/login';

interface ProtectedRouteProps {
  children: React.ReactNode
  /** Minimum role required (admin can access staff/client areas) */
  requiredRoles?: Role[]
}

/**
 * Protects routes that require authentication.
 * Redirects to login when not authenticated.
 * Optionally checks role - if requiredRoles specified, user must have one of them.
 */
export function ProtectedRoute({
  children,
  requiredRoles = [],
}: ProtectedRouteProps) {
  const location = useLocation();
  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );
  const user = useAppSelector((state) => state.auth.user);

  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to={AUTH_LOGIN_PATH}
        state={{ from: location }}
        replace
      />
    );
  }

  if (
    requiredRoles.length > 0 &&
    !hasAnyRole(user.role, requiredRoles)
  ) {
    return (
      <Navigate
        to="/"
        state={{ error: 'Insufficient permissions' }}
        replace
      />
    );
  }

  return <>{children}</>;
}
