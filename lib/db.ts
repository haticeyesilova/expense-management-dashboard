// lib/db.ts
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL tanimli degil. .env.local dosyasini kontrol et.");
}

declare global {
  // eslint-disable-next-line no-var
  var __pgPool3: Pool | undefined;
}

export const pool: Pool =
  globalThis.__pgPool3 ??
  new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    ssl: connectionString.includes("sslmode=require")
      ? { rejectUnauthorized: false }
      : undefined,
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.__pgPool3 = pool;
}

export async function query<T = unknown>(
  text: string,
  params?: unknown[]
): Promise<{ rows: T[]; rowCount: number }> {
  const res = await pool.query(text, params);
  return { rows: res.rows as T[], rowCount: res.rowCount ?? 0 };
}
