import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../config/database';
import { AuthUser, User } from '../types/domain';
import { isDatabaseError, memoryStore } from '../utils/memory_store';

interface UserRow extends RowDataPacket {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  avatar_url: string | null;
  bio: string | null;
  role: 'user' | 'admin';
  created_at: Date;
  updated_at: Date;
}

function mapUser(row: UserRow): User {
  return {
    id: row.id,
    username: row.username,
    email: row.email,
    avatarUrl: row.avatar_url,
    bio: row.bio,
    role: row.role,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString()
  };
}

export async function findUserByEmail(email: string): Promise<AuthUser | null> {
  try {
    const [rows] = await pool.query<UserRow[]>(
      'SELECT * FROM users WHERE email = ? AND deleted_at IS NULL LIMIT 1',
      [email]
    );

    if (!rows[0]) {
      return null;
    }

    return { ...mapUser(rows[0]), passwordHash: rows[0].password_hash };
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.findUserByEmail(email);
    }

    throw error;
  }
}

export async function findUserById(id: number): Promise<User | null> {
  try {
    const [rows] = await pool.query<UserRow[]>(
      'SELECT * FROM users WHERE id = ? AND deleted_at IS NULL LIMIT 1',
      [id]
    );

    return rows[0] ? mapUser(rows[0]) : null;
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.findUserById(id);
    }

    throw error;
  }
}

export async function findUserByUsernameOrEmail(username: string, email: string): Promise<User | null> {
  try {
    const [rows] = await pool.query<UserRow[]>(
      'SELECT * FROM users WHERE (username = ? OR email = ?) AND deleted_at IS NULL LIMIT 1',
      [username, email]
    );

    return rows[0] ? mapUser(rows[0]) : null;
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.findUserByUsernameOrEmail(username, email);
    }

    throw error;
  }
}

export async function createUser(username: string, email: string, passwordHash: string): Promise<User> {
  try {
    const [result] = await pool.execute<ResultSetHeader>(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, passwordHash]
    );

    const user = await findUserById(result.insertId);

    if (!user) {
      throw new Error('Created user not found');
    }

    return user;
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.createUser(username, email, passwordHash);
    }

    throw error;
  }
}

export interface UpdateProfileInput {
  username: string;
  avatarUrl?: string | null;
  bio?: string | null;
}

export async function updateUserProfile(id: number, input: UpdateProfileInput): Promise<User | null> {
  try {
    await pool.execute<ResultSetHeader>(
      'UPDATE users SET username = ?, avatar_url = ?, bio = ? WHERE id = ? AND deleted_at IS NULL',
      [input.username, input.avatarUrl ?? null, input.bio ?? null, id]
    );

    return findUserById(id);
  } catch (error) {
    if (isDatabaseError(error)) {
      return memoryStore.updateUserProfile(id, input);
    }

    throw error;
  }
}
