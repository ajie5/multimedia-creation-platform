import { Request, Response } from 'express';
import { getStats } from '../services/stats_service';
import { success } from '../utils/response';

export async function statsController(_req: Request, res: Response): Promise<void> {
  res.json(success(await getStats()));
}
