import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../config/database';
import { isDatabaseError } from '../utils/memory_store';

interface TagRow extends RowDataPacket {
  id: number;
  name: string;
  created_at: Date;
}

export interface Tag {
  id: number;
  name: string;
  createdAt: string;
}

export async function listTags(): Promise<Tag[]> {
  try {
    const [rows] = await pool.query<TagRow[]>('SELECT * FROM tags ORDER BY name');
    return rows.map((row) => ({ id: row.id, name: row.name, createdAt: row.created_at.toISOString() }));
  } catch (error) {
    if (isDatabaseError(error)) return [];
    throw error;
  }
}

export async function findOrCreateTags(names: string[]): Promise<number[]> {
  if (names.length === 0) return [];

  try {
    const ids: number[] = [];

    for (const name of names) {
      const trimmed = name.trim();
      if (!trimmed) continue;

      const [existing] = await pool.query<TagRow[]>('SELECT id FROM tags WHERE name = ? LIMIT 1', [trimmed]);

      if (existing[0]) {
        ids.push(existing[0].id);
      } else {
        const [result] = await pool.execute<ResultSetHeader>('INSERT INTO tags (name) VALUES (?)', [trimmed]);
        ids.push(result.insertId);
      }
    }

    return ids;
  } catch (error) {
    if (isDatabaseError(error)) return [];
    throw error;
  }
}

export async function getTagsForArticle(articleId: number): Promise<Tag[]> {
  try {
    const [rows] = await pool.query<TagRow[]>(
      'SELECT t.* FROM tags t JOIN article_tags at ON at.tag_id = t.id WHERE at.article_id = ? ORDER BY t.name',
      [articleId]
    );
    return rows.map((row) => ({ id: row.id, name: row.name, createdAt: row.created_at.toISOString() }));
  } catch {
    return [];
  }
}

export async function getTagsForWork(workId: number): Promise<Tag[]> {
  try {
    const [rows] = await pool.query<TagRow[]>(
      'SELECT t.* FROM tags t JOIN work_tags wt ON wt.tag_id = t.id WHERE wt.work_id = ? ORDER BY t.name',
      [workId]
    );
    return rows.map((row) => ({ id: row.id, name: row.name, createdAt: row.created_at.toISOString() }));
  } catch {
    return [];
  }
}

export async function setArticleTags(articleId: number, tagIds: number[]): Promise<void> {
  try {
    await pool.execute('DELETE FROM article_tags WHERE article_id = ?', [articleId]);
    if (tagIds.length > 0) {
      const values = tagIds.map(() => '(?, ?)').join(', ');
      const params = tagIds.flatMap((tagId) => [articleId, tagId]);
      await pool.execute(`INSERT INTO article_tags (article_id, tag_id) VALUES ${values}`, params);
    }
  } catch {
    // silently ignore for now
  }
}

export async function setWorkTags(workId: number, tagIds: number[]): Promise<void> {
  try {
    await pool.execute('DELETE FROM work_tags WHERE work_id = ?', [workId]);
    if (tagIds.length > 0) {
      const values = tagIds.map(() => '(?, ?)').join(', ');
      const params = tagIds.flatMap((tagId) => [workId, tagId]);
      await pool.execute(`INSERT INTO work_tags (work_id, tag_id) VALUES ${values}`, params);
    }
  } catch {
    // silently ignore for now
  }
}
