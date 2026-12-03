'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FileText, Clock, CalendarCheck, CheckCircle2, Calendar, XCircle,
  ArrowRight, Globe, Smartphone, Monitor, Layers, Inbox,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './dashboard.css';
import '../../dashboard/revisi-user.css';
import NotifBell, { type Notif } from '../../dashboard/NotifBell';

type RequestItem = {
  id: number;
  nama: string;
  email: string;
  jenis_project: string;
  status: 'Pending' | 'Scheduled' | 'Completed' | 'Tidak Finish';
  created_at: string;
};

// Lebar kolom tabel Request Terbaru: Nama | Tanggal | Jenis Project | Status
const RT_COLS = ['32%', '22%', '23%', '23%'];

function formatDate(value: string | null) {
  if (!value) return '-';
  return new Date(value).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatTime(value: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.');
}

function jenisIcon(jenis: string) {
  switch (jenis) {
    case 'Website': return <Globe size={13} />;
    case 'Mobile App': return <Smartphone size={13} />;
    case 'Desktop App': return <Monitor size={13} />;
    default: return <Layers size={13} />;
  }
}

function rowStyle(i: number) {
  return { '--n': i } as React.CSSProperties;
}

export default function DashboardAdmin() {
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [notif, setNotif] = useState<Notif[]>([]);

  const loadData = useCallback(async () => {
    try {
      const res = await fetch('/api/requests');
      if (res.ok) setData((await res.json()).data || []);

      const resNotif = await fetch('/api/admin/notifikasi');
      if (resNotif.ok) setNotif((await resNotif.json()).data || []);
    } catch (err) {
      console.error(err);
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

  const tandaiDibaca = async () => {
    await fetch('/api/admin/notifikasi', { method: 'PATCH' });
    await loadData();
  };

  const stats = useMemo(() => ({
    total: data.length,
    pending: data.filter((d) => d.status === 'Pending').length,
    scheduled: data.filter((d) => d.status === 'Scheduled').length,
    completed: data.filter((d) => d.status === 'Completed').length,
    tidakFinish: data.filter((d) => d.status === 'Tidak Finish').length,
  }), [data]);

  const latest = data.slice(0, 5);

  const todayLabel = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
  });

  return (
    <div className="dashboard">
      <Sidebar />
      <main className="content">
        <div className="content-header">
          <div>
            <h1>Dashboard Admin</h1>
            <p>Selamat datang di Dashboard Admin PT. Biruni Kreasi Teknologi.</p>
          </div>
          <div className="header-right">
            <div className="today-badge">
              <Calendar size={18} />
              <span>{todayLabel}</span>
            </div>
            <NotifBell notif={notif} requestWaktu={[]} menjawab={null}
              onJawab={() => {}} onRead={tandaiDibaca} />
          </div>
        </div>

        <div className="cards">
          <div className="card card-navy">
            <FileText className="card-icon" />
            <h3>Total Request</h3>
            <h2>{loading ? '-' : stats.total}</h2>
            <p>Semua request</p>
          </div>
          <div className="card card-orange">
            <Clock className="card-icon" />
            <h3>Pending</h3>
            <h2>{loading ? '-' : stats.pending}</h2>
            <p>Menunggu respon</p>
          </div>
          <div className="card card-blue">
            <CalendarCheck className="card-icon" />
            <h3>Scheduled</h3>
            <h2>{loading ? '-' : stats.scheduled}</h2>
            <p>Sudah dijadwalkan</p>
          </div>
          <div className="card card-green">
            <CheckCircle2 className="card-icon" />
            <h3>Completed</h3>
            <h2>{loading ? '-' : stats.completed}</h2>
            <p>Project selesai</p>
          </div>
          <div className="card card-red">
            <XCircle className="card-icon" />
            <h3>Tidak Finish</h3>
            <h2>{loading ? '-' : stats.tidakFinish}</h2>
            <p>Waktu tidak cukup</p>
          </div>
        </div>

        {/* ===== Request Terbaru ===== */}
        <div className="panel rt-panel">
          <div className="rt-head">
            <div>
              <h3>Request Terbaru</h3>
              <p className="rt-sub">5 pengajuan terakhir yang masuk dari client.</p>
            </div>
            <Link href="/admin/project-request" className="rt-link">
              Lihat Semua <ArrowRight size={15} />
            </Link>
          </div>

          <div className="rt-table-wrap">
            <table className="rt-table">
              <colgroup>
                {RT_COLS.map((w, i) => <col key={i} style={{ width: w }} />)}
              </colgroup>
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Tanggal</th>
                  <th>Jenis Project</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {loading && Array.from({ length: 5 }).map((_, i) => (
                  <tr key={`sk-${i}`} className="rt-skeleton">
                    <td>
                      <div className="rt-user">
                        <div className="rt-user-text">
                          <span className="rt-sk rt-sk-md" />
                          <span className="rt-sk rt-sk-sm" />
                        </div>
                      </div>
                    </td>
                    <td><span className="rt-sk rt-sk-md" /><span className="rt-sk rt-sk-sm" /></td>
                    <td><span className="rt-sk rt-sk-md" /></td>
                    <td><span className="rt-sk rt-sk-md" /></td>
                  </tr>
                ))}

                {!loading && latest.length === 0 && (
                  <tr className="rt-empty-row">
                    <td colSpan={4}>
                      <div className="rt-empty">
                        <span className="rt-empty-icon"><Inbox size={24} /></span>
                        <strong>Belum ada request masuk</strong>
                        <p>Pengajuan dari client akan muncul di sini.</p>
                      </div>
                    </td>
                  </tr>
                )}

                {!loading && latest.map((r, i) => (
                  <tr key={r.id} className="rt-row" style={rowStyle(i)}>
                    {/* Nama */}
                    <td>
                      <div className="rt-user">
                        <div className="rt-user-text">
                          <span className="rt-name">{r.nama}</span>
                          <span className="rt-email" title={r.email}>{r.email}</span>
                        </div>
                      </div>
                    </td>

                    {/* Tanggal */}
                    <td>
                      <div className="rt-date">
                        <span>{formatDate(r.created_at)}</span>
                        <small>{formatTime(r.created_at)} WIB</small>
                      </div>
                    </td>

                    {/* Jenis Project */}
                    <td>
                      <span className="rt-chip">{jenisIcon(r.jenis_project)} {r.jenis_project}</span>
                    </td>

                    {/* Status */}
                    <td>
                      <span className={`rt-badge rt-badge-${r.status.toLowerCase().replace(' ', '-')}`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}