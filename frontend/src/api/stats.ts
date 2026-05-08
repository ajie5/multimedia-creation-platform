import { api } from './index';
import { ApiResponse } from '../types/api';

export interface DashboardStats {
  articles: { total: number; views: number };
  works: { total: number; views: number };
  comments: { total: number };
  users: { total: number };
}

export async function fetchStats() {
  const { data } = await api.get<ApiResponse<DashboardStats>>('/stats');
  return data.data;
}
