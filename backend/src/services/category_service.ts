import { findCategories } from '../repositories/category_repository';

export async function getCategories(type?: string) {
  return findCategories(type);
}
