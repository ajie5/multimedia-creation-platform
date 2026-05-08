import { AppError } from '../utils/app_error';
import {
  ArticleInput,
  createArticle,
  findArticleById,
  incrementArticleViews,
  listArticles,
  ListQuery,
  softDeleteArticle,
  updateArticle
} from '../repositories/post_repository';

export async function getArticles(query: ListQuery) {
  return listArticles(query);
}

export async function getArticle(id: number) {
  const article = await findArticleById(id);

  if (!article) {
    throw new AppError(404, 1003, '文章不存在');
  }

  await incrementArticleViews(id);
  return { ...article, viewCount: article.viewCount + 1 };
}

function canEdit(userId: number, role: 'user' | 'admin', ownerId: number): boolean {
  return role === 'admin' || userId === ownerId;
}

export async function createUserArticle(userId: number, input: ArticleInput) {
  return createArticle(userId, input);
}

export async function updateUserArticle(userId: number, role: 'user' | 'admin', id: number, input: ArticleInput) {
  const article = await findArticleById(id);

  if (!article) {
    throw new AppError(404, 1003, '文章不存在');
  }

  if (!canEdit(userId, role, article.userId)) {
    throw new AppError(403, 403, '无权操作该文章');
  }

  return updateArticle(id, input);
}

export async function deleteUserArticle(userId: number, role: 'user' | 'admin', id: number) {
  const article = await findArticleById(id);

  if (!article) {
    throw new AppError(404, 1003, '文章不存在');
  }

  if (!canEdit(userId, role, article.userId)) {
    throw new AppError(403, 403, '无权操作该文章');
  }

  await softDeleteArticle(id);
  return { id };
}
