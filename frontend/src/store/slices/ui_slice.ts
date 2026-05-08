import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';

interface UiState {
  message: string | null;
  themeMode: ThemeMode;
}

const initialThemeMode = (localStorage.getItem('themeMode') as ThemeMode | null) ?? 'light';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { message: null, themeMode: initialThemeMode } as UiState,
  reducers: {
    setMessage(state, action: PayloadAction<string | null>) {
      state.message = action.payload;
    },
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.themeMode = action.payload;
      localStorage.setItem('themeMode', action.payload);
    },
    toggleThemeMode(state) {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
      localStorage.setItem('themeMode', state.themeMode);
    }
  }
});

export const { setMessage, setThemeMode, toggleThemeMode } = uiSlice.actions;
export default uiSlice.reducer;
