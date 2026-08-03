import { NextResponse } from 'next/server';
import { userCookieOptions } from '@/lib/auth';

export async function POST() {
  const res = NextResponse.json({ message: 'Logout berhasil' });
  res.cookies.set(userCookieOptions.name, '', { ...userCookieOptions, maxAge: 0 });
  return res;
}