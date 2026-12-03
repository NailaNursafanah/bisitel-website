import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { hariIni, tanggalValid, hitungDurasi } from '@/lib/timeline';
import { getAdminFromRequest } from '@/lib/adminAuth';
import { updateStatusOtomatis } from '@/lib/status';

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('user_session')?.value;
    if (!token) {
      return NextResponse.json({ message: 'Kamu harus login dulu untuk mengajukan project' }, { status: 401 });
    }

    const payload = verifyToken(token) as { id: number } | null;
    if (!payload) {
      return NextResponse.json({ message: 'Sesi tidak valid, silakan login ulang' }, { status: 401 });
    }

    const body = await req.json();
    const { nama, email, phone, jenis, deskripsi, tanggal_mulai, tanggal_selesai } = body;

    if (!nama || !email || !phone || !jenis || !deskripsi) {
      return NextResponse.json({ message: 'Data belum lengkap' }, { status: 400 });
    }
    if (!tanggalValid(tanggal_mulai) || !tanggalValid(tanggal_selesai)
        || tanggal_mulai < hariIni() || tanggal_selesai <= tanggal_mulai) {
      return NextResponse.json(
        { message: 'Tanggal mulai minimal hari ini, dan tanggal selesai harus setelahnya' },
        { status: 400 }
      );
    }

    // Kolom perusahaan dipakai untuk menyimpan durasi (timeline)
    const [result]: any = await pool.query(
      `INSERT INTO requests
        (user_id, nama, email, no_telp, perusahaan, jenis_project, deskripsi,
         tanggal_mulai, tanggal_selesai, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        payload.id, nama, email, phone,
        hitungDurasi(tanggal_mulai, tanggal_selesai),
        jenis, deskripsi, tanggal_mulai, tanggal_selesai, 'Pending',
      ]
    );

    await pool.query(
      `INSERT INTO notifikasi (untuk, user_id, request_id, pesan) VALUES ('admin', NULL, ?, ?)`,
      [result.insertId, `Project baru: ${jenis}`]
    );

    return NextResponse.json({ message: 'Request terkirim' }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  if (!getAdminFromRequest(req)) {
    return NextResponse.json({ message: 'Tidak punya akses' }, { status: 401 });
  }

  try {
    await updateStatusOtomatis();

    // DATE_FORMAT supaya tanggal tidak mundur sehari karena zona waktu
    const [rows]: any = await pool.query(
      `SELECT r.*,
         DATE_FORMAT(r.tanggal_mulai, '%Y-%m-%d') AS tanggal_mulai,
         DATE_FORMAT(r.tanggal_selesai, '%Y-%m-%d') AS tanggal_selesai,
         EXISTS (
           SELECT 1 FROM request_waktu w WHERE w.request_id = r.id AND w.status = 'Menunggu'
         ) AS menunggu_waktu,
         EXISTS (
           SELECT 1 FROM request_waktu w WHERE w.request_id = r.id AND w.status = 'Diterima'
         ) AS waktu_diterima
       FROM requests r ORDER BY r.created_at DESC`
    );
    return NextResponse.json({ data: rows });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}