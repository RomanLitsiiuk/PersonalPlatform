import axios, { type AxiosError } from 'axios';
import { store } from '@/store';
import { logout } from '@/store/slices/auth';
import { config, CONSTANTS } from '@/config';

export const apiClient = axios.create({
  baseURL: config.api.baseUrl,
  timeout: CONSTANTS.api.requestTimeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach auth token when available
apiClient.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.auth.token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle 401, token refresh (future), etc.
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      store.dispatch(logout());
      // Future: redirect to login
      // window.location.href = '/login'
    }

    return Promise.reject(error);
  }
);

export default apiClient;
