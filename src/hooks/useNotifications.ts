import { useCallback } from 'react';
import { useAppDispatch } from '@/store/hooks';
import {
  addNotification,
  removeNotification,
  type NotificationType,
} from '@/store/slices/notifications';

interface ShowNotificationOptions {
  type: NotificationType
  message: string
  title?: string
  duration?: number
}

/**
 * Hook for showing success/error/info popups
 */
export function useNotifications() {
  const dispatch = useAppDispatch();

  const show = useCallback(
    (options: ShowNotificationOptions) => {
      dispatch(addNotification(options));
    },
    [dispatch]
  );

  const success = useCallback(
    (message: string, title?: string) => {
      show({ type: 'success', message, title });
    },
    [show]
  );

  const error = useCallback(
    (message: string, title?: string) => {
      show({ type: 'error', message, title });
    },
    [show]
  );

  const info = useCallback(
    (message: string, title?: string) => {
      show({ type: 'info', message, title });
    },
    [show]
  );

  const warning = useCallback(
    (message: string, title?: string) => {
      show({ type: 'warning', message, title });
    },
    [show]
  );

  const dismiss = useCallback(
    (id: string) => {
      dispatch(removeNotification(id));
    },
    [dispatch]
  );

  return { show, success, error, info, warning, dismiss };
}
