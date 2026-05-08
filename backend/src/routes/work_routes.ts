import { Router } from 'express';
import { listQuerySchema } from '../controllers/post_controller';
import {
  createWorkController,
  deleteWorkController,
  getWorkController,
  listWorksController,
  updateWorkController,
  workBodySchema
} from '../controllers/work_controller';
import { authMiddleware, ownerOnlyMiddleware } from '../middlewares/auth_middleware';
import { validateBody, validateQuery } from '../middlewares/validate_middleware';
import { wrap } from '../utils/async_handler';

export const workRoutes = Router();

workRoutes.get('/', validateQuery(listQuerySchema), wrap(listWorksController));
workRoutes.post('/', authMiddleware, ownerOnlyMiddleware, validateBody(workBodySchema), wrap(createWorkController));
workRoutes.get('/:id', wrap(getWorkController));
workRoutes.put('/:id', authMiddleware, ownerOnlyMiddleware, validateBody(workBodySchema), wrap(updateWorkController));
workRoutes.delete('/:id', authMiddleware, ownerOnlyMiddleware, wrap(deleteWorkController));
