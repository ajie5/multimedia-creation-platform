import { AppError } from '../utils/app_error';
import {
  createWork,
  findWorkById,
  incrementWorkViews,
  listWorks,
  softDeleteWork,
  updateWork,
  WorkInput
} from '../repositories/work_repository';
import { ListQuery } from '../repositories/post_repository';

export async function getWorks(query: ListQuery) {
  return listWorks(query);
}

export async function getWork(id: number) {
  const work = await findWorkById(id);

  if (!work) {
    throw new AppError(404, 404, '资源未找到');
  }

  await incrementWorkViews(id);
  return { ...work, viewCount: work.viewCount + 1 };
}

function canEdit(userId: number, role: 'user' | 'admin', ownerId: number): boolean {
  return role === 'admin' || userId === ownerId;
}

export async function createUserWork(userId: number, input: WorkInput) {
  return createWork(userId, input);
}

export async function updateUserWork(userId: number, role: 'user' | 'admin', id: number, input: WorkInput) {
  const work = await findWorkById(id);

  if (!work) {
    throw new AppError(404, 404, '资源未找到');
  }

  if (!canEdit(userId, role, work.userId)) {
    throw new AppError(403, 403, '无权操作该作品');
  }

  return updateWork(id, input);
}

export async function deleteUserWork(userId: number, role: 'user' | 'admin', id: number) {
  const work = await findWorkById(id);

  if (!work) {
    throw new AppError(404, 404, '资源未找到');
  }

  if (!canEdit(userId, role, work.userId)) {
    throw new AppError(403, 403, '无权操作该作品');
  }

  await softDeleteWork(id);
  return { id };
}
