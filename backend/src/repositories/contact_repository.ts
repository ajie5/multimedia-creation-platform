import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { pool } from '../config/database';

interface ContactMessageRow extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  message: string;
  is_read: number;
  created_at: Date;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

function mapMessage(row: ContactMessageRow): ContactMessage {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    isRead: row.is_read === 1,
    createdAt: row.created_at.toISOString()
  };
}

export interface CreateContactInput {
  name: string;
  email: string;
  message: string;
}

export async function createContactMessage(input: CreateContactInput): Promise<ContactMessage> {
  const [result] = await pool.execute<ResultSetHeader>(
    'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
    [input.name, input.email, input.message]
  );

  const [rows] = await pool.query<ContactMessageRow[]>('SELECT * FROM contact_messages WHERE id = ? LIMIT 1', [result.insertId]);
  return mapMessage(rows[0]);
}

export async function listContactMessages(page: number, limit: number): Promise<{ total: number; items: ContactMessage[] }> {
  const offset = (page - 1) * limit;
  const [countRows] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) AS total FROM contact_messages');
  const [rows] = await pool.query<ContactMessageRow[]>(
    'SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT ? OFFSET ?',
    [limit, offset]
  );

  return { total: Number(countRows[0].total), items: rows.map(mapMessage) };
}

export async function markContactMessageRead(id: number): Promise<void> {
  await pool.execute('UPDATE contact_messages SET is_read = 1 WHERE id = ?', [id]);
}

export async function deleteContactMessage(id: number): Promise<boolean> {
  const [result] = await pool.execute<ResultSetHeader>('DELETE FROM contact_messages WHERE id = ?', [id]);
  return result.affectedRows > 0;
}
