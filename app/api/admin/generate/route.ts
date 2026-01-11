import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import crypto from 'crypto';

export async function POST() {
  const code = crypto.randomBytes(16).toString('hex');

  await sql`
    INSERT INTO qr_codes (code)
    VALUES (${code})
  `;

  return NextResponse.json({ code });
}
