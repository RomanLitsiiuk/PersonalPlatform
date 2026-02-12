import { createBrowserRouter, Navigate } from 'react-router-dom';
import { adminRoutes } from './admin.routes';
import { appRoutes } from './app.routes';
import { authRoutes } from './auth.routes';

/**
 * Root router - composes all route domains
 * Auth (public), app (authenticated), admin (admin only)
 */
export const router = createBrowserRouter([
  authRoutes,
  appRoutes,
  adminRoutes,
  { path: '*', element: <Navigate to="/" replace /> },
]);
