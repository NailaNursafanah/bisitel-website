import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { RowDataPacket } from 'mysql2';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('user_session')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Belum login' }, { status: 401 });
    }

    const payload = verifyToken(token) as { id: number } | null;

    if (!payload) {
      return NextResponse.json({ error: 'Sesi tidak valid' }, { status: 401 });
    }

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, nama, email, no_telp, perusahaan, jenis_project, deskripsi,
              meeting, status, tanggal, jam, lokasi, meeting_link, alamat, catatan_admin, created_at
       FROM requests
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [payload.id]
    );

    return NextResponse.json({ data: rows });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 });
  }
}