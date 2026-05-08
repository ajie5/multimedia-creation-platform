import { api } from './index';
import { ApiResponse, PageData, QueryParams } from '../types/api';
import { Article } from '../types/content';

export interface ArticlePayload {
  title: string;
  summary?: string | null;
  content: string;
  cover_url?: string | null;
  category_id: number;
}

export async function fetchPosts(params: QueryParams) {
  const { data } = await api.get<ApiResponse<PageData<Article>>>('/posts', { params });
  return data.data;
}

export async function fetchPost(id: number) {
  const { data } = await api.get<ApiResponse<Article>>(`/posts/${id}`);
  return data.data;
}

export async function createPost(payload: ArticlePayload) {
  const { data } = await api.post<ApiResponse<Article>>('/posts', payload);
  return data.data;
}

export async function updatePost(id: number, payload: ArticlePayload) {
  const { data } = await api.put<ApiResponse<Article>>(`/posts/${id}`, payload);
  return data.data;
}

export async function deletePost(id: number) {
  await api.delete(`/posts/${id}`);
}
