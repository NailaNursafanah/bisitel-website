  import { NextRequest, NextResponse } from 'next/server';
  import { verifyToken } from '@/lib/auth';

  export const runtime = 'nodejs';

  export function middleware(req: NextRequest) {
    const token = req.cookies.get('admin_token')?.value;
    const isLoginPage = req.nextUrl.pathname === '/admin/login';

    if (isLoginPage) return NextResponse.next();

    if (!token || !verifyToken(token)) {
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }

    return NextResponse.next();
  }

  export const config = {
    matcher: ['/admin/:path*'],
  };