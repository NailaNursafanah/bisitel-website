import { NextResponse } from 'next/server';
import pool from '@/lib/db';

// POST /api/requests  -> dipakai form publik untuk mengirim project request
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      nama, email, phone, perusahaan,
      jenis, deskripsi, budget, timeline,
      meeting, alamat,
    } = body;

    if (!nama || !email || !phone || !jenis || !deskripsi || !timeline) {
      return NextResponse.json({ message: 'Data belum lengkap' }, { status: 400 });
    }
    if (meeting === 'offline' && !alamat) {
      return NextResponse.json({ message: 'Alamat meeting wajib diisi untuk meeting offline' }, { status: 400 });
    }

   await pool.query(
  `INSERT INTO requests
    (nama, email, no_telp, perusahaan, jenis_project, deskripsi, meeting, alamat, status)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  [
    nama,
    email,
    phone,
    perusahaan || null,
    jenis,
    deskripsi,
    meeting,
    meeting === 'offline' ? alamat : null,
    'Pending'
  ]
);
    return NextResponse.json(
  { message: 'Request terkirim' },
  { status: 201 }
);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}

// GET /api/requests  -> dipakai dashboard admin untuk menampilkan daftar request
export async function GET() {
  try {
    const [rows]: any = await pool.query(
      `SELECT * FROM requests ORDER BY created_at DESC`
    );
    return NextResponse.json({ data: rows });
  } catch (err: any) {
  console.error(err);
  return NextResponse.json(
    { message: err.message },
    { status: 500 }
  );
}
}