import { Router } from 'express';
import { wrap } from '../utils/async_handler';
import { listTagsController } from '../controllers/tag_controller';

export const tagRoutes = Router();

tagRoutes.get('/', wrap(listTagsController));
