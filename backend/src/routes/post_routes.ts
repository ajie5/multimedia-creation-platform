import { Router } from 'express';
import {
  articleBodySchema,
  createPostController,
  deletePostController,
  getPostController,
  listPostsController,
  listQuerySchema,
  updatePostController
} from '../controllers/post_controller';
import { authMiddleware, ownerOnlyMiddleware } from '../middlewares/auth_middleware';
import { validateBody, validateQuery } from '../middlewares/validate_middleware';
import { wrap } from '../utils/async_handler';

export const postRoutes = Router();

postRoutes.get('/', validateQuery(listQuerySchema), wrap(listPostsController));
postRoutes.post('/', authMiddleware, ownerOnlyMiddleware, validateBody(articleBodySchema), wrap(createPostController));
postRoutes.get('/:id', wrap(getPostController));
postRoutes.put('/:id', authMiddleware, ownerOnlyMiddleware, validateBody(articleBodySchema), wrap(updatePostController));
postRoutes.delete('/:id', authMiddleware, ownerOnlyMiddleware, wrap(deletePostController));
