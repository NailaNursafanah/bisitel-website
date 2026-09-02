'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Filter,
  X,
  Eye,
  Mail,
  Phone,
  Building2,
  Layers,
  FileText,
  Video,
  MapPin,
  CalendarClock,
  Clock,
  StickyNote,
  CheckCircle2,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import '../dashboard/dashboard.css';
import './project-request.css';

type RequestItem = {
  id: number;
  nama: string;
  email: string;
  no_telp: string;
  perusahaan: string | null;
  jenis_project: string;
  deskripsi: string;
  meeting: 'Online' | 'Offline';
  alamat: string | null;
  status: 'Pending' | 'Scheduled' | 'Completed';
  tanggal: string | null;
  jam: string | null;
  lokasi: string | null;
  meeting_link: string | null;
  catatan_admin: string | null;
  created_at: string;
};

const PAGE_SIZE = 5;

export default function ProjectRequestAdmin() {
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [jenisFilter, setJenisFilter] = useState('Semua');
  const [dateFilter, setDateFilter] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<RequestItem | null>(null);

  const loadData = () => {
    setLoading(true);
    fetch('/api/requests')
      .then((res) => res.json())
      .then((json) => setData(json.data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadData(); }, []);

  const jenisOptions = useMemo(() => Array.from(new Set(data.map((d) => d.jenis_project))), [data]);

  const filtered = useMemo(() => data.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch = !q || r.nama.toLowerCase().includes(q) || r.email.toLowerCase().includes(q) || r.jenis_project.toLowerCase().includes(q);
    const matchStatus = statusFilter === 'Semua' || r.status === statusFilter;
    const matchJenis = jenisFilter === 'Semua' || r.jenis_project === jenisFilter;
    const matchDate = !dateFilter || r.created_at.slice(0, 10) === dateFilter;
    return matchSearch && matchStatus && matchJenis && matchDate;
  }), [data, search, statusFilter, jenisFilter, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const formatDate = (value: string | null) => value ? new Date(value).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-';

  return (
    <div className="dashboard">
      <Sidebar />
      <main className="content">
        <div className="content-header">
          <div>
            <h1>Project Request</h1>
            <p>Kelola semua project request yang masuk dari client.</p>
          </div>
        </div>

        <div className="filter-bar">
          <div className="search-box">
            <Search size={16} />
            <input placeholder="Cari nama, email, atau jenis project..." value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
            <option value="Semua">Semua Status</option>
            <option value="Pending">Pending</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
          </select>
          <select value={jenisFilter} onChange={(e) => { setJenisFilter(e.target.value); setPage(1); }}>
            <option value="Semua">Semua Jenis</option>
            {jenisOptions.map((j) => <option key={j} value={j}>{j}</option>)}
          </select>
          <input type="date" value={dateFilter} onChange={(e) => { setDateFilter(e.target.value); setPage(1); }} />
          <button className="btn-filter" onClick={() => { setSearch(''); setStatusFilter('Semua'); setJenisFilter('Semua'); setDateFilter(''); setPage(1); }}>
            <Filter size={16} /> Reset
          </button>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h3>Semua Project Request</h3>
            <span className="panel-count">{filtered.length} data</span>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama</th>
                  <th>Email</th>
                  <th>Jenis Project</th>
                  <th>Meeting</th>
                  <th>Status</th>
                  <th>Tanggal Request</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan={8}>Memuat data...</td></tr>
                )}
                {!loading && paged.length === 0 && (
                  <tr><td colSpan={8}>Tidak ada data.</td></tr>
                )}
                {paged.map((r, i) => (
                  <tr key={r.id}>
                    <td>{(page - 1) * PAGE_SIZE + i + 1}</td>
                    <td className="cell-strong">{r.nama}</td>
                    <td>{r.email}</td>
                    <td>{r.jenis_project}</td>
                    <td>{r.meeting}</td>
                    <td><span className={`badge badge-${r.status.toLowerCase()}`}>{r.status}</span></td>
                    <td>{formatDate(r.created_at)}</td>
                    <td>
                      <button className="btn-detail" onClick={() => setSelected(r)}>
                        <Eye size={14} /> Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            <span>Menampilkan {paged.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-{(page - 1) * PAGE_SIZE + paged.length} dari {filtered.length} data</span>
            <div className="pagination">
              <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>‹</button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} className={page === i + 1 ? 'active' : ''} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}
              <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>›</button>
            </div>
          </div>
        </div>
      </main>

      {selected && (
        <DetailModal item={selected} onClose={() => setSelected(null)} onSaved={() => { setSelected(null); loadData(); }} />
      )}
    </div>
  );
}

function DetailModal({ item, onClose, onSaved }: { item: RequestItem; onClose: () => void; onSaved: () => void }) {
  const [status, setStatus] = useState(item.status);
  const [tanggal, setTanggal] = useState(item.tanggal ? item.tanggal.slice(0, 10) : '');
  const [jam, setJam] = useState(item.jam ? item.jam.slice(0, 5) : '');
  const [lokasi, setLokasi] = useState(item.lokasi || '');
  const [meetingLink, setMeetingLink] = useState(item.meeting_link || '');
  const [catatan, setCatatan] = useState(item.catatan_admin || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const tempatTerisi = item.meeting === 'Online' ? meetingLink : lokasi;
    if (status === 'Pending' && tanggal && jam && tempatTerisi) {
      setStatus('Scheduled');
    }
  }, [tanggal, jam, lokasi, meetingLink]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch(`/api/requests/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, tanggal: tanggal || null, jam: jam || null, lokasi: lokasi || null, meeting_link: meetingLink || null, catatan_admin: catatan || null }),
      });
      onSaved();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p className="modal-eyebrow">Kelola Project</p>
            <h3>Detail Request</h3>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <p className="modal-section-label">Informasi Client</p>

            <dl className="modal-info-list">
              <div className="modal-info-row">
                <dt><Mail size={14} /> Email</dt>
                <dd>{item.email}</dd>
              </div>
              <div className="modal-info-row">
                <dt><Phone size={14} /> No. Telepon</dt>
                <dd>{item.no_telp}</dd>
              </div>
              <div className="modal-info-row">
                <dt><Building2 size={14} /> Perusahaan</dt>
                <dd>{item.perusahaan || '-'}</dd>
              </div>
              <div className="modal-info-row">
                <dt><Layers size={14} /> Jenis Project</dt>
                <dd>{item.jenis_project}</dd>
              </div>
            </dl>

            <div className="modal-info-block">
              <p className="modal-info-block-label"><FileText size={14} /> Deskripsi</p>
              <p className="modal-info-block-text">{item.deskripsi}</p>
            </div>
          </div>

          <div className="modal-divider" />

          <div className="modal-section">
            <p className="modal-section-label">Status &amp; Jadwal</p>

            <div className="modal-field">
              <label>Status</label>
              <div className="modal-status-row">
                <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>
                {status === 'Scheduled' && (
                  <button type="button" className="btn-outline-sm" onClick={() => setStatus('Completed')}>
                    <CheckCircle2 size={14} /> Tandai Selesai
                  </button>
                )}
              </div>
            </div>

            <div className="modal-field-row">
              <div className="modal-field">
                <label><CalendarClock size={14} /> Tanggal Meeting</label>
                <input type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} />
              </div>
              <div className="modal-field">
                <label><Clock size={14} /> Jam</label>
                <input type="time" value={jam} onChange={(e) => setJam(e.target.value)} />
              </div>
            </div>

            <div className="modal-field">
              <label>
                {item.meeting === 'Online' ? <Video size={14} /> : <MapPin size={14} />}
                {item.meeting === 'Online' ? 'Link Meeting' : 'Lokasi Meeting'}
              </label>
              <input
                value={item.meeting === 'Online' ? meetingLink : lokasi}
                onChange={(e) => item.meeting === 'Online' ? setMeetingLink(e.target.value) : setLokasi(e.target.value)}
              />
            </div>

            {item.meeting === 'Offline' && (
              <div className="modal-info-block">
                <p className="modal-info-block-label"><MapPin size={14} /> Alamat Client</p>
                <p className="modal-info-block-text">{item.alamat || '-'}</p>
              </div>
            )}
          </div>

          <div className="modal-divider" />

          <div className="modal-section">
            <p className="modal-section-label">Catatan Admin</p>
            <div className="modal-field">
              <label><StickyNote size={14} /> Catatan untuk client</label>
              <textarea value={catatan} onChange={(e) => setCatatan(e.target.value)} rows={3} />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-outline-sm" onClick={onClose}>Batal</button>
          <button className="btn-primary-sm" onClick={handleSave} disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan'}</button>
        </div>
      </div>
    </div>
  );
}