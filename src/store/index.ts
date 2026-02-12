import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/api/rtk/baseApi';
import { authReducer } from './slices/auth';
import { uiReducer } from './slices/ui';
import { appReducer } from './slices/app';
import { notificationsReducer } from './slices/notifications';
import { websocketReducer } from './slices/websocket';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    auth: authReducer,
    ui: uiReducer,
    app: appReducer,
    notifications: notificationsReducer,
    websocket: websocketReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(baseApi.middleware),
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
