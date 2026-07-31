import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';
import { signToken } from '@/lib/auth';

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const [rows]: any = await pool.query(
    'SELECT * FROM admins WHERE email = ?',
    [email]
  );

  if (rows.length === 0) {
    return NextResponse.json({ message: 'Email tidak ditemukan' }, { status: 401 });
  }

  const admin = rows[0];
  const isValid = bcrypt.compareSync(password, admin.password);

  if (!isValid) {
    return NextResponse.json({ message: 'Password salah' }, { status: 401 });
  }

  const token = signToken({ id: admin.id, email: admin.email });

  const response = NextResponse.json({ message: 'Login berhasil' });
  response.cookies.set('admin_token', token, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24,
  });

  return response;
}