import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET() {
  const result = await sql`
    SELECT code, scan_count, created_at
    FROM qr_codes
    ORDER BY created_at DESC
    LIMIT 10
  `;

  return NextResponse.json(result.rows);
}
