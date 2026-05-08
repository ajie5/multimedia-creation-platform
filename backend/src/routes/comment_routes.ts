import { Router } from 'express';
import {
  commentBodySchema,
  commentTargetSchema,
  createCommentController,
  deleteCommentController,
  listCommentsController
} from '../controllers/comment_controller';
import { authMiddleware } from '../middlewares/auth_middleware';
import { validateBody, validateQuery } from '../middlewares/validate_middleware';
import { wrap } from '../utils/async_handler';

export const commentRoutes = Router();

commentRoutes.get('/', validateQuery(commentTargetSchema), wrap(listCommentsController));
commentRoutes.post('/', authMiddleware, validateBody(commentBodySchema), wrap(createCommentController));
commentRoutes.delete('/:id', authMiddleware, wrap(deleteCommentController));
