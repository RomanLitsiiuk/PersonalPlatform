/**
 * API endpoint constants - centralized for future backend integration
 * Paths are relative to apiClient baseURL (from VITE_API_BASE_URL)
 */

export const endpoints = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    me: '/auth/me',
    refresh: '/auth/refresh',
  },
  users: {
    base: '/users',
    byId: (id: string) => `/users/${id}`,
  },
} as const;
