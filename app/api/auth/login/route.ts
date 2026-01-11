import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { email, password } = await req.json();

  // SIMPLE hardcoded admin (no hashing for now)
  if (email !== 'admin@example.com' || password !== 'admin123') {
    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    );
  }

  const res = NextResponse.json({ success: true });

  res.cookies.set('admin_auth', 'true', {
    httpOnly: true,
    path: '/',
  });

  return res;
}
