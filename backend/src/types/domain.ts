export interface User {
  id: number;
  username: string;
  email: string;
  avatarUrl: string | null;
  bio: string | null;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser extends User {
  passwordHash: string;
}

export interface Tag {
  id: number;
  name: string;
  createdAt: string;
}

export interface Article {
  id: number;
  userId: number;
  authorName?: string;
  authorAvatarUrl?: string | null;
  authorBio?: string | null;
  title: string;
  summary: string | null;
  content: string;
  coverUrl: string | null;
  categoryId: number;
  categoryName?: string;
  tags?: Tag[];
  year: number;
  viewCount: number;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Work {
  id: number;
  userId: number;
  authorName?: string;
  authorAvatarUrl?: string | null;
  authorBio?: string | null;
  title: string;
  description: string | null;
  categoryId: number;
  categoryName?: string;
  year: number;
  coverUrl: string | null;
  viewCount: number;
  commentCount: number;
  tags?: Tag[];
  media?: MediaFile[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: number;
  name: string;
  type: 'work' | 'article';
  createdAt: string;
}

export interface MediaFile {
  id: number;
  userId: number;
  url: string;
  ossPath: string;
  filename: string;
  mimeType: string;
  size: number;
  type: 'image' | 'video';
  createdAt: string;
}
