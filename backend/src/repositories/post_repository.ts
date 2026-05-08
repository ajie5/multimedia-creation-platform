import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../config/database';
import { Article } from '../types/domain';
import { getTagsForArticle, setArticleTags } from './tag_repository';
import { isDatabaseError, memoryStore } from '../utils/memory_store';

interface ArticleRow extends RowDataPacket {
  id: number;
  user_id: number;
  author_name: string;
  author_avatar_url: string | null;
  author_bio: string | null;
  title: string;
  summary: string | null;
  content: string;
  cover_url: string | null;
  category_id: number;
  category_name: string;
  year: number;
  view_count: number;
  comment_count: number;
  created_at: Date;
  updated_at: Date;
}

export interface ListQuery {
  page: number;
  limit: number;
  keyword?: string;
  categoryId?: number;
  year?: number;
}

export interface ArticleInput {
  title: string;
  summary?: string | null;
  content: string;
  coverUrl?: string | null;
  categoryId: number;
  tagIds?: number[];
}

function mapArticle(row: ArticleRow): Article {
  return {
    id: row.id,
    userId: row.user_id,
    authorName: row.author_name,
    authorAvatarUrl: row.author_avatar_url,
    authorBio: row.author_bio,
    title: row.title,
    summary: row.summary,
    content: row.content,
    coverUrl: row.cover_url,
    categoryId: row.category_id,
    categoryName: row.category_name,
    year: row.year,
    viewCount: row.view_count,
    commentCount: row.comment_count,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString()
  };
}

function buildWhere(query: ListQuery): { where: string; params: unknown[] } {
  const clauses = ['a.deleted_at IS NULL'];
  const params: unknown[] = [];

  if (query.keyword) {
    clauses.push('(a.title LIKE ? OR a.content LIKE ?)');
    params.push(`%${query.keyword}%`, `%${query.keyword}%`);
  }

  if (query.categoryId) {
    clauses.push('a.category_id = ?');
    params.push(query.categoryId);
  }

  if (query.year) {
    clauses.push('YEAR(a.created_at) = ?');
    params.push(query.year);
  }

  return { where: `WHERE ${clauses.join(' AND ')}`, params };
}

export async function listArticles(query: ListQuery): Promise<{ total: number; items: Article[] }> {
  const { where, params } = buildWhere(query);
  const offset = (query.page - 1) * query.limit;

  try {
    const [countRows] = await pool.query<RowDataPacket[]>(`SELECT COUNT(*) AS total FROM articles a ${where}`, params);
    const [rows] = await pool.query<ArticleRow[]>(
      `SELECT a.*, c.name AS category_name, u.username AS author_name, u.avatar_url AS author_avatar_url, u.bio AS author_bio, YEAR(a.created_at) AS year,
        (SELECT COUNT(*) FROM comments cm WHERE cm.target_type = 'article' AND cm.target_id = a.id AND cm.deleted_at IS NULL) AS comment_count
       FROM articles a
       JOIN categories c ON c.id = a.category_id
       JOIN users u ON u.id = a.user_id
       ${where}
       ORDER BY a.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, query.limit, offset]
    );

    return { total: Number(countRows[0].total), items: rows.map(mapArticle) };
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.listArticles(query);
    }

    throw error;
  }
}

export async function findArticleById(id: number): Promise<Article | null> {
  try {
    const [rows] = await pool.query<ArticleRow[]>(
      `SELECT a.*, c.name AS category_name, u.username AS author_name, u.avatar_url AS author_avatar_url, u.bio AS author_bio, YEAR(a.created_at) AS year,
        (SELECT COUNT(*) FROM comments cm WHERE cm.target_type = 'article' AND cm.target_id = a.id AND cm.deleted_at IS NULL) AS comment_count
       FROM articles a
       JOIN categories c ON c.id = a.category_id
       JOIN users u ON u.id = a.user_id
       WHERE a.id = ? AND a.deleted_at IS NULL
       LIMIT 1`,
      [id]
    );

    if (!rows[0]) return null;

    const article = mapArticle(rows[0]);
    const tags = await getTagsForArticle(id);

    return { ...article, tags };
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.findArticleById(id);
    }

    throw error;
  }
}

export async function incrementArticleViews(id: number): Promise<void> {
  try {
    await pool.execute('UPDATE articles SET view_count = view_count + 1 WHERE id = ?', [id]);
  } catch (error) {
    if (!isDatabaseError(error)) {
      throw error;
    }
  }
}

export async function createArticle(userId: number, input: ArticleInput): Promise<Article> {
  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO articles (user_id, title, summary, content, cover_url, category_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, input.title, input.summary ?? null, input.content, input.coverUrl ?? null, input.categoryId]
    );

    if (input.tagIds && input.tagIds.length > 0) {
      await setArticleTags(result.insertId, input.tagIds);
    }

    return (await findArticleById(result.insertId)) as Article;
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.createArticle(userId, input);
    }

    throw error;
  }
}

export async function updateArticle(id: number, input: ArticleInput): Promise<Article | null> {
  try {
    await pool.execute(
      `UPDATE articles
       SET title = ?, summary = ?, content = ?, cover_url = ?, category_id = ?
       WHERE id = ? AND deleted_at IS NULL`,
      [input.title, input.summary ?? null, input.content, input.coverUrl ?? null, input.categoryId, id]
    );

    if (input.tagIds !== undefined) {
      await setArticleTags(id, input.tagIds);
    }

    return findArticleById(id);
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.updateArticle(id, input);
    }

    throw error;
  }
}

export async function softDeleteArticle(id: number): Promise<void> {
  try {
    await pool.execute('UPDATE articles SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL', [id]);
  } catch (error) {
    if (isDatabaseError(error)) {
      memoryStore.deleteArticle(id);
      return;
    }

    throw error;
  }
}
