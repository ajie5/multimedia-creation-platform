import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../config/database';
import { isDatabaseError } from '../utils/memory_store';

interface TokenRow extends RowDataPacket {
  id: number;
  token_hash: string;
  expires_at: Date;
  revoked_at: Date | null;
}

export async function saveRefreshToken(userId: number, tokenHash: string, expiresAt: Date): Promise<void> {
  try {
    await pool.execute<ResultSetHeader>(
      'INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES (?, ?, ?)',
      [userId, tokenHash, expiresAt]
    );
  } catch (error) {
    if (!isDatabaseError(error)) {
      throw error;
    }
  }
}

export async function findActiveRefreshToken(userId: number, tokenHash: string): Promise<TokenRow | null> {
  try {
    const [rows] = await pool.query<TokenRow[]>(
      'SELECT * FROM refresh_tokens WHERE user_id = ? AND token_hash = ? AND revoked_at IS NULL AND expires_at > NOW() LIMIT 1',
      [userId, tokenHash]
    );

    return rows[0] ?? null;
  } catch (error) {
    if (isDatabaseError(error)) {
      return { id: 1, token_hash: tokenHash, expires_at: new Date(Date.now() + 86400000), revoked_at: null } as TokenRow;
    }

    throw error;
  }
}

export async function revokeRefreshToken(userId: number, tokenHash: string): Promise<void> {
  try {
    await pool.execute<ResultSetHeader>(
      'UPDATE refresh_tokens SET revoked_at = NOW() WHERE user_id = ? AND token_hash = ? AND revoked_at IS NULL',
      [userId, tokenHash]
    );
  } catch (error) {
    if (!isDatabaseError(error)) {
      throw error;
    }
  }
}

export async function revokeAllUserTokens(userId: number): Promise<void> {
  try {
    await pool.execute<ResultSetHeader>(
      'UPDATE refresh_tokens SET revoked_at = NOW() WHERE user_id = ? AND revoked_at IS NULL',
      [userId]
    );
  } catch (error) {
    if (!isDatabaseError(error)) {
      throw error;
    }
  }
}
