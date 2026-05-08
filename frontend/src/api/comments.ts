import { api } from './index';
import { ApiResponse } from '../types/api';
import { Comment } from '../types/content';

export async function fetchComments(targetType: 'article' | 'work', targetId: number): Promise<Comment[]> {
  const response = await api.get<ApiResponse<Comment[]>>('/comments', {
    params: {
      target_type: targetType,
      target_id: targetId
    }
  });
  return response.data.data;
}

export async function createComment(
  targetType: 'article' | 'work',
  targetId: number,
  content: string
): Promise<Comment> {
  const response = await api.post<ApiResponse<Comment>>('/comments', {
    target_type: targetType,
    target_id: targetId,
    content
  });
  return response.data.data;
}

export async function deleteComment(id: number): Promise<void> {
  await api.delete(`/comments/${id}`);
}
