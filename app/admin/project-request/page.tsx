'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search, X, Eye, Mail, Phone, Layers, FileText, XCircle,
  CalendarClock, Clock, StickyNote, CheckCircle2, Download, FileSpreadsheet,
  ArrowRight, CalendarDays, Check, RotateCcw, Globe, Smartphone, Monitor,
  Inbox, ChevronLeft, ChevronRight, ChevronDown,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { hariIni } from '@/lib/timeline';
import '../dashboard/dashboard.css';
import './project-request.css';
import '../../dashboard/revisi-user.css';
import NotifBell, { type Notif } from '../../dashboard/NotifBell';

type RequestItem = {
  id: number;
  nama: string;
  email: string;
  no_telp: string;
  perusahaan: string | null;
  jenis_project: string;
  deskripsi: string;
  status: 'Pending' | 'Scheduled' | 'Completed' | 'Tidak Finish';
  tanggal_mulai: string | null;
  tanggal_selesai: string | null;
  hasil_project: string | null;
  menunggu_waktu: number;
  waktu_diterima: number;
  created_at: string;
};

const PAGE_SIZE = 6;
const STATUS_TABS = ['Semua', 'Pending', 'Scheduled', 'Completed', 'Tidak Finish'];

const badgeClass = (status: string) => `badge badge-${status.toLowerCase().replace(' ', '-')}`;
const catatanProject = (r: RequestItem) => (r.status === 'Tidak Finish' ? '-' : r.hasil_project || '-');

// Tanggal baru paling cepat: sehari setelah tanggal selesai, dan tidak boleh sudah lewat
function tanggalBaruMinimal(selesai: string) {
  const d = new Date(`${selesai}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  const besok = d.toISOString().slice(0, 10);
  return besok > hariIni() ? besok : hariIni();
}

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
    case 'Website': return <Globe size={14} />;
    case 'Mobile App': return <Smartphone size={14} />;
    case 'Desktop App': return <Monitor size={14} />;
    default: return <Layers size={14} />;
  }
}

function buildPages(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const nums = Array.from(new Set([1, total, current - 1, current, current + 1]))
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push('…');
    out.push(n);
  });
  return out;
}

function toInputDate(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

// Kirim data ke API, lempar pesan error kalau gagal
async function kirim(url: string, method: string, body: object) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new Error(json?.message || 'Terjadi kesalahan');
  }
}

function rowStyle(i: number) {
  return { '--n': i } as React.CSSProperties;
}

function JenisDropdown({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  const all = ['Semua', ...options];
  const label = (o: string) => (o === 'Semua' ? 'Semua Jenis' : o);
  const icon = (o: string) => (o === 'Semua' ? <Layers size={15} /> : jenisIcon(o));

  return (
    <div className={`dd ${open ? 'open' : ''}`} ref={ref}>
      <button type="button" className="dd-trigger" onClick={() => setOpen((o) => !o)}>
        <span className="dd-icon">{icon(value)}</span>
        <span className="dd-label">{label(value)}</span>
        <ChevronDown size={16} className="dd-chevron" />
      </button>
      <div className="dd-menu" role="listbox">
        {all.map((o, i) => (
          <button
            key={o}
            type="button"
            role="option"
            aria-selected={value === o}
            className={`dd-item ${value === o ? 'on' : ''}`}
            style={rowStyle(i)}
            onClick={() => { onChange(o); setOpen(false); }}
          >
            <span className="dd-item-icon">{icon(o)}</span>
            <span>{label(o)}</span>
            {value === o && <Check size={15} className="dd-check" />}
          </button>
        ))}
      </div>
    </div>
  );
}

// Angka statistik naik pelan-pelan dari nilai sebelumnya
function CountUp({ value }: { value: number }) {
  const [n, setN] = useState(0);
  const prev = useRef(0);

  useEffect(() => {
    const from = prev.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 700);
      setN(Math.round(from + (value - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else prev.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{n}</>;
}

export default function ProjectRequestAdmin() {
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [jenisFilter, setJenisFilter] = useState('Semua');
  const [dateFilter, setDateFilter] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<RequestItem | null>(null);
  const [showExport, setShowExport] = useState(false);
  const [waktuItem, setWaktuItem] = useState<RequestItem | null>(null);
  const [aksiError, setAksiError] = useState('');
  const [notif, setNotif] = useState<Notif[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);

  // tekan "/" untuk langsung fokus ke pencarian
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (e.key === '/' && !['input', 'textarea', 'select'].includes(tag)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const loadData = () => {
    setLoading(true);
    fetch('/api/requests')
      .then((res) => res.json())
      .then((json) => setData(json.data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadData(); }, []);

  // Ambil notifikasi dan data terbaru tanpa memunculkan loading
  const cekTerbaru = async () => {
    try {
      const resNotif = await fetch('/api/admin/notifikasi');
      if (resNotif.ok) setNotif((await resNotif.json()).data || []);
      const res = await fetch('/api/requests');
      if (res.ok) setData((await res.json()).data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    cekTerbaru();
    const timer = setInterval(cekTerbaru, 15000);
    return () => clearInterval(timer);
  }, []);

  const tandaiDibaca = async () => {
    await fetch('/api/admin/notifikasi', { method: 'PATCH' });
    await cekTerbaru();
  };

  const jenisOptions = useMemo(() => Array.from(new Set(data.map((d) => d.jenis_project))), [data]);

  const stats = useMemo(() => ({
    Semua: data.length,
    Pending: data.filter((d) => d.status === 'Pending').length,
    Scheduled: data.filter((d) => d.status === 'Scheduled').length,
    Completed: data.filter((d) => d.status === 'Completed').length,
    'Tidak Finish': data.filter((d) => d.status === 'Tidak Finish').length,
  }), [data]);

  const statCards = [
    { key: 'Semua', label: 'Total Request', caption: 'Semua pengajuan', tone: 'navy', icon: <FileText size={22} /> },
    { key: 'Pending', label: 'Pending', caption: 'Menunggu respon', tone: 'amber', icon: <Clock size={22} /> },
    { key: 'Scheduled', label: 'Scheduled', caption: 'Sudah dijadwalkan', tone: 'blue', icon: <CalendarClock size={22} /> },
    { key: 'Completed', label: 'Completed', caption: 'Project selesai', tone: 'green', icon: <CheckCircle2 size={22} /> },
    { key: 'Tidak Finish', label: 'Tidak Finish', caption: 'Waktu tidak cukup', tone: 'red', icon: <XCircle size={22} /> },
  ] as const;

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
  const hasFilter = Boolean(search) || statusFilter !== 'Semua' || jenisFilter !== 'Semua' || Boolean(dateFilter);

  const resetFilters = () => {
    setSearch(''); setStatusFilter('Semua'); setJenisFilter('Semua'); setDateFilter(''); setPage(1);
  };

  const jadwalkan = async (id: number) => {
    setAksiError('');
    try {
      await kirim(`/api/requests/${id}`, 'PATCH', { aksi: 'jadwalkan' });
      loadData();
    } catch (err) {
      setAksiError((err as Error).message);
    }
  };

  return (
    <div className="dashboard">
      <Sidebar />
      <main className="content">
        <div className="content-header">
          <div>
            <h1>Project Request</h1>
            <p>Kelola semua project request yang masuk dari client.</p>
          </div>
          <div className="header-actions">
            <label className="date-field">
              <CalendarDays size={16} />
              <input type="date" value={dateFilter} onChange={(e) => { setDateFilter(e.target.value); setPage(1); }} />
            </label>
            <button className="btn-filter" onClick={resetFilters} disabled={!hasFilter}>
              <RotateCcw size={15} /> Reset
            </button>
            <button className="btn-export" onClick={() => setShowExport(true)}>
              <Download size={16} /> Export laporan
            </button>
            <NotifBell notif={notif} requestWaktu={[]} menjawab={null}
              onJawab={() => {}} onRead={tandaiDibaca} />
          </div>
        </div>

        <div className="stat-grid">
          {statCards.map((c) => (
            <button
              key={c.key}
              type="button"
              className={`stat-card stat-${c.tone} ${statusFilter === c.key ? 'active' : ''}`}
              onClick={() => { setStatusFilter(c.key); setPage(1); }}
            >
              <span className="stat-icon">{c.icon}</span>
              <span className="stat-body">
                <span className="stat-label">{c.label}</span>
                <span className="stat-value">{loading ? '–' : <CountUp value={stats[c.key]} />}</span>
                <span className="stat-caption">{c.caption}</span>
              </span>
            </button>
          ))}
        </div>

        <section className="filter-card">
          <div className="filter-bar">
            <div className="search-box">
              <Search size={17} />
              <input ref={searchRef} placeholder="Cari nama, email, atau jenis project..." value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
            </div>

            <div className="status-tabs">
              {STATUS_TABS.map((t) => (
                <button key={t} type="button" className={statusFilter === t ? 'on' : ''}
                  onClick={() => { setStatusFilter(t); setPage(1); }}>{t}</button>
              ))}
            </div>

            <JenisDropdown
              value={jenisFilter}
              options={jenisOptions}
              onChange={(v) => { setJenisFilter(v); setPage(1); }}
            />
          </div>
        </section>

        {aksiError && <p className="exp-error">{aksiError}</p>}

        <div className="panel">
          <div className="panel-head">
            <div>
              <h3>Semua Project Request</h3>
              <p className="panel-sub">Klik baris untuk melihat detail dan mengisi hasil project.</p>
            </div>
            <span className="panel-count">{filtered.length} data</span>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama</th>
                  <th>Tanggal Request</th>
                  <th>Jenis Project</th>
                  <th>Timeline</th>
                  <th>Catatan</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody key={`${page}-${statusFilter}-${jenisFilter}-${dateFilter}`}>
                {loading && Array.from({ length: 5 }).map((_, i) => (
                  <tr key={`sk-${i}`} className="skeleton-row">
                    <td><span className="sk sk-xs" /></td>
                    <td>
                      <div className="cell-user">
                        <div className="cell-user-text">
                          <span className="sk sk-md" />
                          <span className="sk sk-sm" />
                        </div>
                      </div>
                    </td>
                    <td><span className="sk sk-md" /></td>
                    <td><span className="sk sk-md" /></td>
                    <td><span className="sk sk-sm" /></td>
                    <td><span className="sk sk-md" /></td>
                    <td><span className="sk sk-md" /></td>
                    <td><span className="sk sk-btn" /></td>
                  </tr>
                ))}

                {!loading && paged.length === 0 && (
                  <tr className="empty-row">
                    <td colSpan={8}>
                      <div className="empty-state">
                        <span className="empty-icon"><Inbox size={26} /></span>
                        <strong>Tidak ada project request</strong>
                        <p>Belum ada data yang cocok dengan filter kamu.</p>
                        {hasFilter && (
                          <button className="btn-outline-sm" onClick={resetFilters}>
                            <RotateCcw size={14} /> Reset filter
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )}

                {!loading && paged.map((r, i) => (
                  <tr key={r.id} className="row-in" style={rowStyle(i)} onClick={() => setSelected(r)}>
                    <td>{(page - 1) * PAGE_SIZE + i + 1}</td>
                    <td>
                      <div className="cell-user">
                        <div className="cell-user-text">
                          <span className="cell-strong">{r.nama}</span>
                          <span className="cell-sub">{r.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="cell-date">
                        <span>{formatDate(r.created_at)}</span>
                        <small>{formatTime(r.created_at)} WIB</small>
                      </div>
                    </td>
                    <td><span className="chip chip-jenis">{jenisIcon(r.jenis_project)} {r.jenis_project}</span></td>
                    <td>
                      <div className="cell-date">
                        <span>{formatDate(r.tanggal_mulai)}</span>
                        <small>s/d {formatDate(r.tanggal_selesai)}</small>
                      </div>
                    </td>
                    <td><span className="cell-catatan">{catatanProject(r)}</span></td>
                    <td><span className={badgeClass(r.status)}>{r.status}</span></td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div className="row-actions">
                        {r.status === 'Pending' && r.tanggal_selesai && r.tanggal_selesai >= hariIni() && (
                          <button className="btn-row primary" onClick={() => jadwalkan(r.id)}>
                            <CalendarClock size={14} /> Jadwalkan
                          </button>
                        )}
                        {r.status === 'Scheduled' && r.tanggal_selesai && !r.waktu_diterima && (r.menunggu_waktu
                          ? <span className="cell-sub">Menunggu user</span>
                          : (
                            <button className="btn-row primary" title="Minta tambahan waktu" onClick={() => setWaktuItem(r)}>
                              <Check size={14} /> ACC
                            </button>
                          ))}
                        <button className="btn-row" title="Lihat detail" aria-label="Lihat detail" onClick={() => setSelected(r)}>
                          <Eye size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            <span>Menampilkan {paged.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-{(page - 1) * PAGE_SIZE + paged.length} dari {filtered.length} data</span>
            <div className="pagination">
              <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} aria-label="Sebelumnya"><ChevronLeft size={16} /></button>
              {buildPages(page, totalPages).map((n, i) => n === '…'
                ? <span key={`dots-${i}`} className="dots">…</span>
                : <button key={n} className={page === n ? 'active' : ''} onClick={() => setPage(n)}>{n}</button>
              )}
              <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} aria-label="Berikutnya"><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </main>

      {selected && (
        <DetailModal item={selected} onClose={() => setSelected(null)} onSaved={() => { setSelected(null); loadData(); }} />
      )}

      {waktuItem && (
        <WaktuModal item={waktuItem} onClose={() => setWaktuItem(null)} onSaved={() => { setWaktuItem(null); loadData(); }} />
      )}

      {showExport && (
        <ExportModal
          initialStatus={statusFilter}
          onClose={() => setShowExport(false)}
        />
      )}
    </div>
  );
}

function ExportModal({ initialStatus, onClose }: { initialStatus: string; onClose: () => void }) {
  const today = new Date();
  const [laporan, setLaporan] = useState(initialStatus);
  const [dari, setDari] = useState(toInputDate(new Date(today.getFullYear(), today.getMonth(), 1)));
  const [sampai, setSampai] = useState(toInputDate(today));
  const [format, setFormat] = useState<'pdf' | 'xlsx'>('pdf');
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState('');

  const laporanOptions = [
    { value: 'Semua', label: 'Semua request', desc: 'Digabung jadi satu file', tone: 'blue', icon: <Layers size={18} /> },
    { value: 'Pending', label: 'Pending', desc: 'Menunggu respon admin', tone: 'amber', icon: <Clock size={18} /> },
    { value: 'Scheduled', label: 'Scheduled', desc: 'Sudah dijadwalkan', tone: 'indigo', icon: <CalendarClock size={18} /> },
    { value: 'Completed', label: 'Completed', desc: 'Project selesai', tone: 'green', icon: <CheckCircle2 size={18} /> },
    { value: 'Tidak Finish', label: 'Tidak Finish', desc: 'Waktu tidak cukup', tone: 'red', icon: <XCircle size={18} /> },
  ];

  const handleExport = async () => {
    if (dari && sampai && dari > sampai) {
      setError('Tanggal "Dari" tidak boleh lebih besar dari "Sampai"');
      return;
    }
    setExporting(true);
    setError('');
    try {
      const qs = new URLSearchParams({ status: laporan, dari, sampai, format });
      const res = await fetch(`/api/requests/export?${qs.toString()}`);

      if (!res.ok) {
        const json = await res.json().catch(() => null);
        setError(json?.message || 'Gagal export laporan');
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Laporan-Project-Request-${toInputDate(new Date()).replaceAll('-', '')}.${format}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      onClose();
    } catch {
      setError('Terjadi kesalahan saat export');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={() => !exporting && onClose()}>
      <div className="modal modal-export" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>Export laporan</h3>
            <p className="modal-subtitle">Unduh data project request sebagai file PDF atau Excel</p>
          </div>
          <button className="modal-close" onClick={onClose} disabled={exporting} aria-label="Tutup">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <p className="modal-section-label">Pilih laporan</p>
            <div className="exp-options">
              {laporanOptions.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  className={`exp-option tone-${o.tone} ${laporan === o.value ? 'active' : ''}`}
                  onClick={() => setLaporan(o.value)}
                >
                  <span className="exp-option-icon">{o.icon}</span>
                  <span className="exp-option-text">
                    <strong>{o.label}</strong>
                    <small>{o.desc}</small>
                  </span>
                  {laporan === o.value && <span className="exp-check"><Check size={12} strokeWidth={3} /></span>}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-divider" />

          <div className="modal-section">
            <p className="modal-section-label">Periode</p>
            <div className="exp-periode">
              <div className="exp-date">
                <span className="exp-date-label">Dari</span>
                <div className="exp-date-input">
                  <CalendarDays size={16} />
                  <input type="date" value={dari} onChange={(e) => setDari(e.target.value)} />
                </div>
              </div>
              <ArrowRight size={18} className="exp-arrow" />
              <div className="exp-date">
                <span className="exp-date-label">Sampai</span>
                <div className="exp-date-input">
                  <CalendarDays size={16} />
                  <input type="date" value={sampai} onChange={(e) => setSampai(e.target.value)} />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-divider" />

          <div className="modal-section">
            <p className="modal-section-label">Format file</p>
            <div className="exp-options">
              <button type="button" className={`exp-option exp-option-pdf ${format === 'pdf' ? 'active' : ''}`} onClick={() => setFormat('pdf')}>
                <span className="exp-option-icon"><FileText size={18} /></span>
                <span className="exp-option-text">
                  <strong>PDF</strong>
                  <small>Siap dicetak / dibagikan</small>
                </span>
                {format === 'pdf' && <span className="exp-check"><Check size={12} strokeWidth={3} /></span>}
              </button>
              <button type="button" className={`exp-option exp-option-xls ${format === 'xlsx' ? 'active' : ''}`} onClick={() => setFormat('xlsx')}>
                <span className="exp-option-icon"><FileSpreadsheet size={18} /></span>
                <span className="exp-option-text">
                  <strong>Excel</strong>
                  <small>Mudah diolah lebih lanjut</small>
                </span>
                {format === 'xlsx' && <span className="exp-check"><Check size={12} strokeWidth={3} /></span>}
              </button>
            </div>
          </div>

          {error && <p className="exp-error">{error}</p>}
        </div>

        <div className="modal-footer">
          <button className="btn-outline-sm" onClick={onClose} disabled={exporting}>Batal</button>
          <button className="btn-primary-sm" onClick={handleExport} disabled={exporting}>
            <Download size={15} /> {exporting ? 'Mengexport...' : 'Export laporan'}
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailModal({ item, onClose, onSaved }: { item: RequestItem; onClose: () => void; onSaved: () => void }) {
  const [hasil, setHasil] = useState(item.hasil_project || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const bisaDiisi = item.status === 'Scheduled' || item.status === 'Completed';

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      await kirim(`/api/requests/${item.id}`, 'PATCH', { aksi: 'hasil', hasil });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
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
          <div className="modal-client">
            <div className="modal-client-text">
              <strong>{item.nama}</strong>
              <small>Diajukan {formatDate(item.created_at)}</small>
            </div>
            <span className={badgeClass(item.status)}>{item.status}</span>
          </div>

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
                <dt><CalendarDays size={14} /> Timeline</dt>
                <dd>
                  {formatDate(item.tanggal_mulai)} s/d {formatDate(item.tanggal_selesai)}
                  {item.perusahaan ? ` (${item.perusahaan})` : ''}
                </dd>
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
            <p className="modal-section-label">Catatan</p>
            {bisaDiisi ? (
              <div className="modal-field">
                <label><StickyNote size={14} /> Hasil project</label>
                <textarea value={hasil} onChange={(e) => setHasil(e.target.value)} rows={3}
                  placeholder="Tulis hasil project" />
              </div>
            ) : (
              <p className="modal-info-block-text">-</p>
            )}
            {error && <p className="exp-error">{error}</p>}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-outline-sm" onClick={onClose}>Tutup</button>
          {bisaDiisi && (
            <button className="btn-primary-sm" onClick={handleSave} disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function WaktuModal({ item, onClose, onSaved }: { item: RequestItem; onClose: () => void; onSaved: () => void }) {
  const [tanggalBaru, setTanggalBaru] = useState('');
  const [alasan, setAlasan] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await kirim(`/api/requests/${item.id}/waktu`, 'POST', { tanggal_baru: tanggalBaru, alasan });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <div className="modal-header">
          <div>
            <p className="modal-eyebrow">{item.nama} - {item.jenis_project}</p>
            <h3>Minta Tambahan Waktu</h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-field">
            <label><CalendarDays size={14} /> Tanggal selesai sekarang</label>
            <input value={formatDate(item.tanggal_selesai)} readOnly />
          </div>
          <div className="modal-field">
            <label><CalendarClock size={14} /> Tanggal selesai baru</label>
            <input type="date" value={tanggalBaru} onChange={(e) => setTanggalBaru(e.target.value)}
              min={tanggalBaruMinimal(item.tanggal_selesai!)} required />
          </div>
          <div className="modal-field">
            <label><StickyNote size={14} /> Alasan</label>
            <textarea value={alasan} onChange={(e) => setAlasan(e.target.value)} rows={3} required />
          </div>
          {error && <p className="exp-error">{error}</p>}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-outline-sm" onClick={onClose}>Batal</button>
          <button type="submit" className="btn-primary-sm" disabled={saving}>
            {saving ? 'Mengirim...' : 'Kirim ke User'}
          </button>
        </div>
      </form>
    </div>
  );
}