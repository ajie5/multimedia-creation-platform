import { api } from './index';
import { ApiResponse, PageData } from '../types/api';

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export async function submitContact(params: { name: string; email: string; message: string }) {
  const { data } = await api.post<ApiResponse<ContactMessage>>('/contact', params);
  return data.data;
}

export async function fetchContactMessages(params: { page: number; limit: number }) {
  const { data } = await api.get<ApiResponse<PageData<ContactMessage>>>('/contact', { params });
  return data.data;
}

export async function markMessageRead(id: number) {
  await api.patch(`/contact/${id}/read`);
}

export async function deleteContactMessage(id: number) {
  await api.delete(`/contact/${id}`);
}
