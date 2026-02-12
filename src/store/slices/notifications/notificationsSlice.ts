import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { CONSTANTS } from '@/config';

export type NotificationType = 'success' | 'error' | 'info' | 'warning'

export interface Notification {
  id: string
  type: NotificationType
  message: string
  title?: string
  duration?: number
  createdAt: number
}

interface NotificationsState {
  items: Notification[]
}

const initialState: NotificationsState = {
  items: [],
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (
      state,
      action: PayloadAction<{
        type: NotificationType
        message: string
        title?: string
        duration?: number
      }>
    ) => {
      const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      state.items.push({
        id,
        type: action.payload.type,
        message: action.payload.message,
        title: action.payload.title,
        duration:
          action.payload.duration ?? CONSTANTS.notification.defaultDuration,
        createdAt: Date.now(),
      });
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((n) => n.id !== action.payload);
    },
    clearAll: (state) => {
      state.items = [];
    },
  },
});

export const { addNotification, removeNotification, clearAll } =
  notificationsSlice.actions;
export default notificationsSlice.reducer;
