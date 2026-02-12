import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error'

interface WebSocketState {
  status: ConnectionStatus
  url: string | null
  error: string | null
  lastMessageAt: number | null
}

const initialState: WebSocketState = {
  status: 'disconnected',
  url: null,
  error: null,
  lastMessageAt: null,
};

const websocketSlice = createSlice({
  name: 'websocket',
  initialState,
  reducers: {
    setConnecting: (state, action: PayloadAction<string>) => {
      state.status = 'connecting';
      state.url = action.payload;
      state.error = null;
    },
    setConnected: (state) => {
      state.status = 'connected';
      state.error = null;
    },
    setDisconnected: (state) => {
      state.status = 'disconnected';
      state.url = null;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.status = 'error';
      state.error = action.payload;
    },
    setLastMessageAt: (state) => {
      state.lastMessageAt = Date.now();
    },
  },
});

export const {
  setConnecting,
  setConnected,
  setDisconnected,
  setError,
  setLastMessageAt,
} = websocketSlice.actions;
export default websocketSlice.reducer;
