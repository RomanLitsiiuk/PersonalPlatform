import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AppState {
  isInitialized: boolean
  globalError: string | null
}

const initialState: AppState = {
  isInitialized: false,
  globalError: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setInitialized: (state, action: PayloadAction<boolean>) => {
      state.isInitialized = action.payload;
    },
    setGlobalError: (state, action: PayloadAction<string | null>) => {
      state.globalError = action.payload;
    },
    clearGlobalError: (state) => {
      state.globalError = null;
    },
  },
});

export const { setInitialized, setGlobalError, clearGlobalError } =
  appSlice.actions;
export default appSlice.reducer;
