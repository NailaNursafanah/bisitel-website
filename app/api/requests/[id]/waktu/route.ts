import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getAdminFromRequest } from '@/lib/adminAuth';
import { hariIni, tanggalValid } from '@/lib/timeline';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!getAdminFromRequest(req)) {
    return NextResponse.json({ message: 'Tidak punya akses' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await req.json();

    const [rows]: any = await pool.query(
      `SELECT user_id, jenis_project, status,
         DATE_FORMAT(tanggal_selesai, '%Y-%m-%d') AS tanggal_selesai
       FROM requests WHERE id = ?`,
      [id]
    );
    const item = rows[0];
    if (!item) return NextResponse.json({ message: 'Data tidak ditemukan' }, { status: 404 });

    const tanggalBaru = body.tanggal_baru;
    const alasan = String(body.alasan ?? '').trim();

    if (item.status !== 'Scheduled' || !item.tanggal_selesai) {
      return NextResponse.json({ message: 'Request waktu hanya untuk project Scheduled' }, { status: 400 });
    }
    if (!tanggalValid(tanggalBaru) || tanggalBaru <= item.tanggal_selesai || tanggalBaru < hariIni()) {
      return NextResponse.json({ message: 'Tanggal baru harus setelah tanggal selesai sekarang' }, { status: 400 });
    }
    if (!alasan) {
      return NextResponse.json({ message: 'Alasan wajib diisi' }, { status: 400 });
    }

    // Satu project hanya bisa sekali dapat tambahan waktu
    const [sebelumnya]: any = await pool.query(
      `SELECT status FROM request_waktu WHERE request_id = ? AND status IN ('Menunggu', 'Diterima')`,
      [id]
    );
    if (sebelumnya.length > 0) {
      const message = sebelumnya[0].status === 'Menunggu'
        ? 'Masih menunggu jawaban user'
        : 'Tambahan waktu sudah disetujui sebelumnya';
      return NextResponse.json({ message }, { status: 409 });
    }

    await pool.query(
      `INSERT INTO request_waktu (request_id, tanggal_lama, tanggal_baru, alasan) VALUES (?, ?, ?, ?)`,
      [id, item.tanggal_selesai, tanggalBaru, alasan]
    );
    await pool.query(
      `INSERT INTO notifikasi (untuk, user_id, request_id, pesan) VALUES ('user', ?, ?, ?)`,
      [item.user_id, id, `Admin meminta tambahan waktu untuk project ${item.jenis_project}`]
    );

    return NextResponse.json({ message: 'Request waktu terkirim' }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}