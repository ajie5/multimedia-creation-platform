import mysql from 'mysql2/promise';
import { env } from './env';

export const pool = mysql.createPool({
  uri: env.databaseUrl,
  connectTimeout: 1200,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0
});
