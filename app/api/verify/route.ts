import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function POST(req: Request) {
  const { code } = await req.json();

  if (!code || code.length !== 32) {
    return NextResponse.json({ status: 'fake' });
  }

  const result = await sql`
    SELECT * FROM qr_codes WHERE code = ${code}
  `;

  if (result.rowCount === 0) {
    return NextResponse.json({ status: 'fake' });
  }

  const qr = result.rows[0];

  if (qr.scan_count === 0) {
    await sql`
      UPDATE qr_codes
      SET scan_count = 1,
          status = 'scanned',
          first_scanned_at = NOW()
      WHERE code = ${code}
    `;

    return NextResponse.json({
      status: 'genuine',
      message: 'Authentic product verified'
    });
  }

  await sql`
    UPDATE qr_codes
    SET scan_count = scan_count + 1
    WHERE code = ${code}
  `;

  return NextResponse.json({
    status: 'duplicate',
    message: 'This QR code was already scanned'
  });
}
