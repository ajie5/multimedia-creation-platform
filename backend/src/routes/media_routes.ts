import { Router } from 'express';
import { uploadMediaController } from '../controllers/media_controller';
import { authMiddleware, ownerOnlyMiddleware } from '../middlewares/auth_middleware';
import { uploadMiddleware } from '../middlewares/upload_middleware';
import { wrap } from '../utils/async_handler';

export const mediaRoutes = Router();

mediaRoutes.post('/', authMiddleware, ownerOnlyMiddleware, uploadMiddleware.single('file'), wrap(uploadMediaController));
