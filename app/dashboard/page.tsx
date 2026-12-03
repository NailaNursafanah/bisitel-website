'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FileText, Clock, CalendarCheck, CheckCircle2, CalendarDays, MessageSquareText, XCircle, Hourglass, LayoutGrid, ClipboardList, PlusCircle, LogOut, Home, Star,
} from 'lucide-react';
import './dashboard.css';
import './revisi-user.css';
import NotifBell, { type Notif } from './NotifBell';

type RequestItem = {
  id: number;
  jenis_project: string;
  deskripsi: string;
  status: 'Pending' | 'Scheduled' | 'Completed' | 'Tidak Finish';
  tanggal_mulai: string | null;
  tanggal_selesai: string | null;
  hasil_project: string | null;
  waktu_id: number | null;
  waktu_tanggal_baru: string | null;
  waktu_alasan: string | null;
  created_at: string;
};

function formatDate(value: string | null) {
  if (!value) return '-';
  return new Date(value).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

const badgeClass = (status: string) => `udb-badge udb-badge-${status.toLowerCase().replace(' ', '-')}`;
const catatanProject = (r: RequestItem) => (r.status === 'Tidak Finish' ? '-' : r.hasil_project || '-');

const todayLabel = new Date().toLocaleDateString('id-ID', {
  weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
});

// Sebuah request dianggap "sudah ada feedback" kalau statusnya
// sudah bergerak dari Pending.
function hasFeedback(item: RequestItem) {
  return item.status !== 'Pending';
}

export default function DashboardOverview() {
  const router = useRouter();
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    await fetch('/api/auth/user-logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  const [notif, setNotif] = useState<Notif[]>([]);
  const [menjawab, setMenjawab] = useState<number | null>(null);

  const loadData = useCallback(async () => {
    try {
      const res = await fetch('/api/requests/me');
      if (!res.ok) throw new Error();
      const json = await res.json();
      setData(json.data || []);

      const resNotif = await fetch('/api/notifikasi');
      if (resNotif.ok) setNotif((await resNotif.json()).data || []);
      setError('');
    } catch {
      setError('Gagal memuat data project kamu');
    } finally {
      setLoading(false);
    }
  }, []);

  // Muat saat halaman dibuka, lalu cek ulang tiap 15 detik
  useEffect(() => {
    loadData();
    const timer = setInterval(loadData, 15000);
    return () => clearInterval(timer);
  }, [loadData]);

  const jawab = async (waktuId: number, jawaban: 'acc' | 'tidak') => {
    if (jawaban === 'tidak'
      && !window.confirm('Yakin menolak? Status project akan jadi Tidak Finish.')) return;

    setMenjawab(waktuId);
    try {
      const res = await fetch(`/api/request-waktu/${waktuId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jawaban }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        alert(json?.message || 'Gagal mengirim jawaban');
      }
      await loadData();
    } catch {
      alert('Gagal terhubung ke server');
    } finally {
      setMenjawab(null);
    }
  };

  const tandaiDibaca = async () => {
    await fetch('/api/notifikasi', { method: 'PATCH' });
    await loadData();
  };

  const requestWaktu = data.filter((d) => d.waktu_id).map((d) => ({
    waktuId: d.waktu_id!,
    jenis: d.jenis_project,
    tanggalLama: formatDate(d.tanggal_selesai),
    tanggalBaru: formatDate(d.waktu_tanggal_baru),
    alasan: d.waktu_alasan || '-',
  }));

  const stats = useMemo(() => ({
    total: data.length,
    pending: data.filter((d) => d.status === 'Pending').length,
    scheduled: data.filter((d) => d.status === 'Scheduled').length,
    completed: data.filter((d) => d.status === 'Completed').length,
    tidakFinish: data.filter((d) => d.status === 'Tidak Finish').length,
  }), [data]);

  const waitingFeedback = useMemo(() => data.filter((d) => !hasFeedback(d)), [data]);
  const withFeedback = useMemo(() => data.filter((d) => hasFeedback(d)), [data]);

  return (
    <div className="udb-shell">
      <aside className="udb-sidebar">
        <div className="udb-sidebar-waves" aria-hidden="true">
          <svg viewBox="0 0 400 900" preserveAspectRatio="xMidYMid slice">
            <path d="M-20,120 C60,60 140,160 220,110 C300,60 360,140 420,90" stroke="#60a5fa" strokeWidth="1.4" fill="none" opacity="0.3" />
            <path d="M-20,260 C70,340 150,200 230,280 C310,350 370,240 420,300" stroke="#3b82f6" strokeWidth="1.1" fill="none" opacity="0.24" />
            <path d="M-20,480 C60,420 150,540 230,470 C310,410 370,500 420,450" stroke="#93c5fd" strokeWidth="0.9" fill="none" opacity="0.2" />
            <path d="M-20,650 C70,600 140,700 220,640 C300,580 370,660 420,620" stroke="#60a5fa" strokeWidth="1.2" fill="none" opacity="0.16" />

            <circle cx="70" cy="140" r="2" fill="#facc15" opacity="0.6" />
            <circle cx="180" cy="95" r="1.4" fill="#93c5fd" opacity="0.5" />
            <circle cx="260" cy="290" r="1.8" fill="#60a5fa" opacity="0.55" />
            <circle cx="110" cy="310" r="1.3" fill="#facc15" opacity="0.4" />
            <circle cx="320" cy="470" r="2" fill="#93c5fd" opacity="0.45" />
            <circle cx="150" cy="500" r="1.4" fill="#3b82f6" opacity="0.5" />
            <circle cx="240" cy="640" r="1.6" fill="#facc15" opacity="0.4" />
            <circle cx="60" cy="670" r="1.3" fill="#93c5fd" opacity="0.5" />
          </svg>
        </div>

        <div className="udb-logo">
          <img src="/images/image2.png" alt="BISITEL" className="udb-logo-img" />
        </div>

        <nav className="udb-nav">
          <Link href="/dashboard" className="udb-nav-item udb-nav-active">
            <LayoutGrid size={18} /> Dashboard
          </Link>
          <Link href="/dashboard/kelola-pengajuan" className="udb-nav-item">
            <ClipboardList size={18} /> Kelola Pengajuan
          </Link>
          <Link href="/project-request" className="udb-nav-item">
            <PlusCircle size={18} /> Project Request
          </Link>
          <Link href="/dashboard/penilaian" className="udb-nav-item">
            <Star size={18} /> Penilaian
          </Link>
          <button onClick={handleLogout} className="udb-nav-item udb-nav-logout">
            <LogOut size={18} /> Logout
          </button>
          <Link href="/" className="udb-nav-item udb-nav-home">
            <Home size={18} />
            <span>Home</span>
          </Link>
        </nav>
      </aside>

      <main className="udb-content">
        <div className="udb-header">
          <div>
            <h1>Dashboard</h1>
            <p>Ringkasan status project request yang pernah kamu ajukan ke PT. Biruni Kreasi Teknologi.</p>
          </div>
          <div className="udb-header-right">
            <div className="udb-date-badge">
              <CalendarDays size={16} />
              {todayLabel}
            </div>
            <NotifBell notif={notif} requestWaktu={requestWaktu} menjawab={menjawab}
              onJawab={jawab} onRead={tandaiDibaca} />
          </div>
        </div>

        <div className="udb-cards udb-cards-5">
          <div className="udb-card udb-card-navy">
            <FileText className="udb-card-icon" />
            <h3>Total Request</h3>
            <h2>{loading ? '-' : stats.total}</h2>
            <span className="udb-card-caption">Semua request</span>
          </div>
          <div className="udb-card udb-card-orange">
            <Clock className="udb-card-icon" />
            <h3>Pending</h3>
            <h2>{loading ? '-' : stats.pending}</h2>
            <span className="udb-card-caption">Menunggu respon</span>
          </div>
          <div className="udb-card udb-card-blue">
            <CalendarCheck className="udb-card-icon" />
            <h3>Scheduled</h3>
            <h2>{loading ? '-' : stats.scheduled}</h2>
            <span className="udb-card-caption">Sudah dijadwalkan</span>
          </div>
          <div className="udb-card udb-card-green">
            <CheckCircle2 className="udb-card-icon" />
            <h3>Completed</h3>
            <h2>{loading ? '-' : stats.completed}</h2>
            <span className="udb-card-caption">Project selesai</span>
          </div>
          <div className="udb-card udb-card-red">
            <XCircle className="udb-card-icon" />
            <h3>Tidak Finish</h3>
            <h2>{loading ? '-' : stats.tidakFinish}</h2>
            <span className="udb-card-caption">Waktu tidak cukup</span>
          </div>
        </div>

        {error && <p className="udb-error">{error}</p>}

        {!loading && !error && data.length === 0 && (
          <div className="udb-panel">
            <p className="udb-empty">
              Belum ada project request. <Link href="/project-request">Ajukan sekarang</Link>
            </p>
          </div>
        )}

        {(loading || data.length > 0) && (
          <div className="udb-split-grid">
            <section className="udb-feedback-panel">
              <div className="udb-feedback-panel-head">
                <div className="udb-feedback-panel-title">
                  <Hourglass size={17} />
                  <h3>Menunggu Feedback</h3>
                </div>
                <span className="udb-feedback-count udb-feedback-count-amber">
                  {loading ? '-' : waitingFeedback.length}
                </span>
              </div>

              {loading && <p className="udb-feedback-empty-small">Memuat data...</p>}

              {!loading && waitingFeedback.length === 0 && (
                <p className="udb-feedback-empty-small">Semua request kamu sudah direspon admin.</p>
              )}

              <div className="udb-feedback-list">
                {waitingFeedback.map((r) => (
                  <div className="udb-feedback-item" key={r.id}>
                    <div className="udb-feedback-item-head">
                      <span className="udb-feedback-item-title">{r.jenis_project}</span>
                      <span className={badgeClass(r.status)}>{r.status}</span>
                    </div>
                    <p className="udb-feedback-item-desc">{r.deskripsi}</p>
                    <div className="udb-feedback-item-meta">
                      <span>Diajukan {formatDate(r.created_at)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="udb-feedback-panel">
              <div className="udb-feedback-panel-head">
                <div className="udb-feedback-panel-title">
                  <MessageSquareText size={17} />
                  <h3>Sudah Ada Feedback</h3>
                </div>
                <span className="udb-feedback-count udb-feedback-count-blue">
                  {loading ? '-' : withFeedback.length}
                </span>
              </div>

              {loading && <p className="udb-feedback-empty-small">Memuat data...</p>}

              {!loading && withFeedback.length === 0 && (
                <p className="udb-feedback-empty-small">Belum ada request yang direspon admin.</p>
              )}

              <div className="udb-feedback-list">
                {withFeedback.map((r) => (
                  <div className="udb-feedback-item" key={r.id}>
                    <div className="udb-feedback-item-head">
                      <span className="udb-feedback-item-title">{r.jenis_project}</span>
                      <span className={badgeClass(r.status)}>{r.status}</span>
                    </div>

                    <div className="udb-feedback-item-meta">
                      <span>{formatDate(r.tanggal_mulai)} s/d {formatDate(r.tanggal_selesai)}</span>
                    </div>
                    <p className="udb-feedback-note">Catatan: {catatanProject(r)}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {!loading && data.length > 0 && (
          <div className="udb-manage-cta">
            <span>Kelola Pengajuan Project dengan mudah. </span>
            <Link href="/dashboard/kelola-pengajuan" className="udb-link">Kelola Pengajuan →</Link>
          </div>
        )}
      </main>
    </div>
  );
}