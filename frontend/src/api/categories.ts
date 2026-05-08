import { api } from './index';
import { ApiResponse } from '../types/api';
import { Category } from '../types/content';

export async function fetchCategories(type?: 'work' | 'article') {
  const { data } = await api.get<ApiResponse<Category[]>>('/categories', { params: { type } });
  return data.data;
}
