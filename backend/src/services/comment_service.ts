import { findArticleById } from '../repositories/post_repository';
import { findWorkById } from '../repositories/work_repository';
import { createComment, findCommentById, listComments, softDeleteComment } from '../repositories/comment_repository';
import { AppError } from '../utils/app_error';

export async function getComments(targetType: 'article' | 'work', targetId: number) {
  return listComments(targetType, targetId);
}

export async function addComment(userId: number, targetType: 'article' | 'work', targetId: number, content: string) {
  const target = targetType === 'article' ? await findArticleById(targetId) : await findWorkById(targetId);

  if (!target) {
    throw new AppError(404, 404, '评论目标不存在');
  }

  return createComment(userId, targetType, targetId, content);
}

export async function deleteComment(userId: number, role: 'user' | 'admin', id: number) {
  const comment = await findCommentById(id);

  if (!comment) {
    throw new AppError(404, 404, '评论不存在');
  }

  if (role !== 'admin' && comment.userId !== userId) {
    throw new AppError(403, 403, '无权删除该评论');
  }

  await softDeleteComment(id);
  return { id };
}
