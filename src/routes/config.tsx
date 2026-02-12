import { lazy, Suspense } from 'react';
import { PageLoader } from '@/components/feedback';

/**
 * Lazy-loaded page components - add new pages here
 */
export const lazyPages = {
  MainPage: lazy(() =>
    import('@/pages/main').then((m) => ({ default: m.MainPage }))
  ),
  GamePage: lazy(() =>
    import('@/pages/game').then((m) => ({ default: m.GamePage }))
  ),
  LoginPage: lazy(() =>
    import('@/pages/auth/login').then((m) => ({ default: m.LoginPage }))
  ),
  SignupPage: lazy(() =>
    import('@/pages/auth/signup').then((m) => ({ default: m.SignupPage }))
  ),
  AdminPanel: lazy(() =>
    import('@/pages/admin').then((m) => ({ default: m.AdminPanel }))
  ),
};

export function withSuspense(Component: React.LazyExoticComponent<React.ComponentType>) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}
