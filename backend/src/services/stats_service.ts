import { pool } from '../config/database';

export async function getStats() {
  try {
    const [articleRows] = await pool.query<any[]>('SELECT COUNT(*) AS total, COALESCE(SUM(view_count), 0) AS views FROM articles WHERE deleted_at IS NULL');
    const [workRows] = await pool.query<any[]>('SELECT COUNT(*) AS total, COALESCE(SUM(view_count), 0) AS views FROM works WHERE deleted_at IS NULL');
    const [commentRows] = await pool.query<any[]>('SELECT COUNT(*) AS total FROM comments WHERE deleted_at IS NULL');
    const [userRows] = await pool.query<any[]>('SELECT COUNT(*) AS total FROM users WHERE deleted_at IS NULL');

    return {
      articles: { total: Number(articleRows[0]?.total ?? 0), views: Number(articleRows[0]?.views ?? 0) },
      works: { total: Number(workRows[0]?.total ?? 0), views: Number(workRows[0]?.views ?? 0) },
      comments: { total: Number(commentRows[0]?.total ?? 0) },
      users: { total: Number(userRows[0]?.total ?? 0) }
    };
  } catch {
    return {
      articles: { total: 0, views: 0 },
      works: { total: 0, views: 0 },
      comments: { total: 0 },
      users: { total: 0 }
    };
  }
}
