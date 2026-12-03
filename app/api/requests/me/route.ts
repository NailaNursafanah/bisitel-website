import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getUserId } from '@/lib/userAuth';
import { updateStatusOtomatis } from '@/lib/status';

export async function GET(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ message: 'Kamu harus login dulu' }, { status: 401 });

  try {
    await updateStatusOtomatis();

    // Ambil 1 request waktu terbaru yang belum dijawab per project (kalau ada)
    const [rows]: any = await pool.query(
      `SELECT r.*,
         DATE_FORMAT(r.tanggal_mulai, '%Y-%m-%d') AS tanggal_mulai,
         DATE_FORMAT(r.tanggal_selesai, '%Y-%m-%d') AS tanggal_selesai,
         w.id AS waktu_id,
         DATE_FORMAT(w.tanggal_baru, '%Y-%m-%d') AS waktu_tanggal_baru,
         w.alasan AS waktu_alasan
       FROM requests r
       LEFT JOIN request_waktu w ON w.id = (
         SELECT MAX(w2.id) FROM request_waktu w2
         WHERE w2.request_id = r.id AND w2.status = 'Menunggu'
       )
       WHERE r.user_id = ?
       ORDER BY r.created_at DESC`,
      [userId]
    );
    return NextResponse.json({ data: rows });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}