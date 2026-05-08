import { Request, Response } from 'express';
import { z } from 'zod';
import { AuthenticatedRequest } from '../types/express';
import { addComment, deleteComment, getComments } from '../services/comment_service';
import { success } from '../utils/response';
import { AppError } from '../utils/app_error';

export const commentTargetSchema = z.object({
  target_type: z.enum(['article', 'work']),
  target_id: z.coerce.number().int().positive()
});

export const commentBodySchema = z.object({
  target_type: z.enum(['article', 'work']),
  target_id: z.number().int().positive(),
  content: z.string().trim().min(1).max(1000)
});

export async function listCommentsController(req: Request, res: Response): Promise<void> {
  res.json(success(await getComments(
    req.query.target_type as 'article' | 'work',
    Number(req.query.target_id)
  )));
}

export async function createCommentController(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, 401, '未授权');
  }

  res.status(201).json(success(await addComment(
    req.user.userId,
    req.body.target_type,
    req.body.target_id,
    req.body.content
  ), '评论成功', 201));
}

export async function deleteCommentController(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, 401, '未授权');
  }

  res.json(success(await deleteComment(req.user.userId, req.user.role, Number(req.params.id)), '删除成功'));
}
