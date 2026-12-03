import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getUserId } from '@/lib/userAuth';
import { hariIni, tanggalValid, hitungDurasi } from '@/lib/timeline';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ message: 'Kamu harus login dulu' }, { status: 401 });

  try {
    const { id } = await params;
    const { nama, phone, jenis_project, deskripsi, tanggal_mulai, tanggal_selesai } = await req.json();

    if (!nama || !phone || !jenis_project || !deskripsi) {
      return NextResponse.json({ message: 'Data belum lengkap' }, { status: 400 });
    }
    if (!tanggalValid(tanggal_mulai) || !tanggalValid(tanggal_selesai)
        || tanggal_selesai <= tanggal_mulai || tanggal_selesai < hariIni()) {
      return NextResponse.json({ message: 'Tanggal selesai harus setelah tanggal mulai dan belum lewat' }, { status: 400 });
    }

    const [result]: any = await pool.query(
      `UPDATE requests
       SET nama = ?, no_telp = ?, jenis_project = ?, deskripsi = ?,
           tanggal_mulai = ?, tanggal_selesai = ?, perusahaan = ?
       WHERE id = ? AND user_id = ? AND status = 'Pending'`,
      [nama, phone, jenis_project, deskripsi, tanggal_mulai, tanggal_selesai,
        hitungDurasi(tanggal_mulai, tanggal_selesai), id, userId]
    );
    if (result.affectedRows === 0) {
      return NextResponse.json({ message: 'Data tidak bisa diubah' }, { status: 403 });
    }
    return NextResponse.json({ message: 'Perubahan disimpan' });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}