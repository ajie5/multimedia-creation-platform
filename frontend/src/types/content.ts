import { MediaFile } from '../api/media';

export interface Tag {
  id: number;
  name: string;
}

export interface Category {
  id: number;
  name: string;
  type: 'work' | 'article';
  createdAt?: string;
}

export interface Article {
  id: number;
  userId?: number;
  authorName?: string;
  authorAvatarUrl?: string | null;
  authorBio?: string | null;
  title: string;
  summary?: string | null;
  content?: string;
  coverUrl?: string | null;
  categoryId?: number;
  categoryName?: string;
  tags?: Tag[];
  year?: number;
  viewCount?: number;
  commentCount?: number;
  createdAt: string;
}

export interface Work {
  id: number;
  userId?: number;
  authorName?: string;
  authorAvatarUrl?: string | null;
  authorBio?: string | null;
  title: string;
  description?: string | null;
  coverUrl?: string | null;
  categoryId?: number;
  categoryName?: string;
  tags?: Tag[];
  year: number;
  viewCount?: number;
  commentCount?: number;
  media?: MediaFile[];
  createdAt?: string;
}

export interface Comment {
  id: number;
  userId: number;
  username: string;
  targetType: 'article' | 'work';
  targetId: number;
  content: string;
  createdAt: string;
}
