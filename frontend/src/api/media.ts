import { api } from './index';
import { ApiResponse } from '../types/api';

export interface MediaFile {
  id: number;
  userId: number;
  url: string;
  ossPath: string;
  filename: string;
  mimeType: string;
  size: number;
  type: 'image' | 'video';
  createdAt: string;
}

export async function uploadMedia(file: File) {
  const formData = new FormData();
  formData.append('file', file);

  const { data } = await api.post<ApiResponse<MediaFile>>('/media', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

  return data.data;
}
