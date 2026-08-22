import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';

try { process.loadEnvFile(); } catch {}

const sqlite = new Database(process.env.DATABASE_URL ?? './data/barca.db');
sqlite.pragma('journal_mode = WAL');   // 开启 WAL,读写更快、更稳
sqlite.pragma('foreign_keys = ON');    // SQLite 默认关外键,必须手动开

export const db = drizzle(sqlite, { schema });
