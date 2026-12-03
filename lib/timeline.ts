export function hariIni() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());
}

export function tanggalValid(s: unknown): s is string {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

function tambahBulan(d: Date, n: number) {
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + n;
  const hariTerakhir = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(d.getUTCDate(), hariTerakhir)));
}

// Contoh: 2026-12-01 s/d 2027-02-11 -> "2 bulan 10 hari"
export function hitungDurasi(mulai: string, selesai: string) {
  if (!tanggalValid(mulai) || !tanggalValid(selesai) || selesai <= mulai) return '';
  const awal = new Date(`${mulai}T00:00:00Z`);
  const akhir = new Date(`${selesai}T00:00:00Z`);

  let bulan = 0;
  while (tambahBulan(awal, bulan + 1) <= akhir) bulan++;
  const hari = Math.round((akhir.getTime() - tambahBulan(awal, bulan).getTime()) / 86400000);

  return [bulan && `${bulan} bulan`, hari && `${hari} hari`].filter(Boolean).join(' ');
}