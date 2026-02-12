import { ROLES } from './roles';
import type { User } from '@/types';

/**
 * Default user for development - used when no backend auth yet.
 * Role: client. Remove or replace with real auth flow.
 */
export const DEFAULT_DEMO_USER: User = {
  id: 'demo-client-1',
  email: 'client@demo.local',
  name: 'Demo Client',
  role: ROLES.CLIENT,
  createdAt: new Date().toISOString(),
};

export const DEFAULT_DEMO_TOKEN = 'demo-token-placeholder';
