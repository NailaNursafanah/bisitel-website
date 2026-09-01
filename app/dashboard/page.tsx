'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Clock,
  CalendarCheck,
  CheckCircle2,
  CalendarDays,
  MessageSquareText,
  Hourglass,
  LayoutGrid,
  ClipboardList,
  PlusCircle,
  LogOut,
  Home,
} from 'lucide-react';
import './dashboard.css';

type RequestItem = {
  id: number;
  jenis_project: string;
  deskripsi: string;
  meeting: 'Online' | 'Offline';
  status: 'Pending' | 'Scheduled' | 'Completed';
  tanggal: string | null;
  jam: string | null;
  lokasi: string | null;
  meeting_link: string | null;
  alamat?: string | null;
  catatan_admin: string | null;
  created_at: string;
};

function formatDate(value: string | null) {
  if (!value) return '-';
  return new Date(value).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatJam(value: string | null) {
  if (!value) return '';
  return value.slice(0, 5).replace(':', '.');
}

const todayLabel = new Date().toLocaleDateString('id-ID', {
  weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
});

// Sebuah request dianggap "sudah ada feedback" kalau admin sudah
// nulis catatan, atau statusnya udah bergerak dari Pending
// (misal langsung di-schedule tanpa catatan tambahan).
function hasFeedback(item: RequestItem) {
  return Boolean(item.catatan_admin && item.catatan_admin.trim().length > 0) || item.status !== 'Pending';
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

  useEffect(() => {
    fetch('/api/requests/me')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat data');
        return res.json();
      })
      .then((json) => setData(json.data || []))
      .catch(() => setError('Gagal memuat data project kamu'))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => ({
    total: data.length,
    pending: data.filter((d) => d.status === 'Pending').length,
    scheduled: data.filter((d) => d.status === 'Scheduled').length,
    completed: data.filter((d) => d.status === 'Completed').length,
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
            <h1>Dashboard Saya</h1>
            <p>Ringkasan status project request yang pernah kamu ajukan ke PT. Biruni Kreasi Teknologi.</p>
          </div>
          <div className="udb-date-badge">
            <CalendarDays size={16} />
            {todayLabel}
          </div>
        </div>

        <div className="udb-cards">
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
                      <span className={`udb-badge udb-badge-${r.status.toLowerCase()}`}>{r.status}</span>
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
                      <span className={`udb-badge udb-badge-${r.status.toLowerCase()}`}>{r.status}</span>
                    </div>

                                        <div className="udb-feedback-item-meta">
                      <span>
                        {r.tanggal
                          ? `${formatDate(r.tanggal)}${r.jam ? `, ${formatJam(r.jam)} WIB` : ''}`
                          : 'Belum dijadwalkan'}
                      </span>
                      <br />
                      <span className="udb-meeting-type">
                        {r.meeting === 'Online'
                          ? (r.meeting_link ? <a href={r.meeting_link} target="_blank" rel="noopener noreferrer">Link Meeting</a> : 'Online Meeting')
                          : (r.lokasi || 'Offline Meeting')}
                      </span>
                    </div>

                    {r.catatan_admin && (
                      <p className="udb-feedback-note">"{r.catatan_admin}"</p>
                    )}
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