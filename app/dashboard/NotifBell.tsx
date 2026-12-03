'use client';

import { useEffect, useRef, useState } from 'react';
import { Bell, BellRing, Check, CheckCheck, X, ArrowRight, ArrowLeft, Archive, Clock3 } from 'lucide-react';

export type Notif = { id: number; pesan: string; dibaca: number; created_at: string };

export type RequestWaktu = {
  waktuId: number;
  jenis: string;
  tanggalLama: string;
  tanggalBaru: string;
  alasan: string;
};

type Props = {
  notif: Notif[];
  requestWaktu: RequestWaktu[];
  menjawab: number | null;
  onJawab: (waktuId: number, jawaban: 'acc' | 'tidak') => void;
  onRead: () => void;
};

function formatWaktu(value: string) {
  return new Date(value).toLocaleString('id-ID', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  });
}

export default function NotifBell({ notif, requestWaktu, menjawab, onJawab, onRead }: Props) {
  const [open, setOpen] = useState(false);
  const [arsip, setArsip] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const belumDibaca = notif.filter((n) => !n.dibaca).length;
  // Request waktu yang belum dijawab tetap dihitung walaupun sudah dibaca
  const angka = Math.max(belumDibaca, requestWaktu.length);
  // Yang sudah dibaca otomatis masuk arsip
  const daftar = notif.filter((n) => (arsip ? n.dibaca : !n.dibaca));
  const waktu = arsip ? [] : requestWaktu;

  // Tutup kalau klik di luar atau tekan Esc
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="nb" ref={ref}>
      <button type="button" className={`nb-trigger ${open ? 'open' : ''}`} onClick={() => { setOpen((o) => !o); setArsip(false); }}
        aria-label={`Notifikasi (${angka} baru)`} aria-expanded={open}>
        <Bell size={19} />
        {angka > 0 && <span className="nb-count">{angka > 9 ? '9+' : angka}</span>}
      </button>

      {open && (
        <div className="nb-panel">
          <div className="nb-head">
            <div className="nb-head-teks">
              <div className="nb-title">
                <h3>{arsip ? 'Arsip' : 'Notifikasi'}</h3>
                <button type="button" className="nb-arsip" onClick={() => setArsip((a) => !a)}>
                  {arsip ? <><ArrowLeft size={13} /> Kembali</> : <><Archive size={13} /> Arsip</>}
                </button>
              </div>
              <p>
                {!arsip && belumDibaca > 0 && <i />}
                {arsip
                  ? `${daftar.length} notifikasi sudah dibaca`
                  : belumDibaca > 0 ? `${belumDibaca} belum dibaca` : 'Semua sudah dibaca'}
              </p>
            </div>
            {!arsip && belumDibaca > 0 && (
              <button type="button" className="nb-read" onClick={onRead}>
                <CheckCheck size={14} /> Tandai dibaca
              </button>
            )}
          </div>

          {/* key membuat animasi diputar lagi saat pindah ke arsip */}
          <div className="nb-body" key={arsip ? 'arsip' : 'baru'}>
            {waktu.map((r) => (
              <div className="nb-request" key={r.waktuId}>
                <div className="nb-request-title">
                  <span className="nb-icon amber"><Clock3 size={17} /></span>
                  <div>
                    <strong>Request tambahan waktu</strong>
                    <small>Project {r.jenis}</small>
                  </div>
                </div>
                <div className="nb-dates">
                  <span>{r.tanggalLama}</span>
                  <ArrowRight size={14} />
                  <b>{r.tanggalBaru}</b>
                </div>
                <p className="nb-alasan">{r.alasan}</p>
                <div className="nb-actions">
                  <button type="button" className="nb-tolak" disabled={menjawab === r.waktuId}
                    onClick={() => onJawab(r.waktuId, 'tidak')}><X size={15} /> Tidak</button>
                  <button type="button" className="nb-acc" disabled={menjawab === r.waktuId}
                    onClick={() => onJawab(r.waktuId, 'acc')}><Check size={15} /> ACC</button>
                </div>
              </div>
            ))}

            {daftar.map((n, i) => (
              <div className={`nb-item ${n.dibaca ? '' : 'baru'}`} key={n.id}
                style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}>
                <span className="nb-icon">{n.dibaca ? <CheckCheck size={16} /> : <Bell size={16} />}</span>
                <div>
                  <p>{n.pesan}</p>
                  <small><Clock3 size={11} /> {formatWaktu(n.created_at)}</small>
                </div>
              </div>
            ))}

            {daftar.length === 0 && waktu.length === 0 && (
              <div className="nb-empty">
                <span>{arsip ? <Archive size={24} /> : <BellRing size={24} />}</span>
                <strong>{arsip ? 'Arsip masih kosong' : 'Tidak ada notifikasi baru'}</strong>
                <p>{arsip ? 'Notifikasi yang sudah dibaca akan tersimpan di sini.' : 'Kabar terbaru akan muncul di sini.'}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}