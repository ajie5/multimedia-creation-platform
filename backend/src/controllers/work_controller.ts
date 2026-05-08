import { Request, Response } from 'express';
import { z } from 'zod';
import { createUserWork, deleteUserWork, getWork, getWorks, updateUserWork } from '../services/work_service';
import { success } from '../utils/response';
import { AuthenticatedRequest } from '../types/express';
import { AppError } from '../utils/app_error';

export const workBodySchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().optional().nullable(),
  category_id: z.coerce.number().int().positive(),
  year: z.coerce.number().int().min(1900).max(2100),
  cover_url: z.string().max(255).optional().nullable(),
  media_ids: z.array(z.coerce.number().int().positive()).optional(),
  tag_ids: z.array(z.coerce.number().int().positive()).optional()
});

export async function listWorksController(req: Request, res: Response): Promise<void> {
  res.json(success(await getWorks({
    page: Number(req.query.page),
    limit: Number(req.query.limit),
    keyword: req.query.keyword as string | undefined,
    categoryId: req.query.category_id ? Number(req.query.category_id) : undefined,
    year: req.query.year ? Number(req.query.year) : undefined
  })));
}

export async function getWorkController(req: Request, res: Response): Promise<void> {
  res.json(success(await getWork(Number(req.params.id))));
}

export async function createWorkController(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, 401, '未授权');
  }

  res.status(201).json(success(await createUserWork(req.user.userId, {
    title: req.body.title,
    description: req.body.description,
    categoryId: req.body.category_id,
    year: req.body.year,
    coverUrl: req.body.cover_url,
    mediaIds: req.body.media_ids,
    tagIds: req.body.tag_ids
  }), '创建成功', 201));
}

export async function updateWorkController(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, 401, '未授权');
  }

  res.json(success(await updateUserWork(req.user.userId, req.user.role, Number(req.params.id), {
    title: req.body.title,
    description: req.body.description,
    categoryId: req.body.category_id,
    year: req.body.year,
    coverUrl: req.body.cover_url,
    mediaIds: req.body.media_ids,
    tagIds: req.body.tag_ids
  })));
}

export async function deleteWorkController(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, 401, '未授权');
  }

  res.json(success(await deleteUserWork(req.user.userId, req.user.role, Number(req.params.id)), '删除成功'));
}
