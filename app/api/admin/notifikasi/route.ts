import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getAdminFromRequest } from '@/lib/adminAuth';

const ditolak = () => NextResponse.json({ message: 'Tidak diizinkan' }, { status: 401 });
const gagal = () => NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });

function denganNama(pesan: string, nama: string | null) {
  if (!nama) return pesan;
  let m;
  if ((m = pesan.match(/^Project baru: (.+)$/))) return `${nama} mengajukan project baru: ${m[1]}`;
  if ((m = pesan.match(/^Tambahan waktu project (.+) (disetujui|ditolak) user$/))) {
    return `${nama} ${m[2] === 'disetujui' ? 'menyetujui' : 'menolak'} tambahan waktu project ${m[1]}`;
  }
  if ((m = pesan.match(/^Penilaian baru (.+)$/))) return `${nama} memberi penilaian ${m[1]}`;
  return `${nama}: ${pesan}`;
}

// Notifikasi untuk admin
export async function GET(req: NextRequest) {
  try {
    if (!getAdminFromRequest(req)) return ditolak();
    const [rows]: any = await pool.query(
      `SELECT n.id, n.pesan, n.dibaca, n.created_at, COALESCE(u.name, r.nama) AS nama
       FROM notifikasi n
       LEFT JOIN requests r ON r.id = n.request_id
       LEFT JOIN users u ON u.id = r.user_id
       WHERE n.untuk = 'admin'
       ORDER BY n.id DESC LIMIT 100`
    );
    const data = rows.map((n: any) => ({ ...n, pesan: denganNama(n.pesan, n.nama) }));
    return NextResponse.json({ data });
  } catch (err) {
    console.error(err);
    return gagal();
  }
}

// Tandai semua sudah dibaca (otomatis masuk arsip)
export async function PATCH(req: NextRequest) {
  try {
    if (!getAdminFromRequest(req)) return ditolak();
    await pool.query(`UPDATE notifikasi SET dibaca = 1 WHERE untuk = 'admin'`);
    return NextResponse.json({ message: 'OK' });
  } catch (err) {
    console.error(err);
    return gagal();
  }
}