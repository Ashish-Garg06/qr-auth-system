import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const isAdminPage = req.nextUrl.pathname.startsWith('/admin');
  const isLoggedIn = req.cookies.get('admin_auth')?.value === 'true';

  if (isAdminPage && !isLoggedIn) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
