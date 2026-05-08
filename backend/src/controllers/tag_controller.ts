import { Request, Response } from 'express';
import { z } from 'zod';
import { listTags } from '../services/tag_service';
import { success } from '../utils/response';

export const tagNamesSchema = z.object({
  names: z.array(z.string().min(1).max(30)).max(10).optional()
});

export async function listTagsController(_req: Request, res: Response): Promise<void> {
  res.json(success(await listTags()));
}
