/**
 * Role-based access control
 * Hierarchy: admin > staff > client (admin inherits staff+client capabilities)
 */
export const ROLES = {
  ADMIN: 'admin',
  STAFF: 'staff',
  CLIENT: 'client',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES]

/** Role hierarchy - higher index = more privileges */
const ROLE_LEVEL: Record<Role, number> = {
  [ROLES.ADMIN]: 3,
  [ROLES.STAFF]: 2,
  [ROLES.CLIENT]: 1,
};

/**
 * Check if user has at least the required role
 * Admin can access staff and client restricted areas
 */
export function hasRole(userRole: Role, requiredRole: Role): boolean {
  return ROLE_LEVEL[userRole] >= ROLE_LEVEL[requiredRole];
}

/**
 * Check if user has any of the required roles
 */
export function hasAnyRole(userRole: Role, requiredRoles: Role[]): boolean {
  return requiredRoles.some((role) => hasRole(userRole, role));
}
