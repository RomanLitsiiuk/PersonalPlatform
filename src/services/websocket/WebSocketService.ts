import { CONSTANTS } from '@/config';
import { store } from '@/store';
import {
  setConnecting,
  setConnected,
  setDisconnected,
  setError,
  setLastMessageAt,
} from '@/store/slices/websocket';

export type WebSocketMessageHandler = (data: unknown) => void

export interface WebSocketServiceOptions {
  url: string
  onMessage?: WebSocketMessageHandler
  onOpen?: () => void
  onClose?: () => void
  reconnectInterval?: number
  maxReconnectAttempts?: number
}

/**
 * WebSocket service - handles connection, reconnection, message dispatching
 * Use for real-time features: chat, live updates, game state sync
 */
export class WebSocketService {
  private ws: WebSocket | null = null;
  private url: string;
  private onMessage?: WebSocketMessageHandler;
  private onOpen?: () => void;
  private onClose?: () => void;
  private reconnectInterval: number;
  private maxReconnectAttempts: number;
  private reconnectAttempts = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(options: WebSocketServiceOptions) {
    this.url = options.url;
    this.onMessage = options.onMessage;
    this.onOpen = options.onOpen;
    this.onClose = options.onClose;
    this.reconnectInterval =
      options.reconnectInterval ?? CONSTANTS.websocket.defaultReconnectInterval;
    this.maxReconnectAttempts =
      options.maxReconnectAttempts ??
      CONSTANTS.websocket.defaultMaxReconnectAttempts;
  }

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) return;

    store.dispatch(setConnecting(this.url));
    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      this.reconnectAttempts = 0;
      store.dispatch(setConnected());
      this.onOpen?.();
    };

    this.ws.onmessage = (event) => {
      store.dispatch(setLastMessageAt());
      try {
        const data = JSON.parse(event.data);
        this.onMessage?.(data);
      } catch {
        this.onMessage?.(event.data);
      }
    };

    this.ws.onclose = () => {
      store.dispatch(setDisconnected());
      this.ws = null;
      this.onClose?.();
      this.tryReconnect();
    };

    this.ws.onerror = () => {
      store.dispatch(setError('WebSocket connection error'));
    };
  }

  send(data: unknown): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(typeof data === 'string' ? data : JSON.stringify(data));
    }
  }

  disconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.reconnectAttempts = this.maxReconnectAttempts;
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    store.dispatch(setDisconnected());
  }

  private tryReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) return;

    this.reconnectAttempts++;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, this.reconnectInterval);
  }
}
