import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const token = req.cookies.get('user_session')?.value;

  if (!token) {
    return NextResponse.json({ user: null });
  }

  const payload = verifyToken(token) as { id: number; name: string; email: string } | null;

  return NextResponse.json({ user: payload });
}