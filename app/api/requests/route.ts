import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { verifyToken } from '@/lib/auth';
  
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
    const {
      nama, email, phone, perusahaan,
      jenis, deskripsi,
      meeting, alamat,
    } = body;

    if (!nama || !email || !phone || !jenis || !deskripsi || !perusahaan) {
      return NextResponse.json({ message: 'Data belum lengkap' }, { status: 400 });
    }
    if (meeting === 'offline' && !alamat) {
      return NextResponse.json({ message: 'Alamat meeting wajib diisi untuk meeting offline' }, { status: 400 });
    }

    const meetingValue = meeting === 'offline' ? 'Offline' : 'Online';

    await pool.query(
      `INSERT INTO requests
        (user_id, nama, email, no_telp, perusahaan, jenis_project, deskripsi, meeting, alamat, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        payload.id,
        nama,
        email,
        phone,
        perusahaan,
        jenis,
        deskripsi,
        meetingValue,
        meeting === 'offline' ? alamat : null,
        'Pending',
      ]
    );

    return NextResponse.json({ message: 'Request terkirim' }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const [rows]: any = await pool.query(
      `SELECT * FROM requests ORDER BY created_at DESC`
    );
    return NextResponse.json({ data: rows });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}