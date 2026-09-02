'use client';

import { useEffect, useMemo, useState } from 'react';
import { CalendarCheck, Clock3, MapPin, Video, Wifi } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import '../dashboard/dashboard.css';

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
  meeting_link?: string | null;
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

export default function DetailMeeting() {
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/requests')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat data');
        return res.json();
      })
      .then((json) => setData(json.data || []))
      .catch(() => setError('Gagal memuat data meeting'))
      .finally(() => setLoading(false));
  }, []);

  const allMeetings = useMemo(
    () => data.filter((d) => d.status === 'Scheduled'),
    [data]
  );

  return (
    <div className="dashboard">
      <Sidebar />
      <main className="content">
        <div className="content-header">
          <div>
            <h1><CalendarCheck size={24} style={{ verticalAlign: 'middle', marginRight: 8 }} /> Detail Meeting</h1>
            <p>Semua meeting yang sudah dijadwalkan.</p>
          </div>
        </div>

        {error && <p className="empty-note">{error}</p>}
        {loading && <p className="empty-note">Memuat data...</p>}

        {!loading && !error && allMeetings.length === 0 && (
          <div className="panel">
            <p className="empty-note">Belum ada meeting terjadwal.</p>
          </div>
        )}

        {!loading && allMeetings.length > 0 && (
          <div className="meeting-grid">
            {allMeetings.map((m) => {
              const isOnline = m.meeting === 'Online';
              return (
                <div key={m.id} className={`meeting-card ${!isOnline ? 'meeting-card-offline' : ''}`}>
                  <div className="meeting-card-head">
                    <span className="meeting-card-date">
                      <Clock3 size={13} />
                      {formatDate(m.tanggal)}{m.jam ? `, ${formatJam(m.jam)} WIB` : ''}
                    </span>
                    <span className={`meeting-type-badge ${isOnline ? 'meeting-type-badge-online' : 'meeting-type-badge-offline'}`}>
                      {isOnline ? <Wifi size={12} /> : <MapPin size={12} />}
                      {isOnline ? 'Online' : 'Offline'}
                    </span>
                  </div>

                  <h3 className="meeting-card-title">{m.nama} — {m.jenis_project}</h3>

                  <div className="meeting-card-detail">
                    {isOnline ? (
                      m.meeting_link ? (
                        <>
                          <Video size={14} />
                          <a href={m.meeting_link} target="_blank" rel="noopener noreferrer">Buka Link Meeting</a>
                        </>
                      ) : (
                        <>
                          <Video size={14} />
                          <span>Online Meeting</span>
                        </>
                      )
                    ) : (
                      <>
                        <MapPin size={14} />
                        <span>{m.lokasi || 'Lokasi belum ditentukan'}</span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}