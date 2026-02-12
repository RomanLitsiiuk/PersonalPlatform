import { Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/components/auth';
import { AppLayout } from '@/components/layout';
import { ROLES } from '@/config';
import { lazyPages, withSuspense } from './config';

/**
 * Admin routes - admin role required
 * Staff and client cannot access
 */
export const adminRoutes = {
  path: '/admin',
  element: (
    <ProtectedRoute requiredRoles={[ROLES.ADMIN]}>
      <AppLayout />
    </ProtectedRoute>
  ),
  children: [
    {
      index: true,
      element: withSuspense(lazyPages.AdminPanel),
    },
    { path: '*', element: <Navigate to="/admin" replace /> },
  ],
};
