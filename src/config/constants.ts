/**
 * Application constants - centralize magic numbers and configurable values
 */
export const CONSTANTS = {
  notification: {
    defaultDuration: 5000,
    maxVisible: 5,
  },
  websocket: {
    defaultReconnectInterval: 3000,
    defaultMaxReconnectAttempts: 10,
  },
  api: {
    requestTimeout: 10000,
  },
} as const;
