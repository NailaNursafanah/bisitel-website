import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const SECRET = process.env.JWT_SECRET!;

export function signToken(payload: object) {
  return jwt.sign(payload, SECRET, { expiresIn: '1d' });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

// --- Tambahan khusus user (register/login) ---

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function signUserToken(payload: { id: number; name: string; email: string }) {
  return signToken(payload); // reuse signToken yang sudah ada
}

export function verifyUserToken(token: string) {
  return verifyToken(token) as { id: number; name: string; email: string } | null;
}

export const userCookieOptions = {
  name: 'user_session',
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 60 * 60 * 24, // 1 hari, samain sama expiresIn signToken
};