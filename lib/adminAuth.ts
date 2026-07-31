import { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth';

export function getAdminFromRequest(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return null;
  return verifyToken(token);
}
