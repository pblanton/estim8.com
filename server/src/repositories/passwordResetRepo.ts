import { randomUUID } from 'node:crypto';
import { pool } from '../db/pool.js';

export interface PasswordResetRow {
  id: string;
  user_id: string;
  token_hash: string;
  expires_at: Date;
  consumed_at: Date | null;
  created_at: Date;
}

const TTL_HOURS = 1;

export async function createPasswordReset(userId: string, tokenHash: string): Promise<string> {
  const id = randomUUID();
  await pool.query(
    'INSERT INTO password_resets (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL ? HOUR))',
    [id, userId, tokenHash, TTL_HOURS],
  );
  return id;
}

export async function findValidByTokenHash(tokenHash: string): Promise<PasswordResetRow | null> {
  const [rows] = await pool.query(
    'SELECT * FROM password_resets WHERE token_hash = ? AND consumed_at IS NULL AND expires_at > NOW() LIMIT 1',
    [tokenHash],
  );
  const list = rows as PasswordResetRow[];
  return list[0] ?? null;
}

export async function consume(id: string): Promise<void> {
  await pool.query('UPDATE password_resets SET consumed_at = NOW() WHERE id = ?', [id]);
}
