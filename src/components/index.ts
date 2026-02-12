/**
 * Components barrel - use domain-specific imports for tree-shaking:
 * @/components/providers
 * @/components/feedback
 * @/components/layout
 * @/components/forms
 * @/components/auth
 * @/components/game
 * @/components/shared
 */
export { AppInitializer, ThemeProvider } from './providers';
export { ErrorBoundary, PageLoader, NotificationContainer } from './feedback';
export { AppLayout, AuthLayout, Header } from './layout';
export { ProtectedRoute, RedirectIfAuthenticated } from './auth';
export { GameCanvas } from './game';
export * from './forms';
export * from './shared';
