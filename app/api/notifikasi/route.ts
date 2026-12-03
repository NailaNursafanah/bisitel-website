import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getUserId } from '@/lib/userAuth';
  
const ditolak = () => NextResponse.json({ message: 'Kamu harus login dulu' }, { status: 401 });
const gagal = () => NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });

export async function GET(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return ditolak();

  try {
    const [rows]: any = await pool.query(
      `SELECT id, pesan, dibaca, created_at FROM notifikasi
       WHERE untuk = 'user' AND user_id = ?
       ORDER BY id DESC LIMIT 100`,
      [userId]
    );
    return NextResponse.json({ data: rows });
  } catch (err) {
    console.error(err);
    return gagal();
  }
}

// Tandai semua sudah dibaca (otomatis masuk arsip)
export async function PATCH(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return ditolak();

  try {
    await pool.query(
      `UPDATE notifikasi SET dibaca = 1 WHERE untuk = 'user' AND user_id = ?`,
      [userId]
    );
    return NextResponse.json({ message: 'OK' });
  } catch (err) {
    console.error(err);
    return gagal();
  }
}