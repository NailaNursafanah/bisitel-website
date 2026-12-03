import pool from '@/lib/db';
import { hariIni } from '@/lib/timeline';

export async function updateStatusOtomatis() {
  await pool.query(
    `UPDATE requests r SET r.status = 'Completed'
     WHERE r.status = 'Scheduled' AND r.tanggal_selesai < ?
       AND NOT EXISTS (
         SELECT 1 FROM request_waktu w WHERE w.request_id = r.id AND w.status = 'Menunggu'
       )`,
    [hariIni()]
  );
}