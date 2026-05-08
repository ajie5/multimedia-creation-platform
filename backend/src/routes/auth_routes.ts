import { Router } from 'express';
import { loginRateLimit } from '../middlewares/rate_limit_middleware';
import { validateBody } from '../middlewares/validate_middleware';
import { authMiddleware } from '../middlewares/auth_middleware';
import { wrap } from '../utils/async_handler';
import {
  loginController,
  loginSchema,
  logoutController,
  logoutSchema,
  profileController,
  refreshController,
  refreshSchema,
  registerController,
  registerSchema,
  siteOwnerProfileController,
  updateProfileController,
  updateProfileSchema
} from '../controllers/auth_controller';

export const authRoutes = Router();

authRoutes.post('/register', validateBody(registerSchema), wrap(registerController));
authRoutes.post('/login', loginRateLimit, validateBody(loginSchema), wrap(loginController));
authRoutes.post('/refresh', validateBody(refreshSchema), wrap(refreshController));
authRoutes.post('/logout', authMiddleware, validateBody(logoutSchema), wrap(logoutController));
authRoutes.get('/site-owner', wrap(siteOwnerProfileController));
authRoutes.get('/profile', authMiddleware, wrap(profileController));
authRoutes.put('/profile', authMiddleware, validateBody(updateProfileSchema), wrap(updateProfileController));
