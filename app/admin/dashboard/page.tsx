'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { FileText, Clock, CalendarCheck, CheckCircle2, Calendar } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './dashboard.css';

type RequestItem = {
  id: number;
  nama: string;
  email: string;
  perusahaan: string | null;
  jenis_project: string;
  meeting: 'Online' | 'Offline';
  status: 'Pending' | 'Scheduled' | 'Completed';
  tanggal: string | null;
  jam: string | null;
  lokasi: string | null;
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

export default function DashboardAdmin() {
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/requests')
      .then((res) => res.json())
      .then((json) => setData(json.data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => ({
    total: data.length,
    pending: data.filter((d) => d.status === 'Pending').length,
    scheduled: data.filter((d) => d.status === 'Scheduled').length,
    completed: data.filter((d) => d.status === 'Completed').length,
  }), [data]);

  const latest = data.slice(0, 5);

  const todayStr = new Date().toISOString().slice(0, 10);
  const meetingsToday = data.filter(
    (d) => d.status === 'Scheduled' && d.tanggal && d.tanggal.slice(0, 10) === todayStr
  );

  const todayLabel = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
  });

  return (
    <div className="dashboard">
      <Sidebar />
      <main className="content">
        <div className="content-header">
          <div>
            <h1>Welcome Admin</h1>
            <p>Selamat datang di Dashboard Admin PT. Biruni Kreasi Teknologi.</p>
          </div>
          <div className="today-badge">
            <Calendar size={18} />
            <span>{todayLabel}</span>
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
        </div>

        <div className="main-grid">
          <div className="panel">
            <div className="panel-header">
              <h3>Request Terbaru</h3>
              <Link href="/admin/project-request" className="btn-link">Lihat Semua →</Link>
            </div>
            <table>
              <thead>
                <tr><th>Nama</th><th>Jenis Project</th><th>Status</th><th>Tanggal</th></tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan={4}>Memuat data...</td></tr>}
                {!loading && latest.length === 0 && <tr><td colSpan={4}>Belum ada request masuk.</td></tr>}
                {latest.map((r) => (
                <tr key={r.id}>
                <td>{r.nama}</td>
                    <td>{r.jenis_project}</td>
                    <td><span className={`badge badge-${r.status.toLowerCase()}`}>{r.status}</span></td>
                    <td>{formatDate(r.created_at)}</td>
                  </tr>))}
              </tbody>
            </table>
          </div>

          <div className="side-panel">
            <div className="panel">
              <h3>Meeting Hari Ini</h3>
              {meetingsToday.length === 0 && <p className="empty-note">Tidak ada meeting hari ini.</p>}
              {meetingsToday.map((m) => (
                <div key={m.id} className="meeting-item">
                  <span className="meeting-time">{formatJam(m.jam)} WIB</span>
                  <strong>Meeting dengan {m.perusahaan || m.nama}</strong>
                  <p>{m.meeting === 'Online' ? 'Online Meeting' : `Offline Meeting${m.lokasi ? ` (${m.lokasi})` : ''}`}</p>
                </div>
              ))}
              <Link href="/admin/project-request" className="btn-outline">Lihat Semua Meeting</Link>
            </div>

            <div className="panel">
              <h3>Quick Action</h3>
              <Link href="/admin/project-request" className="btn-primary">
                <FileText size={16} /> Kelola Project Request
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}