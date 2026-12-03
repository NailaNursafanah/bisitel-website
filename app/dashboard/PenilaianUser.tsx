'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Star, Globe, Smartphone, Monitor, Layers, CheckCircle2, XCircle,
  MessageSquareText, Send, Inbox, ChevronRight,
} from 'lucide-react';
import { batasBintang } from '@/lib/rating';
import './penilaian.css';

type Item = {
  request_id: number;
  nomor: number;
  jenis_project: string;
  deskripsi: string;
  status: string;
  bintang: number | null;
  sudah_dinilai: boolean;
  komentar: string | null;
};

const urutan = (i: number) => ({ '--i': Math.min(i, 8) }) as React.CSSProperties;

function Stars({ nilai, size = 16 }: { nilai: number; size?: number }) {
  return (
    <span className="pnu-stars" aria-label={`${nilai} dari 5 bintang`}>
      {[1, 2, 3, 4, 5].map((n) => (
        // key ikut berubah supaya animasi bintang diputar lagi
        <Star key={`${n}-${n <= nilai}`} size={size} className={n <= nilai ? 'on' : ''} style={urutan(n)} />
      ))}
    </span>
  );
}

function IkonJenis({ jenis }: { jenis: string }) {
  if (jenis === 'Website') return <Globe size={20} />;
  if (jenis === 'Mobile App') return <Smartphone size={20} />;
  if (jenis === 'Desktop App') return <Monitor size={20} />;
  return <Layers size={20} />;
}

function Status({ status }: { status: string }) {
  const gagal = status === 'Tidak Finish';
  return (
    <span className={`pnu-status ${gagal ? 'gagal' : 'selesai'}`}>
      {gagal ? <XCircle size={13} /> : <CheckCircle2 size={13} />} {status}
    </span>
  );
}

export default function PenilaianUser() {
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [aktif, setAktif] = useState<number | null>(null);
  const [pilihan, setPilihan] = useState<number | null>(null);
  const [sorot, setSorot] = useState(0); // bintang yang sedang di-hover
  const [komentar, setKomentar] = useState('');
  const [mengirim, setMengirim] = useState(false);
  const [error, setError] = useState('');
  const detailRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/penilaian');
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.message);
      setData(json?.data || []);
    } catch (err) {
      setError((err as Error).message || 'Gagal memuat project');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  // Geser halus ke bagian review setelah project dipilih
  useEffect(() => {
    if (aktif !== null) detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [aktif]);

  const item = data.find((d) => d.request_id === aktif);
  const batas = item ? batasBintang(item.status) : [];
  const nilai = item?.sudah_dinilai ? item.bintang || 0 : sorot || pilihan || 0;
  const dinilai = data.filter((d) => d.sudah_dinilai).length;
  const persen = data.length ? Math.round((dinilai / data.length) * 100) : 0;

  const pilihProject = (id: number) => {
    setAktif(id);
    setPilihan(null);
    setSorot(0);
    setKomentar('');
    setError('');
  };

  const kirim = async () => {
    setMengirim(true);
    setError('');
    try {
      const res = await fetch('/api/penilaian', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ request_id: aktif, bintang: pilihan, komentar }),
      });
      if (!res.ok) setError((await res.json().catch(() => null))?.message || 'Gagal mengirim');
      await load();
    } catch {
      setError('Gagal terhubung ke server');
    } finally {
      setMengirim(false);
    }
  };

  return (
    <div className="pnu">
      <section className="pnu-hero">
        <div className="pnu-hero-text">
          <span>Ulasan Project</span>
          <h2>Pendapat kamu berarti untuk kami</h2>
          <p>Beri bintang untuk project kamu. Review tulisan boleh diisi, boleh tidak.</p>
        </div>
        <div className="pnu-progress">
          <div className="pnu-progress-angka">
            <strong>{loading ? '-' : `${dinilai}/${data.length}`}</strong>
            <small>project sudah dinilai</small>
          </div>
          <div className="pnu-progress-bar"><i style={{ width: `${persen}%` }} /></div>
        </div>
      </section>

      {error && <p className="pnu-error">{error}</p>}

      <div className="pnu-judul">
        <h3>Pilih Project</h3>
        <p>Klik project yang ingin kamu review.</p>
      </div>

      {loading && (
        <div className="pnu-grid">
          <span className="pnu-skeleton" /><span className="pnu-skeleton" /><span className="pnu-skeleton" />
        </div>
      )}

      {!loading && !data.length && (
        <div className="pnu-empty">
          <Inbox size={30} />
          <p>Belum ada project yang selesai atau tidak finish.</p>
        </div>
      )}

      <div className="pnu-grid">
        {data.map((d, i) => (
          <button key={d.request_id} type="button" style={urutan(i)}
            className={`pnu-project ${aktif === d.request_id ? 'on' : ''}`}
            aria-pressed={aktif === d.request_id}
            onClick={() => pilihProject(d.request_id)}>
            <span className="pnu-project-atas">
              <span className="pnu-ikon"><IkonJenis jenis={d.jenis_project} /></span>
              <Status status={d.status} />
            </span>
            <small>Project {d.nomor}</small>
            <strong>{d.jenis_project}</strong>
            <span className="pnu-desk">{d.deskripsi}</span>
            <span className="pnu-project-bawah">
              {d.sudah_dinilai
                ? <><Stars nilai={d.bintang || 0} size={15} /><em>Sudah dinilai</em></>
                : <><em className="belum">Beri penilaian</em><ChevronRight size={17} /></>}
            </span>
          </button>
        ))}
      </div>

      {item && (
        <div className="pnu-detail" ref={detailRef} key={item.request_id}>
          <div className="pnu-detail-atas">
            <span className="pnu-ikon"><IkonJenis jenis={item.jenis_project} /></span>
            <div className="pnu-detail-nama">
              <small>Review Project {item.nomor}</small>
              <strong>{item.jenis_project}</strong>
              <p>{item.deskripsi}</p>
            </div>
            <div className="pnu-nilai">
              <Stars nilai={nilai} size={22} />
              <b>{nilai}/5</b>
            </div>
          </div>

          {item.sudah_dinilai ? (
            <div className="pnu-hasil">
              {item.komentar ? (
                <div className="pnu-kutipan">
                  <MessageSquareText size={17} />
                  <p>{item.komentar}</p>
                </div>
              ) : (
                <p className="pnu-kosong">Kamu tidak menulis review.</p>
              )}
            </div>
          ) : (
            <>
              <div className="pnu-pilih">
                <strong>Beri bintang <em>wajib</em></strong>
                <div className="pnu-pilih-list" onMouseLeave={() => setSorot(0)}>
                  {[1, 2, 3, 4, 5].map((n, i) => (
                    <button key={n} type="button" style={urutan(i)}
                      disabled={!batas.includes(n)}
                      aria-label={`Bintang ${n}`} aria-pressed={pilihan === n}
                      className={`${n <= nilai ? 'nyala' : ''} ${pilihan === n ? 'on' : ''}`}
                      onMouseEnter={() => batas.includes(n) && setSorot(n)}
                      onClick={() => setPilihan(n)}>
                      <Star size={34} />
                      <span>{n}</span>
                    </button>
                  ))}
                </div>
                <p>
                  Project berstatus <b>{item.status}</b>, jadi kamu bisa memilih bintang {batas.join(', ')}.
                </p>
              </div>

              <label className="pnu-form">
                <span>Review <em>opsional</em></span>
                <textarea rows={4} maxLength={500} value={komentar}
                  placeholder="Ceritakan pengalaman kamu..."
                  onChange={(e) => setKomentar(e.target.value)} />
                <small>{komentar.length}/500</small>
              </label>

              <div className="pnu-aksi">
                <button type="button" className="pnu-btn" disabled={pilihan === null || mengirim} onClick={kirim}>
                  <Send size={16} /> {mengirim ? 'Mengirim...' : 'Kirim Penilaian'}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}