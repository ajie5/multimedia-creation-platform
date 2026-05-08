import { RowDataPacket } from 'mysql2';
import { pool } from '../config/database';
import { Category } from '../types/domain';
import { isDatabaseError, memoryStore } from '../utils/memory_store';

interface CategoryRow extends RowDataPacket {
  id: number;
  name: string;
  type: 'work' | 'article';
  created_at: Date;
}

export async function findCategories(type?: string): Promise<Category[]> {
  const params: unknown[] = [];
  let sql = 'SELECT id, name, type, created_at FROM categories';

  if (type) {
    sql += ' WHERE type = ?';
    params.push(type);
  }

  sql += ' ORDER BY id ASC';

  try {
    const [rows] = await pool.query<CategoryRow[]>(sql, params);

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      type: row.type,
      createdAt: row.created_at.toISOString()
    }));
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.listCategories(type);
    }

    throw error;
  }
}
