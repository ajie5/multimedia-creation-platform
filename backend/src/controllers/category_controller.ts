import { Request, Response } from 'express';
import { z } from 'zod';
import { getCategories } from '../services/category_service';
import { success } from '../utils/response';

export const categoryQuerySchema = z.object({
  type: z.enum(['work', 'article']).optional()
});

export async function listCategoriesController(req: Request, res: Response): Promise<void> {
  res.json(success(await getCategories(req.query.type as string | undefined)));
}
