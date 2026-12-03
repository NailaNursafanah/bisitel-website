import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getAdminFromRequest } from '@/lib/adminAuth';
import { hariIni } from '@/lib/timeline';
import { getUserId } from '@/lib/userAuth';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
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

    if (body.aksi === 'jadwalkan') {
      if (item.status !== 'Pending') {
        return NextResponse.json({ message: 'Hanya project Pending yang bisa dijadwalkan' }, { status: 400 });
      }
      if (!item.tanggal_selesai || item.tanggal_selesai < hariIni()) {
        return NextResponse.json({ message: 'Tanggal selesai kosong atau sudah lewat' }, { status: 400 });
      }
      await pool.query(`UPDATE requests SET status = 'Scheduled' WHERE id = ?`, [id]);
      await pool.query(
        `INSERT INTO notifikasi (untuk, user_id, request_id, pesan) VALUES ('user', ?, ?, ?)`,
        [item.user_id, id, `Project ${item.jenis_project} sudah dijadwalkan`]
      );
      return NextResponse.json({ message: 'Project dijadwalkan' });
    }

    if (body.aksi === 'hasil') {
      if (item.status !== 'Scheduled' && item.status !== 'Completed') {
        return NextResponse.json({ message: 'Hasil project belum bisa diisi' }, { status: 400 });
      }
      const hasil = String(body.hasil ?? '').trim() || null;
      // Hasil sudah diisi saat masih Scheduled -> langsung Completed
      const jadiSelesai = item.status === 'Scheduled' && hasil !== null;

      await pool.query(
        `UPDATE requests SET hasil_project = ?, status = ? WHERE id = ?`,
        [hasil, jadiSelesai ? 'Completed' : item.status, id]
      );

      if (jadiSelesai) {
        // Permintaan tambah waktu yang belum dijawab dibatalkan
        await pool.query(`DELETE FROM request_waktu WHERE request_id = ? AND status = 'Menunggu'`, [id]);
        await pool.query(
          `INSERT INTO notifikasi (untuk, user_id, request_id, pesan) VALUES ('user', ?, ?, ?)`,
          [item.user_id, id, `Project ${item.jenis_project} sudah selesai`]
        );
      }
      return NextResponse.json({ message: 'Hasil project disimpan' });
    }

    return NextResponse.json({ message: 'Aksi tidak dikenal' }, { status: 400 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}

// User menghapus pengajuannya sendiri yang masih Pending
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ message: 'Kamu harus login dulu' }, { status: 401 });

  try {
    const { id } = await params;
    const [result]: any = await pool.query(
      `DELETE FROM requests WHERE id = ? AND user_id = ? AND status = 'Pending'`,
      [id, userId]
    );
    if (result.affectedRows === 0) {
      return NextResponse.json({ message: 'Data tidak bisa dihapus' }, { status: 403 });
    }
    return NextResponse.json({ message: 'Data dihapus' });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}