import { Request, Response } from 'express';
import { z } from 'zod';
import {
  createUserArticle,
  deleteUserArticle,
  getArticle,
  getArticles,
  updateUserArticle
} from '../services/post_service';
import { success } from '../utils/response';
import { AuthenticatedRequest } from '../types/express';
import { AppError } from '../utils/app_error';

export const listQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(10),
  keyword: z.string().optional(),
  category_id: z.coerce.number().int().positive().optional(),
  year: z.coerce.number().int().optional()
});

export const articleBodySchema = z.object({
  title: z.string().min(1).max(100),
  summary: z.string().max(255).optional().nullable(),
  content: z.string().min(1),
  cover_url: z.string().max(255).optional().nullable(),
  category_id: z.coerce.number().int().positive(),
  tag_ids: z.array(z.coerce.number().int().positive()).optional()
});

export async function listPostsController(req: Request, res: Response): Promise<void> {
  res.json(success(await getArticles({
    page: Number(req.query.page),
    limit: Number(req.query.limit),
    keyword: req.query.keyword as string | undefined,
    categoryId: req.query.category_id ? Number(req.query.category_id) : undefined,
    year: req.query.year ? Number(req.query.year) : undefined
  })));
}

export async function getPostController(req: Request, res: Response): Promise<void> {
  res.json(success(await getArticle(Number(req.params.id))));
}

export async function createPostController(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, 401, '未授权');
  }

  res.status(201).json(success(await createUserArticle(req.user.userId, {
    title: req.body.title,
    summary: req.body.summary,
    content: req.body.content,
    coverUrl: req.body.cover_url,
    categoryId: req.body.category_id,
    tagIds: req.body.tag_ids
  }), '创建成功', 201));
}

export async function updatePostController(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, 401, '未授权');
  }

  res.json(success(await updateUserArticle(req.user.userId, req.user.role, Number(req.params.id), {
    title: req.body.title,
    summary: req.body.summary,
    content: req.body.content,
    coverUrl: req.body.cover_url,
    categoryId: req.body.category_id,
    tagIds: req.body.tag_ids
  })));
}

export async function deletePostController(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, 401, '未授权');
  }

  res.json(success(await deleteUserArticle(req.user.userId, req.user.role, Number(req.params.id)), '删除成功'));
}
