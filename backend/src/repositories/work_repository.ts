import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../config/database';
import { MediaFile, Work } from '../types/domain';
import { ListQuery } from './post_repository';
import { getTagsForWork, setWorkTags } from './tag_repository';
import { isDatabaseError, memoryStore } from '../utils/memory_store';

interface WorkRow extends RowDataPacket {
  id: number;
  user_id: number;
  author_name: string;
  author_avatar_url: string | null;
  author_bio: string | null;
  title: string;
  description: string | null;
  cover_url: string | null;
  category_id: number;
  category_name: string;
  year: number;
  view_count: number;
  comment_count: number;
  created_at: Date;
  updated_at: Date;
}

interface MediaFileRow extends RowDataPacket {
  id: number;
  user_id: number;
  url: string;
  oss_path: string;
  filename: string;
  mime_type: string;
  size: number;
  type: 'image' | 'video';
  created_at: Date;
}

export interface WorkInput {
  title: string;
  description?: string | null;
  categoryId: number;
  year: number;
  coverUrl?: string | null;
  mediaIds?: number[];
  tagIds?: number[];
}

function mapWork(row: WorkRow): Work {
  return {
    id: row.id,
    userId: row.user_id,
    authorName: row.author_name,
    authorAvatarUrl: row.author_avatar_url,
    authorBio: row.author_bio,
    title: row.title,
    description: row.description,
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
  const clauses = ['w.deleted_at IS NULL'];
  const params: unknown[] = [];

  if (query.keyword) {
    clauses.push('(w.title LIKE ? OR w.description LIKE ?)');
    params.push(`%${query.keyword}%`, `%${query.keyword}%`);
  }

  if (query.categoryId) {
    clauses.push('w.category_id = ?');
    params.push(query.categoryId);
  }

  if (query.year) {
    clauses.push('w.year = ?');
    params.push(query.year);
  }

  return { where: `WHERE ${clauses.join(' AND ')}`, params };
}

export async function listWorks(query: ListQuery): Promise<{ total: number; items: Work[] }> {
  const { where, params } = buildWhere(query);
  const offset = (query.page - 1) * query.limit;

  try {
    const [countRows] = await pool.query<RowDataPacket[]>(`SELECT COUNT(*) AS total FROM works w ${where}`, params);
    const [rows] = await pool.query<WorkRow[]>(
      `SELECT w.*, c.name AS category_name, u.username AS author_name, u.avatar_url AS author_avatar_url, u.bio AS author_bio,
        (SELECT COUNT(*) FROM comments cm WHERE cm.target_type = 'work' AND cm.target_id = w.id AND cm.deleted_at IS NULL) AS comment_count
       FROM works w
       JOIN categories c ON c.id = w.category_id
       JOIN users u ON u.id = w.user_id
       ${where}
       ORDER BY w.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, query.limit, offset]
    );

    return { total: Number(countRows[0].total), items: rows.map(mapWork) };
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.listWorks(query);
    }

    throw error;
  }
}

async function findMediaByWorkId(workId: number): Promise<MediaFile[]> {
  try {
    const [rows] = await pool.query<MediaFileRow[]>(
      `SELECT mf.id, mf.user_id, mf.url, mf.oss_path, mf.filename, mf.mime_type, mf.size, mf.type, mf.created_at
       FROM media_files mf
       JOIN work_media wm ON wm.media_id = mf.id
       WHERE wm.work_id = ?
       ORDER BY wm.sort_order`,
      [workId]
    );

    return rows.map((row) => ({
      id: row.id,
      userId: row.user_id,
      url: row.url,
      ossPath: row.oss_path,
      filename: row.filename,
      mimeType: row.mime_type,
      size: row.size,
      type: row.type,
      createdAt: row.created_at.toISOString()
    }));
  } catch {
    return [];
  }
}

export async function findWorkById(id: number): Promise<Work | null> {
  try {
    const [rows] = await pool.query<WorkRow[]>(
      `SELECT w.*, c.name AS category_name, u.username AS author_name, u.avatar_url AS author_avatar_url, u.bio AS author_bio,
        (SELECT COUNT(*) FROM comments cm WHERE cm.target_type = 'work' AND cm.target_id = w.id AND cm.deleted_at IS NULL) AS comment_count
       FROM works w
       JOIN categories c ON c.id = w.category_id
       JOIN users u ON u.id = w.user_id
       WHERE w.id = ? AND w.deleted_at IS NULL
       LIMIT 1`,
      [id]
    );

    if (!rows[0]) {
      return null;
    }

    const work = mapWork(rows[0]);
    const [media, tags] = await Promise.all([findMediaByWorkId(id), getTagsForWork(id)]);

    return { ...work, media, tags };
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.findWorkById(id);
    }

    throw error;
  }
}

export async function incrementWorkViews(id: number): Promise<void> {
  try {
    await pool.execute('UPDATE works SET view_count = view_count + 1 WHERE id = ?', [id]);
  } catch (error) {
    if (!isDatabaseError(error)) {
      throw error;
    }
  }
}

async function replaceWorkMedia(workId: number, mediaIds: number[]): Promise<void> {
  await pool.execute('DELETE FROM work_media WHERE work_id = ?', [workId]);

  if (mediaIds.length === 0) {
    return;
  }

  const values = mediaIds.map((_mediaId, index) => '(?, ?, ?)').join(', ');
  const params = mediaIds.flatMap((mediaId, index) => [workId, mediaId, index]);
  await pool.execute(`INSERT INTO work_media (work_id, media_id, sort_order) VALUES ${values}`, params);
}

export async function createWork(userId: number, input: WorkInput): Promise<Work> {
  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO works (user_id, title, description, cover_url, category_id, year)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, input.title, input.description ?? null, input.coverUrl ?? null, input.categoryId, input.year]
    );

    await replaceWorkMedia(result.insertId, input.mediaIds ?? []);
    if (input.tagIds && input.tagIds.length > 0) {
      await setWorkTags(result.insertId, input.tagIds);
    }
    return (await findWorkById(result.insertId)) as Work;
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.createWork(userId, input);
    }

    throw error;
  }
}

export async function updateWork(id: number, input: WorkInput): Promise<Work | null> {
  try {
    await pool.execute(
      `UPDATE works
       SET title = ?, description = ?, cover_url = ?, category_id = ?, year = ?
       WHERE id = ? AND deleted_at IS NULL`,
      [input.title, input.description ?? null, input.coverUrl ?? null, input.categoryId, input.year, id]
    );

    await replaceWorkMedia(id, input.mediaIds ?? []);
    if (input.tagIds !== undefined) {
      await setWorkTags(id, input.tagIds);
    }
    return findWorkById(id);
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.updateWork(id, input);
    }

    throw error;
  }
}

export async function softDeleteWork(id: number): Promise<void> {
  try {
    await pool.execute('UPDATE works SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL', [id]);
  } catch (error) {
    if (isDatabaseError(error)) {
      memoryStore.deleteWork(id);
      return;
    }

    throw error;
  }
}
