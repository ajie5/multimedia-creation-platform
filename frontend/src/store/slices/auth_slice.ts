import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loginUser, fetchProfile, updateProfile, logoutUser } from '../../api/auth';
import { AuthResponse, User } from '../../types/auth';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: localStorage.getItem('accessToken'),
  loading: false,
  error: null
};

export const loginThunk = createAsyncThunk<AuthResponse, { email: string; password: string }>('auth/login', loginUser);
export const profileThunk = createAsyncThunk<User>('auth/profile', fetchProfile);
export const updateProfileThunk = createAsyncThunk<User, { username: string; avatarUrl?: string | null; bio?: string | null }>('auth/updateProfile', updateProfile);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.accessToken = null;
      logoutUser();
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.tokens.accessToken;
        localStorage.setItem('accessToken', action.payload.tokens.accessToken);
        localStorage.setItem('refreshToken', action.payload.tokens.refreshToken);
      })
      .addCase(loginThunk.rejected, (state) => {
        state.loading = false;
        state.error = '登录失败';
      })
      .addCase(profileThunk.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(updateProfileThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfileThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateProfileThunk.rejected, (state) => {
        state.loading = false;
        state.error = '资料更新失败';
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
