import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();

  await pool.query(
    `UPDATE requests SET status=?, tanggal=?, jam=?, lokasi=?, meeting_link=?, catatan_admin=? WHERE id=?`,
    [body.status, body.tanggal, body.jam, body.lokasi, body.meeting_link, body.catatan_admin, id]
  );

  return NextResponse.json({ message: 'updated' });
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;

  const cookieStore = await cookies();
  const token = cookieStore.get('user_token')?.value; // sesuaikan nama cookie user kamu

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
      { message: 'Project yang sudah diproses admin tidak bisa dihapus' },
      { status: 400 }
    );
  }

  await pool.query('DELETE FROM requests WHERE id = ?', [id]);

  return NextResponse.json({ message: 'Berhasil dihapus' });
}