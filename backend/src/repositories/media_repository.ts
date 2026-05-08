import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { pool } from '../config/database';
import { MediaFile } from '../types/domain';
import { isDatabaseError, memoryStore } from '../utils/memory_store';

interface MediaRow extends RowDataPacket {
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

function mapMedia(row: MediaRow): MediaFile {
  return {
    id: row.id,
    userId: row.user_id,
    url: row.url,
    ossPath: row.oss_path,
    filename: row.filename,
    mimeType: row.mime_type,
    size: row.size,
    type: row.type,
    createdAt: row.created_at.toISOString()
  };
}

export interface CreateMediaInput {
  userId: number;
  url: string;
  ossPath: string;
  filename: string;
  mimeType: string;
  size: number;
  type: 'image' | 'video';
}

export async function createMedia(input: CreateMediaInput): Promise<MediaFile> {
  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO media_files (user_id, url, oss_path, filename, mime_type, size, type)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [input.userId, input.url, input.ossPath, input.filename, input.mimeType, input.size, input.type]
    );

    const [rows] = await pool.query<MediaRow[]>('SELECT * FROM media_files WHERE id = ? LIMIT 1', [result.insertId]);
    return mapMedia(rows[0]);
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.createMedia(input);
    }

    throw error;
  }
}

export async function findMediaByIds(ids: number[]): Promise<MediaFile[]> {
  if (ids.length === 0) {
    return [];
  }

  const [rows] = await pool.query<MediaRow[]>('SELECT * FROM media_files WHERE id IN (?)', [ids]);
  return rows.map(mapMedia);
}

export async function findMediaById(id: number): Promise<MediaFile | null> {
  const [rows] = await pool.query<MediaRow[]>('SELECT * FROM media_files WHERE id = ? LIMIT 1', [id]);
  return rows.length > 0 ? mapMedia(rows[0]) : null;
}

export async function deleteMediaRecord(id: number): Promise<boolean> {
  const [result] = await pool.execute<ResultSetHeader>('DELETE FROM media_files WHERE id = ?', [id]);
  return result.affectedRows > 0;
}
