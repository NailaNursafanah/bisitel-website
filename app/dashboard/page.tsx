'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FileText, Clock, CalendarCheck, CheckCircle2, LogOut, Home } from 'lucide-react';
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

export default function DashboardUser() {
  const router = useRouter();
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  const handleLogout = async () => {
    await fetch('/api/auth/user-logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  return (
    <div className="user-dashboard">
      <main className="udb-content">
        <div className="udb-header">
          <div>
            <h1>Dashboard Saya</h1>
            <p>Daftar project request yang pernah kamu ajukan ke PT. Biruni Kreasi Teknologi.</p>
          </div>
          <div className="udb-actions">
            <button onClick={() => router.push('/')} className="udb-btn-outline">
              <Home size={16} /> Beranda
            </button>
            <button onClick={handleLogout} className="udb-btn-outline udb-btn-danger">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        <div className="udb-cards">
          <div className="udb-card udb-card-navy">
            <FileText className="udb-card-icon" />
            <h3>Total Request</h3>
            <h2>{loading ? '-' : stats.total}</h2>
          </div>
          <div className="udb-card udb-card-orange">
            <Clock className="udb-card-icon" />
            <h3>Pending</h3>
            <h2>{loading ? '-' : stats.pending}</h2>
          </div>
          <div className="udb-card udb-card-blue">
            <CalendarCheck className="udb-card-icon" />
            <h3>Scheduled</h3>
            <h2>{loading ? '-' : stats.scheduled}</h2>
          </div>
          <div className="udb-card udb-card-green">
            <CheckCircle2 className="udb-card-icon" />
            <h3>Completed</h3>
            <h2>{loading ? '-' : stats.completed}</h2>
          </div>
        </div>

        <div className="udb-panel">
          <div className="udb-panel-header">
            <h3>Riwayat Project Request</h3>
            <Link href="/project-request" className="udb-link">Ajukan Baru →</Link>
          </div>

          {error && <p className="udb-error">{error}</p>}

          {!loading && !error && data.length === 0 && (
            <p className="udb-empty">
              Belum ada project request. <Link href="/project-request">Ajukan sekarang</Link>
            </p>
          )}

          {(loading || data.length > 0) && (
            <div className="udb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Jenis Project</th>
                    <th>Status</th>
                    <th>Jadwal Meeting</th>
                    <th>Catatan Admin</th>
                    <th>Diajukan</th>
                  </tr>
                </thead>
                <tbody>
                  {loading && <tr><td colSpan={5}>Memuat data...</td></tr>}
                  {!loading && data.map((r) => (
                    <tr key={r.id}>
                      <td>{r.jenis_project}</td>
                      <td><span className={`udb-badge udb-badge-${r.status.toLowerCase()}`}>{r.status}</span></td>
                      <td>
                        {r.tanggal ? `${formatDate(r.tanggal)}${r.jam ? `, ${formatJam(r.jam)} WIB` : ''}` : 'Belum dijadwalkan'}
                        <br />
                        <span className="udb-meeting-type">
                          {r.meeting === 'Online'
                            ? (r.meeting_link ? <a href={r.meeting_link} target="_blank" rel="noopener noreferrer">Link Meeting</a> : 'Online Meeting')
                            : (r.lokasi || 'Offline Meeting')}
                        </span>
                      </td>
                      <td>{r.catatan_admin || '-'}</td>
                      <td>{formatDate(r.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}