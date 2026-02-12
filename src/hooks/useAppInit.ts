import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setInitialized } from '@/store/slices/app';

/**
 * App initialization hook - runs once on mount
 * Use for: restoring auth from localStorage, loading preferences, etc.
 * Default user is set in main.tsx for development
 */
export function useAppInit() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Future: restore auth token from localStorage
    // const token = localStorage.getItem('auth_token')
    // if (token) { dispatch(loginWithToken(token)) }

    dispatch(setInitialized(true));
  }, [dispatch]);
}
