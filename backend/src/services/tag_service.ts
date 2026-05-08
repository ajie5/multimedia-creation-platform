import { listTags, findOrCreateTags, getTagsForArticle, getTagsForWork, setArticleTags, setWorkTags } from '../repositories/tag_repository';

export { listTags, getTagsForArticle, getTagsForWork };

export async function createTagsIfNeeded(names: string[]): Promise<number[]> {
  return findOrCreateTags(names);
}

export async function attachArticleTags(articleId: number, tagIds: number[]): Promise<void> {
  await setArticleTags(articleId, tagIds);
}

export async function attachWorkTags(workId: number, tagIds: number[]): Promise<void> {
  await setWorkTags(workId, tagIds);
}
