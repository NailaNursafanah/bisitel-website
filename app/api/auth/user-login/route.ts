import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { verifyPassword, signUserToken, userCookieOptions } from '@/lib/auth';
import { RowDataPacket } from 'mysql2';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email dan password wajib diisi' }, { status: 400 });
    }

    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id, name, email, password FROM users WHERE email = ?',
      [email]
    );

    const user = rows[0];
    if (!user) {
      return NextResponse.json({ error: 'Email atau password salah' }, { status: 401 });
    }

    const valid = await verifyPassword(password, user.password);
    if (!valid) {
      return NextResponse.json({ error: 'Email atau password salah' }, { status: 401 });
    }

    const token = signUserToken({ id: user.id, name: user.name, email: user.email });

    const res = NextResponse.json({
      message: 'Login berhasil',
      user: { id: user.id, name: user.name, email: user.email },
    });

    res.cookies.set(userCookieOptions.name, token, userCookieOptions);

    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 });
  }
}