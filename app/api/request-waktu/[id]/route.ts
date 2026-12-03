import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getUserId } from '@/lib/userAuth';
import { hitungDurasi } from '@/lib/timeline';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ message: 'Kamu harus login dulu' }, { status: 401 });

  try {
    const { id } = await params;
    const { jawaban } = await req.json();
    if (jawaban !== 'acc' && jawaban !== 'tidak') {
      return NextResponse.json({ message: 'Jawaban tidak dikenal' }, { status: 400 });
    }

    const [rows]: any = await pool.query(
      `SELECT r.id AS request_id, r.jenis_project,
         DATE_FORMAT(r.tanggal_mulai, '%Y-%m-%d') AS tanggal_mulai,
         DATE_FORMAT(w.tanggal_baru, '%Y-%m-%d') AS tanggal_baru
       FROM request_waktu w JOIN requests r ON r.id = w.request_id
       WHERE w.id = ? AND r.user_id = ? AND w.status = 'Menunggu' AND r.status = 'Scheduled'`,
      [id, userId]
    );
    const item = rows[0];
    if (!item) {
      return NextResponse.json({ message: 'Request tidak ditemukan atau sudah dijawab' }, { status: 404 });
    }

    // Satu query supaya kedua tabel berubah bersamaan
    const [result]: any = jawaban === 'acc'
      ? await pool.query(
          `UPDATE request_waktu w JOIN requests r ON r.id = w.request_id
           SET w.status = 'Diterima', w.dijawab_at = NOW(),
               r.tanggal_selesai = w.tanggal_baru, r.perusahaan = ?
           WHERE w.id = ? AND w.status = 'Menunggu' AND r.status = 'Scheduled'`,
          [hitungDurasi(item.tanggal_mulai, item.tanggal_baru), id]
        )
      : await pool.query(
          `UPDATE request_waktu w JOIN requests r ON r.id = w.request_id
           SET w.status = 'Ditolak', w.dijawab_at = NOW(),
               r.status = 'Tidak Finish', r.hasil_project = NULL
           WHERE w.id = ? AND w.status = 'Menunggu' AND r.status = 'Scheduled'`,
          [id]
        );

    if (result.affectedRows === 0) {
      return NextResponse.json({ message: 'Request sudah dijawab' }, { status: 409 });
    }

    // Request lain yang masih menunggu di project ini sudah tidak berlaku
    await pool.query(
      `DELETE FROM request_waktu WHERE request_id = ? AND status = 'Menunggu'`,
      [item.request_id]
    );

    const pesan = jawaban === 'acc'
      ? `Tambahan waktu project ${item.jenis_project} disetujui user`
      : `Tambahan waktu project ${item.jenis_project} ditolak user`;
    await pool.query(
      `INSERT INTO notifikasi (untuk, user_id, request_id, pesan) VALUES ('admin', NULL, ?, ?)`,
      [item.request_id, pesan]
    );

    return NextResponse.json({ message: 'Jawaban terkirim' });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}