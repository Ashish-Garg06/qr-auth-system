import { sql } from '@vercel/postgres';

export async function initDB() {
  await sql`
    CREATE TABLE IF NOT EXISTS qr_codes (
      id SERIAL PRIMARY KEY,
      code VARCHAR(64) UNIQUE NOT NULL,
      status VARCHAR(20) DEFAULT 'unused',
      scan_count INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT NOW(),
      assigned_at TIMESTAMP,
      first_scanned_at TIMESTAMP
    );
  `;
}
