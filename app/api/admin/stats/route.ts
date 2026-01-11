import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET() {
  const total = await sql`SELECT COUNT(*) FROM qr_codes`;
  const genuine = await sql`SELECT COUNT(*) FROM qr_codes WHERE scan_count = 1`;
  const duplicate = await sql`SELECT COUNT(*) FROM qr_codes WHERE scan_count > 1`;

  return NextResponse.json({
    total: Number(total.rows[0].count),
    genuine: Number(genuine.rows[0].count),
    duplicate: Number(duplicate.rows[0].count),
  });
}
