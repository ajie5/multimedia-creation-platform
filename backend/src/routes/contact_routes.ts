import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth_middleware';
import {
  submitContactController,
  listContactMessagesController,
  markMessageReadController,
  deleteMessageController
} from '../controllers/contact_controller';

export const contactRoutes = Router();

// 公开：提交留言
contactRoutes.post('/', submitContactController);

// 需要登录：查看/管理留言
contactRoutes.get('/', authMiddleware, listContactMessagesController);
contactRoutes.patch('/:id/read', authMiddleware, markMessageReadController);
contactRoutes.delete('/:id', authMiddleware, deleteMessageController);
