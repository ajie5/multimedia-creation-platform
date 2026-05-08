import { Router } from 'express';
import { wrap } from '../utils/async_handler';
import { statsController } from '../controllers/stats_controller';

export const statsRoutes = Router();

statsRoutes.get('/', wrap(statsController));
