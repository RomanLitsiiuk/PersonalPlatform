import { useEffect, useRef, useCallback } from 'react';
import { config } from '@/config';
import { WebSocketService } from './WebSocketService';

export interface UseWebSocketOptions {
  path?: string
  onMessage?: (data: unknown) => void
  onOpen?: () => void
  onClose?: () => void
  connect?: boolean
}

/**
 * Hook for WebSocket connection - ready for real-time features
 * Usage: const { send, connect, disconnect } = useWebSocket({ path: '/ws', onMessage: handleMessage })
 */
export function useWebSocket(options: UseWebSocketOptions = {}) {
  const {
    path = '',
    onMessage,
    onOpen,
    onClose,
    connect = false,
  } = options;

  const serviceRef = useRef<WebSocketService | null>(null);

  const url = `${config.ws.baseUrl.replace(/\/$/, '')}${path}`;
  const handlersRef = useRef({ onMessage, onOpen, onClose });
  handlersRef.current = { onMessage, onOpen, onClose };

  const connectHandler = useCallback(() => {
    if (serviceRef.current) return;

    serviceRef.current = new WebSocketService({
      url,
      onMessage: (data) => handlersRef.current.onMessage?.(data),
      onOpen: () => handlersRef.current.onOpen?.(),
      onClose: () => handlersRef.current.onClose?.(),
    });
    serviceRef.current.connect();
  }, [url]);

  const disconnect = useCallback(() => {
    serviceRef.current?.disconnect();
    serviceRef.current = null;
  }, []);

  const send = useCallback((data: unknown) => {
    serviceRef.current?.send(data);
  }, []);

  useEffect(() => {
    if (connect) {
      connectHandler();
    }
    return () => disconnect();
  }, [connect, connectHandler, disconnect]);

  return { connect: connectHandler, disconnect, send };
}
