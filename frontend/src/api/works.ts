import { api } from './index';
import { ApiResponse, PageData, QueryParams } from '../types/api';
import { Work } from '../types/content';

export interface WorkPayload {
  title: string;
  description?: string | null;
  category_id: number;
  year: number;
  cover_url?: string | null;
  media_ids?: number[];
}

export async function fetchWorks(params: QueryParams) {
  const { data } = await api.get<ApiResponse<PageData<Work>>>('/works', { params });
  return data.data;
}

export async function fetchWork(id: number) {
  const { data } = await api.get<ApiResponse<Work>>(`/works/${id}`);
  return data.data;
}

export async function createWork(payload: WorkPayload) {
  const { data } = await api.post<ApiResponse<Work>>('/works', payload);
  return data.data;
}

export async function updateWork(id: number, payload: WorkPayload) {
  const { data } = await api.put<ApiResponse<Work>>(`/works/${id}`, payload);
  return data.data;
}

export async function deleteWork(id: number) {
  await api.delete(`/works/${id}`);
}
