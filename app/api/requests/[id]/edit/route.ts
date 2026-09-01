import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();

  const cookieStore = await cookies();
  const token = cookieStore.get('user_session')?.value;

  if (!token) {
    return NextResponse.json({ message: 'Belum login' }, { status: 401 });
  }

  const decoded = verifyToken(token) as { email?: string } | null;
  if (!decoded?.email) {
    return NextResponse.json({ message: 'Token tidak valid' }, { status: 401 });
  }

  const [rows]: any = await pool.query(
    'SELECT email, status FROM requests WHERE id = ?',
    [id]
  );

  if (rows.length === 0) {
    return NextResponse.json({ message: 'Data tidak ditemukan' }, { status: 404 });
  }

  const target = rows[0];

  if (target.email !== decoded.email) {
    return NextResponse.json({ message: 'Kamu tidak punya akses ke data ini' }, { status: 403 });
  }

  if (target.status !== 'Pending') {
    return NextResponse.json(
      { message: 'Project yang sudah diproses admin tidak bisa diedit' },
      { status: 400 }
    );
  }

  const { nama, phone, perusahaan, jenis_project, deskripsi, meeting, alamat } = body;

  if (!nama || !phone || !perusahaan || !jenis_project || !deskripsi || !meeting) {
    return NextResponse.json({ message: 'Data tidak lengkap' }, { status: 400 });
  }
  if (meeting === 'Offline' && !alamat) {
    return NextResponse.json({ message: 'Alamat meeting wajib diisi untuk meeting offline' }, { status: 400 });
  }

  await pool.query(
    `UPDATE requests
     SET nama = ?, no_telp = ?, perusahaan = ?, jenis_project = ?, deskripsi = ?, meeting = ?, alamat = ?
     WHERE id = ?`,
    [nama, phone, perusahaan, jenis_project, deskripsi, meeting, meeting === 'Offline' ? alamat : null, id]
  );

  return NextResponse.json({ message: 'Berhasil diperbarui' });
}