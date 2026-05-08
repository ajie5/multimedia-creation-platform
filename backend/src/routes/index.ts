import { Router } from 'express';
import { authRoutes } from './auth_routes';
import { categoryRoutes } from './category_routes';
import { commentRoutes } from './comment_routes';
import { contactRoutes } from './contact_routes';
import { mediaRoutes } from './media_routes';
import { postRoutes } from './post_routes';
import { statsRoutes } from './stats_routes';
import { tagRoutes } from './tag_routes';
import { workRoutes } from './work_routes';

export const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/categories', categoryRoutes);
routes.use('/comments', commentRoutes);
routes.use('/contact', contactRoutes);
routes.use('/media', mediaRoutes);
routes.use('/posts', postRoutes);
routes.use('/stats', statsRoutes);
routes.use('/tags', tagRoutes);
routes.use('/works', workRoutes);
