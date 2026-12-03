'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Star, MessageSquareText, Inbox, MessagesSquare, ThumbsUp, TriangleAlert } from 'lucide-react';
// penilaian.css masih dipakai tombol "Kembali" di halaman
import '../../dashboard/penilaian.css';
import './penilaian-admin.css';

type Item = {
  id: number;
  nama: string;
  jenis_project: string;
  bintang: number;
  komentar: string;
  tanggal: string;
  diarsipkan: number; // 1 = sudah lebih dari 2 hari
};

function Stars({ nilai, size = 16 }: { nilai: number; size?: number }) {
  return (
    <span className="pnx-stars" aria-label={`${nilai} dari 5 bintang`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} className={n <= nilai ? 'on' : ''} />
      ))}
    </span>
  );
}

// Angka naik halus dari nilai sebelumnya
function useCountUp(target: number) {
  const [nilai, setNilai] = useState(0);
  const sebelumnya = useRef(0);

  useEffect(() => {
    const dari = sebelumnya.current;
    const mulai = performance.now();
    let raf = 0;
    const jalan = (t: number) => {
      const p = Math.min(1, (t - mulai) / 1100);
      const v = dari + (target - dari) * (1 - Math.pow(1 - p, 3));
      sebelumnya.current = v;
      setNilai(v);
      if (p < 1) raf = requestAnimationFrame(jalan);
    };
    raf = requestAnimationFrame(jalan);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return nilai;
}

// 4.5 -> "4,5", 5 -> "5"
const angka = (v: number) => String(Math.round(v * 10) / 10).replace('.', ',');
const KELILING = 2 * Math.PI * 70;

// Kedua props opsional: dashboard utama memanggil komponen ini tanpa props
type Props = {
  arsip?: boolean;
  onJumlahArsip?: (n: number) => void;
};

export default function PenilaianAdmin({ arsip = false, onJumlahArsip }: Props) {
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(0); // 0 = semua
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/penilaian');
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        setError(res.status === 401
          ? 'Sesi admin habis. Silakan login lagi.'
          : `Gagal memuat penilaian (error ${res.status}). ${json?.message || ''}`);
        return;
      }
      setData(json?.data || []);
      setError('');
    } catch {
      setError('Gagal terhubung ke server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, [load]);

  const total = data.length;
  const rata = total ? data.reduce((s, d) => s + d.bintang, 0) / total : 0;
  const jumlah = (n: number) => data.filter((d) => d.bintang === n).length;
  // Ringkasan di atas menghitung semua ulasan, daftar di bawah dipisah baru / arsip
  const daftar = data.filter((d) => Boolean(d.diarsipkan) === arsip);
  const tampil = filter ? daftar.filter((d) => d.bintang === filter) : daftar;
  const jumlahArsip = data.filter((d) => d.diarsipkan).length;

  useEffect(() => { onJumlahArsip?.(jumlahArsip); }, [jumlahArsip, onJumlahArsip]);
  const puas = total ? ((jumlah(5) + jumlah(4)) / total) * 100 : 0;

  const rataAnim = useCountUp(rata);
  const totalAnim = useCountUp(total);
  const puasAnim = useCountUp(puas);
  const rendahAnim = useCountUp(jumlah(1) + jumlah(2));

  return (
    <div className="pnx">
      {error && <p className="pnx-error">{error}</p>}

      <section className="pnx-summary">
        <div className="pnx-score">
          <span className="pnx-label">Rata-rata penilaian</span>
          <div className="pnx-ring">
            <svg viewBox="0 0 160 160" aria-hidden="true">
              <defs>
                <linearGradient id="pnx-emas" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#fde68a" />
                </linearGradient>
              </defs>
              <circle cx="80" cy="80" r="70" className="pnx-ring-track" />
              <circle cx="80" cy="80" r="70" className="pnx-ring-fill"
                strokeDasharray={KELILING} strokeDashoffset={KELILING * (1 - rataAnim / 5)} />
            </svg>
            <strong>{total ? angka(rataAnim) : '-'}<em>/5</em></strong>
          </div>
          <Stars nilai={Math.round(rata)} size={18} />
        </div>

        <div className="pnx-dist">
          <span className="pnx-label">Sebaran bintang</span>
          <div className="pnx-bars">
            {[5, 4, 3, 2, 1].map((n, i) => (
              <button type="button" key={n} className={`pnx-bar ${filter === n ? 'on' : ''}`}
                style={{ '--i': i } as React.CSSProperties}
                onClick={() => setFilter(filter === n ? 0 : n)}>
                <span>{n} <Star size={12} /></span>
                <div><i style={{ width: `${total && !loading ? (jumlah(n) / total) * 100 : 0}%` }} /></div>
                <b>{jumlah(n)}</b>
              </button>
            ))}
          </div>
        </div>

        <div className="pnx-stats">
          {[
            { label: 'Total ulasan', nilai: String(Math.round(totalAnim)), ikon: <MessagesSquare size={18} />, warna: 'biru' },
            { label: 'Tingkat kepuasan', nilai: `${Math.round(puasAnim)}%`, ikon: <ThumbsUp size={18} />, warna: 'hijau' },
            { label: 'Perlu perhatian', nilai: String(Math.round(rendahAnim)), ikon: <TriangleAlert size={18} />, warna: 'merah' },
          ].map((k, i) => (
            <div className="pnx-stat" key={k.label} style={{ '--i': i } as React.CSSProperties}>
              <span className={`pnx-stat-icon ${k.warna}`}>{k.ikon}</span>
              <div>
                <b>{k.nilai}</b>
                <small>{k.label}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="pnx-toolbar">
        <div>
          <h3>{arsip ? 'Arsip Ulasan' : 'Ulasan Terbaru'}</h3>
          <p className="pnx-ket">{arsip ? 'Ulasan yang sudah lebih dari 2 hari.' : 'Ulasan dalam 2 hari terakhir.'}</p>
        </div>
        <div className="pnx-filter">
          {[0, 5, 4, 3, 2, 1].map((n) => (
            <button key={n} type="button" className={filter === n ? 'on' : ''} onClick={() => setFilter(n)}>
              {n === 0 ? 'Semua' : <>{n} <Star size={12} /></>}
            </button>
          ))}
        </div>
      </div>

      {loading && <div className="pnx-empty">Memuat penilaian...</div>}

      {!loading && !error && !tampil.length && (
        <div className="pnx-empty">
          <Inbox size={28} />
          <p>
            {arsip ? 'Belum ada ulasan di arsip' : 'Belum ada ulasan baru'}
            {filter ? ` dengan bintang ${filter}.` : '.'}
          </p>
        </div>
      )}

      {/* key berubah supaya animasi diputar lagi saat filter atau tampilan diganti */}
      <div className="pnx-list" key={`${arsip}-${filter}`}>
        {tampil.map((p, i) => (
          <article className="pnx-card" key={p.id} style={{ '--i': Math.min(i, 8) } as React.CSSProperties}>
            <header>
              <span className="pnx-avatar">{p.nama.trim().charAt(0).toUpperCase()}</span>
              <div className="pnx-who">
                <strong>{p.nama}</strong>
                <div className="pnx-meta">
                  <span>{p.jenis_project}</span>
                  <time>{p.tanggal}</time>
                </div>
              </div>
              <div className="pnx-rating">
                <Stars nilai={p.bintang} size={18} />
                <small>{p.bintang}/5</small>
              </div>
            </header>

            {p.komentar ? (
              <blockquote>
                <MessageSquareText size={16} />
                <p>{p.komentar}</p>
              </blockquote>
            ) : (
              <p className="pnx-pesan">User tidak menulis review.</p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}