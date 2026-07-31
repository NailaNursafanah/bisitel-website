import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();

  await pool.query(
    `UPDATE requests SET status=?, tanggal=?, jam=?, lokasi=?, meeting_link=?, catatan_admin=? WHERE id=?`,
    [body.status, body.tanggal, body.jam, body.lokasi, body.meeting_link, body.catatan_admin, id]
  );

  return NextResponse.json({ message: 'updated' });
}