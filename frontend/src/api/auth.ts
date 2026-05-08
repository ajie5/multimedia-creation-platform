import { api } from './index';
import { ApiResponse } from '../types/api';
import { AuthResponse, User } from '../types/auth';

export async function registerUser(payload: { username: string; email: string; password: string }) {
  const { data } = await api.post<ApiResponse<{ id: number; username: string; email: string }>>('/auth/register', payload);
  return data.data;
}

export async function loginUser(payload: { email: string; password: string }) {
  const { data } = await api.post<ApiResponse<AuthResponse>>('/auth/login', payload);
  return data.data;
}

export async function fetchProfile() {
  const { data } = await api.get<ApiResponse<User>>('/auth/profile');
  return data.data;
}

export async function fetchSiteOwner() {
  const { data } = await api.get<ApiResponse<User>>('/auth/site-owner');
  return data.data;
}

export async function updateProfile(payload: { username: string; avatarUrl?: string | null; bio?: string | null }) {
  const { data } = await api.put<ApiResponse<User>>('/auth/profile', payload);
  return data.data;
}

export async function logoutUser() {
  const refreshToken = localStorage.getItem('refreshToken');

  if (refreshToken) {
    await api.post('/auth/logout', { refreshToken }).catch(() => {});
  }
}
