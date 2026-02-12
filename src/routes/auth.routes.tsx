import { lazyPages, withSuspense } from './config';
import { AuthLayout } from '@/components/layout';

/**
 * Public auth routes - no authentication required
 * Login, signup, forgot password - redirect to app when already logged in
 */
export const authRoutes = {
  path: '/auth',
  element: <AuthLayout />,
  children: [
    {
      path: 'login',
      element: withSuspense(lazyPages.LoginPage),
    },
    {
      path: 'signup',
      element: withSuspense(lazyPages.SignupPage),
    },
    // { path: 'forgot-password', element: withSuspense(lazyPages.ForgotPasswordPage) },
  ],
};
