import { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth';

export function getUserId(req: NextRequest) {
  const token = req.cookies.get('user_session')?.value;
  if (!token) return null;
  const payload = verifyToken(token) as { id: number } | null;
  return payload?.id ?? null;
}