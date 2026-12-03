import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getAdminFromRequest } from '@/lib/adminAuth';

export async function GET(req: NextRequest) {
  try {
    if (!(await getAdminFromRequest(req))) return NextResponse.json({ message: 'Tidak diizinkan' }, { status: 401 });
    const [rows]: any = await pool.query(
      `SELECT p.id, p.bintang, p.komentar, r.nama, r.jenis_project,
         DATE_FORMAT(p.created_at, '%d/%m/%Y') AS tanggal,
         p.created_at < NOW() - INTERVAL 2 DAY AS diarsipkan
       FROM penilaian p JOIN requests r ON r.id = p.request_id
       ORDER BY p.id DESC`
    );
    return NextResponse.json({ data: rows });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}