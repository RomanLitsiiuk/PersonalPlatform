/**
 * Centralized environment configuration
 * All env access goes through this module for type safety and single source of truth
 */
const env = import.meta.env;

export const config = {
  api: {
    baseUrl: env.VITE_API_BASE_URL ?? '/api',
  },
  ws: {
    baseUrl: env.VITE_WS_URL ?? 'ws://localhost:3000',
  },
  app: {
    name: env.VITE_APP_NAME ?? 'Personal Platform',
  },
} as const;
