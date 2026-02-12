import { useAppSelector } from '@/store/hooks';
import { hasRole as checkHasRole, hasAnyRole as checkHasAnyRole } from '@/config';
import type { Role } from '@/config';

/**
 * Get current user's role
 */
export function useRole(): Role | null {
  return useAppSelector((state) => state.auth.user?.role ?? null);
}

/**
 * Check if current user has at least the required role
 * Admin can access staff and client areas
 */
export function useHasRole(requiredRole: Role): boolean {
  const userRole = useAppSelector((state) => state.auth.user?.role);
  if (!userRole) return false;
  return checkHasRole(userRole, requiredRole);
}

/**
 * Check if current user has any of the required roles
 */
export function useHasAnyRole(requiredRoles: Role[]): boolean {
  const userRole = useAppSelector((state) => state.auth.user?.role);
  if (!userRole) return false;
  return checkHasAnyRole(userRole, requiredRoles);
}
