import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';

const DEFAULT_AUTH_REDIRECT = '/';

interface RedirectIfAuthenticatedProps {
  children: React.ReactNode
  /** Where to redirect when already authenticated */
  redirectTo?: string
}

/**
 * Wraps public routes (login, signup). Redirects to app when already logged in.
 */
export function RedirectIfAuthenticated({
  children,
  redirectTo = DEFAULT_AUTH_REDIRECT,
}: RedirectIfAuthenticatedProps) {
  const location = useLocation();
  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  if (isAuthenticated) {
    const from = (location.state as { from?: { pathname: string } })?.from;
    return <Navigate to={from?.pathname ?? redirectTo} replace />;
  }

  return <>{children}</>;
}
