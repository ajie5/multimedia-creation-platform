import { Article, AuthUser, Category, MediaFile, User, Work } from '../types/domain';
import { Comment } from '../repositories/comment_repository';
import { ArticleInput, ListQuery } from '../repositories/post_repository';
import { WorkInput } from '../repositories/work_repository';
import { CreateMediaInput } from '../repositories/media_repository';

export function isDatabaseError(error: unknown): boolean {
  return error instanceof Error && (
    error.message.includes('Access denied') ||
    error.message.includes('ECONNREFUSED') ||
    error.message.includes('ECONNRESET') ||
    error.message.includes('ETIMEDOUT') ||
    error.message.includes('PROTOCOL_SEQUENCE_TIMEOUT') ||
    error.message.includes('Unknown database') ||
    error.message.includes('connect ETIMEDOUT')
  );
}

const now = () => new Date().toISOString();

const users: AuthUser[] = [{
  id: 1,
  username: 'demo',
  email: '1759277918@qq.com',
  passwordHash: '$2a$10$2pJRkcCESMe47B2XNnSQ4e0KkNbghJULERl5N6mSem4d0vM5fvux.',
  avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  bio: '热爱影像、设计与技术的创作者。',
  role: 'admin',
  createdAt: now(),
  updatedAt: now()
}];

const categories: Category[] = [
  { id: 1, name: '摄影', type: 'work', createdAt: now() },
  { id: 2, name: '视频', type: 'work', createdAt: now() },
  { id: 3, name: '设计', type: 'work', createdAt: now() },
  { id: 4, name: '创作笔记', type: 'article', createdAt: now() },
  { id: 5, name: '技术分享', type: 'article', createdAt: now() },
  { id: 6, name: '生活随笔', type: 'article', createdAt: now() }
];

const articles: Article[] = [
  {
    id: 1,
    userId: 1,
    title: '用镜头记录城市的光影层次',
    summary: '从取景、色彩到叙事节奏，整理一次城市影像创作的完整流程。',
    content: '城市影像最迷人的地方，是同一个街角会在不同时间呈现完全不同的气质。\n\n## 光线观察\n\n我通常会先观察光线，再决定画面的情绪：清晨适合柔和的长焦压缩，傍晚则适合更具张力的广角构图。\n\n## 取景节奏\n\n拍摄前会用 10 分钟绕街区走一圈，寻找能形成前景、中景、背景层次的位置。\n\n## 后期整理\n\n最后统一色温和对比度，让整组照片保留城市夜晚的湿润空气感。',
    coverUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
    categoryId: 4,
    categoryName: '创作笔记',
    year: new Date().getFullYear(),
    viewCount: 128,
    commentCount: 1,
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 2,
    userId: 1,
    title: '个人作品集平台的 MVP 设计思路',
    summary: '如何把博客、作品展示和评论互动压缩进一个轻量但完整的 MVP。',
    content: '## 核心路径\n\nMVP 的重点不是功能越多越好，而是让用户能完整完成一次核心路径：浏览、筛选、阅读、互动和发布。\n\n## 功能边界\n\n先把文章、作品、评论和后台发布打通，再考虑复杂编辑器、统计分析和协作能力。',
    coverUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    categoryId: 5,
    categoryName: '技术分享',
    year: new Date().getFullYear(),
    viewCount: 96,
    commentCount: 0,
    createdAt: now(),
    updatedAt: now()
  }
];

const works: Work[] = [
  {
    id: 1,
    userId: 1,
    title: '霓虹街区摄影组图',
    description: '一组围绕夜间霓虹、雨后反射和街头人物剪影展开的城市摄影。',
    categoryId: 1,
    categoryName: '摄影',
    year: 2026,
    coverUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    viewCount: 342,
    commentCount: 1,
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 2,
    userId: 1,
    title: '短片：午后风经过房间',
    description: '一支 60 秒生活感短片，用慢镜头和环境声表现安静的午后。',
    categoryId: 2,
    categoryName: '视频',
    year: 2025,
    coverUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
    viewCount: 215,
    commentCount: 0,
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 3,
    userId: 1,
    title: '个人品牌视觉实验',
    description: '将蓝色渐变、玻璃拟态和柔和阴影结合，探索更轻盈的个人品牌视觉。',
    categoryId: 3,
    categoryName: '设计',
    year: 2026,
    coverUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
    viewCount: 178,
    commentCount: 0,
    createdAt: now(),
    updatedAt: now()
  }
];

const mediaFiles: MediaFile[] = [];
const comments: Comment[] = [
  { id: 1, userId: 1, username: 'demo', targetType: 'work', targetId: 1, content: '这组夜景的颜色层次很舒服。', createdAt: now() },
  { id: 2, userId: 1, username: 'demo', targetType: 'article', targetId: 1, content: '期待后续补充更多调色流程。', createdAt: now() }
];

let userId = 2;
let articleId = 3;
let workId = 4;
let mediaId = 1;
let commentId = 3;

function paginate<T>(items: T[], query: ListQuery): { total: number; items: T[] } {
  const start = (query.page - 1) * query.limit;
  return { total: items.length, items: items.slice(start, start + query.limit) };
}

function matchQuery<T extends { title: string; categoryId: number; year?: number; description?: string | null; content?: string }>(items: T[], query: ListQuery): T[] {
  return items.filter((item) => {
    const keyword = query.keyword?.toLowerCase();
    const text = `${item.title} ${item.description ?? ''} ${item.content ?? ''}`.toLowerCase();
    return (!keyword || text.includes(keyword)) &&
      (!query.categoryId || item.categoryId === query.categoryId) &&
      (!query.year || item.year === query.year);
  });
}

export const memoryStore = {
  listCategories(type?: string): Category[] {
    return type ? categories.filter((category) => category.type === type) : categories;
  },
  findUserByEmail(email: string): AuthUser | null {
    return users.find((user) => user.email === email.trim().replace(/\s+/g, '')) ?? null;
  },
  findUserById(id: number): User | null {
    const user = users.find((item) => item.id === id);
    if (!user) return null;
    const { passwordHash: _passwordHash, ...safeUser } = user;
    return safeUser;
  },
  findUserByUsernameOrEmail(username: string, email: string): User | null {
    const user = users.find((item) => item.username === username || item.email === email);
    if (!user) return null;
    const { passwordHash: _passwordHash, ...safeUser } = user;
    return safeUser;
  },
  createUser(username: string, email: string, passwordHash: string): User {
    const user: AuthUser = { id: userId++, username, email, passwordHash, avatarUrl: null, bio: null, role: 'user', createdAt: now(), updatedAt: now() };
    users.push(user);
    const { passwordHash: _passwordHash, ...safeUser } = user;
    return safeUser;
  },
  updateUserProfile(id: number, input: { username: string; avatarUrl?: string | null; bio?: string | null }): User | null {
    const user = users.find((item) => item.id === id);
    if (!user) return null;
    user.username = input.username;
    user.avatarUrl = input.avatarUrl ?? null;
    user.bio = input.bio ?? null;
    user.updatedAt = now();
    const { passwordHash: _passwordHash, ...safeUser } = user;
    return safeUser;
  },
  listArticles(query: ListQuery) {
    return paginate(matchQuery(articles, query).sort((a, b) => b.id - a.id), query);
  },
  findArticleById(id: number) {
    const article = articles.find((item) => item.id === id);
    const author = article ? users.find((user) => user.id === article.userId) : null;
    return article ? { ...article, authorName: author?.username, authorAvatarUrl: author?.avatarUrl, authorBio: author?.bio } : null;
  },
  createArticle(ownerId: number, input: ArticleInput) {
    const category = categories.find((item) => item.id === input.categoryId);
    const article: Article = {
      id: articleId++,
      userId: ownerId,
      title: input.title,
      summary: input.summary ?? null,
      content: input.content,
      coverUrl: input.coverUrl ?? null,
      categoryId: input.categoryId,
      categoryName: category?.name,
      year: new Date().getFullYear(),
      viewCount: 0,
      commentCount: 0,
      createdAt: now(),
      updatedAt: now()
    };
    articles.unshift(article);
    return article;
  },
  updateArticle(id: number, input: ArticleInput) {
    const article = articles.find((item) => item.id === id);
    if (!article) return null;
    const category = categories.find((item) => item.id === input.categoryId);
    Object.assign(article, input, { coverUrl: input.coverUrl ?? null, categoryId: input.categoryId, categoryName: category?.name, updatedAt: now() });
    return article;
  },
  deleteArticle(id: number) {
    const index = articles.findIndex((item) => item.id === id);
    if (index >= 0) articles.splice(index, 1);
  },
  listWorks(query: ListQuery) {
    return paginate(matchQuery(works, query).sort((a, b) => b.id - a.id), query);
  },
  findWorkById(id: number) {
    const work = works.find((item) => item.id === id);
    const author = work ? users.find((user) => user.id === work.userId) : null;
    return work ? { ...work, authorName: author?.username, authorAvatarUrl: author?.avatarUrl, authorBio: author?.bio } : null;
  },
  createWork(ownerId: number, input: WorkInput) {
    const category = categories.find((item) => item.id === input.categoryId);
    const work: Work = {
      id: workId++,
      userId: ownerId,
      title: input.title,
      description: input.description ?? null,
      categoryId: input.categoryId,
      categoryName: category?.name,
      year: input.year,
      coverUrl: input.coverUrl ?? null,
      viewCount: 0,
      commentCount: 0,
      createdAt: now(),
      updatedAt: now()
    };
    works.unshift(work);
    return work;
  },
  updateWork(id: number, input: WorkInput) {
    const work = works.find((item) => item.id === id);
    if (!work) return null;
    const category = categories.find((item) => item.id === input.categoryId);
    Object.assign(work, input, { coverUrl: input.coverUrl ?? null, categoryId: input.categoryId, categoryName: category?.name, updatedAt: now() });
    return work;
  },
  deleteWork(id: number) {
    const index = works.findIndex((item) => item.id === id);
    if (index >= 0) works.splice(index, 1);
  },
  createMedia(input: CreateMediaInput) {
    const media: MediaFile = { id: mediaId++, ...input, createdAt: now() };
    mediaFiles.push(media);
    return media;
  },
  listComments(targetType: 'article' | 'work', targetId: number) {
    return comments.filter((comment) => comment.targetType === targetType && comment.targetId === targetId);
  },
  createComment(ownerId: number, targetType: 'article' | 'work', targetId: number, content: string) {
    const user = users.find((item) => item.id === ownerId);
    const comment: Comment = { id: commentId++, userId: ownerId, username: user?.username ?? '用户', targetType, targetId, content, createdAt: now() };
    comments.push(comment);
    return comment;
  },
  findCommentById(id: number) {
    return comments.find((comment) => comment.id === id) ?? null;
  },
  deleteComment(id: number) {
    const index = comments.findIndex((comment) => comment.id === id);
    if (index >= 0) comments.splice(index, 1);
  }
};
