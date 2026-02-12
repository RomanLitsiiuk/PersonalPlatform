import { Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/components/auth';
import { AppLayout } from '@/components/layout';
import { lazyPages, withSuspense } from './config';

/**
 * Protected app routes - require authentication
 * Optional requiredRoles for role-based access
 */
export const appRoutes = {
  path: '/',
  element: (
    <ProtectedRoute>
      <AppLayout />
    </ProtectedRoute>
  ),
  children: [
    { index: true, element: withSuspense(lazyPages.MainPage) },
    {
      path: 'game',
      element: withSuspense(lazyPages.GamePage),
    },
    { path: '*', element: <Navigate to="/" replace /> },
  ],
};
