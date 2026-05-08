import { Router } from 'express';
import { listCategoriesController, categoryQuerySchema } from '../controllers/category_controller';
import { validateQuery } from '../middlewares/validate_middleware';
import { wrap } from '../utils/async_handler';

export const categoryRoutes = Router();

categoryRoutes.get('/', validateQuery(categoryQuerySchema), wrap(listCategoriesController));
