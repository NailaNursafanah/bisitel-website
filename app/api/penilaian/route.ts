import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getUserId } from '@/lib/userAuth';
import { updateStatusOtomatis } from '@/lib/status';
import { batasBintang } from '@/lib/rating';

const gagal = (message: string, status: number) => NextResponse.json({ message }, { status });

export async function GET(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return gagal('Kamu harus login dulu', 401);

  try {
    await updateStatusOtomatis();
    const [rows]: any = await pool.query(
      `SELECT r.id AS request_id, r.jenis_project, r.deskripsi, r.status, r.created_at,
         p.bintang, p.komentar
       FROM requests r LEFT JOIN penilaian p ON p.request_id = r.id
       WHERE r.user_id = ? AND r.status IN ('Completed', 'Tidak Finish')
       ORDER BY r.created_at ASC, r.id ASC`,
      [userId]
    );
    const data = rows.map((r: any, i: number) => ({
      ...r,
      nomor: i + 1,
      sudah_dinilai: r.bintang !== null,
    }));
    return NextResponse.json({ data });
  } catch (err) {
    console.error(err);
    return gagal('Terjadi kesalahan server', 500);
  }
}

// User kirim penilaian: { request_id, bintang (wajib), komentar? (opsional) }
export async function POST(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return gagal('Kamu harus login dulu', 401);

  try {
    const body = await req.json();
    const bintang = Number(body.bintang);
    const komentar = String(body.komentar ?? '').trim().slice(0, 500);

    const [rows]: any = await pool.query(
      'SELECT id, jenis_project, status FROM requests WHERE id = ? AND user_id = ?',
      [body.request_id, userId]
    );
    const item = rows[0];
    const batas = item ? batasBintang(item.status) : [];
    if (!batas.length) return gagal('Project belum bisa dinilai', 404);
    if (!batas.includes(bintang)) {
      return gagal(`Bintang untuk project ini hanya ${batas.join(', ')}`, 400);
    }

    await pool.query(
      'INSERT INTO penilaian (request_id, user_id, bintang, komentar) VALUES (?, ?, ?, ?)',
      [item.id, userId, bintang, komentar]
    );
    await pool.query(
      `INSERT INTO notifikasi (untuk, user_id, request_id, pesan) VALUES ('admin', NULL, ?, ?)`,
      [item.id, `Penilaian baru bintang ${bintang} untuk project ${item.jenis_project}`]
    );
    return NextResponse.json({ message: 'Penilaian terkirim' });
  } catch (err: any) {
    if (err.code === 'ER_DUP_ENTRY') return gagal('Project ini sudah dinilai', 409);
    console.error(err);
    return gagal('Terjadi kesalahan server', 500);
  }
}