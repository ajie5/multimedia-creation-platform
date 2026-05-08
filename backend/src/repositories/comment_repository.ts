import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../config/database';
import { isDatabaseError, memoryStore } from '../utils/memory_store';

export interface Comment {
  id: number;
  userId: number;
  username: string;
  targetType: 'article' | 'work';
  targetId: number;
  content: string;
  createdAt: string;
}

interface CommentRow extends RowDataPacket {
  id: number;
  user_id: number;
  username: string;
  target_type: 'article' | 'work';
  target_id: number;
  content: string;
  created_at: Date;
}

function mapComment(row: CommentRow): Comment {
  return {
    id: row.id,
    userId: row.user_id,
    username: row.username,
    targetType: row.target_type,
    targetId: row.target_id,
    content: row.content,
    createdAt: row.created_at.toISOString()
  };
}

export async function listComments(targetType: 'article' | 'work', targetId: number): Promise<Comment[]> {
  try {
    const [rows] = await pool.query<CommentRow[]>(
      `SELECT c.*, u.username
       FROM comments c
       JOIN users u ON u.id = c.user_id
       WHERE c.target_type = ? AND c.target_id = ? AND c.deleted_at IS NULL AND c.status = 'published'
       ORDER BY c.created_at ASC`,
      [targetType, targetId]
    );

    return rows.map(mapComment);
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.listComments(targetType, targetId);
    }

    throw error;
  }
}

export async function createComment(
  userId: number,
  targetType: 'article' | 'work',
  targetId: number,
  content: string
): Promise<Comment> {
  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO comments (user_id, target_type, target_id, content)
       VALUES (?, ?, ?, ?)`,
      [userId, targetType, targetId, content]
    );

    const [rows] = await pool.query<CommentRow[]>(
      `SELECT c.*, u.username
       FROM comments c
       JOIN users u ON u.id = c.user_id
       WHERE c.id = ?
       LIMIT 1`,
      [result.insertId]
    );

    return mapComment(rows[0]);
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.createComment(userId, targetType, targetId, content);
    }

    throw error;
  }
}

export async function findCommentById(id: number): Promise<Comment | null> {
  try {
    const [rows] = await pool.query<CommentRow[]>(
      `SELECT c.*, u.username
       FROM comments c
       JOIN users u ON u.id = c.user_id
       WHERE c.id = ? AND c.deleted_at IS NULL
       LIMIT 1`,
      [id]
    );

    return rows[0] ? mapComment(rows[0]) : null;
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.findCommentById(id);
    }

    throw error;
  }
}

export async function softDeleteComment(id: number): Promise<void> {
  try {
    await pool.execute('UPDATE comments SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL', [id]);
  } catch (error) {
    if (isDatabaseError(error)) {
      memoryStore.deleteComment(id);
      return;
    }

    throw error;
  }
}
