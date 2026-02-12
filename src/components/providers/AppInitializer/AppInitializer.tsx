import { useAppInit } from '@/hooks/useAppInit';

/**
 * Runs app initialization (auth restore, preferences) before router renders.
 * Default user is set in main.tsx for development.
 */
export function AppInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  useAppInit();
  return <>{children}</>;
}
