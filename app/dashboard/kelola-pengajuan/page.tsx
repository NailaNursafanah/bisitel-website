'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Pencil, Trash2, X, ClipboardList, LayoutGrid, PlusCircle, LogOut, Home, User, Phone, Clock, Layers, FileText, Calendar,
  Globe, Smartphone, Monitor, Inbox,
} from 'lucide-react';
import '../dashboard.css';
import '../revisi-user.css';
import { hitungDurasi } from '@/lib/timeline';

type RequestItem = {
  id: number;
  nama: string;
  email: string;
  no_telp: string;
  perusahaan: string;
  jenis_project: string;
  deskripsi: string;
  status: 'Pending' | 'Scheduled' | 'Completed' | 'Tidak Finish';
  tanggal_mulai: string | null;
  tanggal_selesai: string | null;
  hasil_project: string | null;
  created_at: string;
};

// Lebar kolom: Diajukan | Pemohon | Jenis Project | Deskripsi | Timeline | Catatan | Status | Aksi
// Kolom kecil pakai px tetap; Deskripsi & Catatan ("auto") berbagi sisa lebar secara merata
const COL_WIDTHS = ['120px', '190px', '140px', 'auto', '190px', 'auto', '140px', '84px'];

function formatDate(value: string | null) {
  if (!value) return '-';
  return new Date(value).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatTime(value: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.');
}

const catatanProject = (r: RequestItem) => (r.status === 'Tidak Finish' ? '-' : r.hasil_project || '-');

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

export default function KelolaPengajuan() {
  const router = useRouter();
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [editingItem, setEditingItem] = useState<RequestItem | null>(null);
  const [editForm, setEditForm] = useState({
    nama: '', phone: '', tanggal_mulai: '', tanggal_selesai: '',
    jenis_project: '', deskripsi: '',
  });
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState('');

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

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm('Yakin mau hapus project request ini? Data akan hilang permanen.');
    if (!confirmed) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/requests/${id}`, { method: 'DELETE' });
      const json = await res.json();

      if (!res.ok) {
        alert(json.message || 'Gagal menghapus data');
        return;
      }

      setData((prev) => prev.filter((item) => item.id !== id));
    } catch {
      alert('Terjadi kesalahan saat menghapus data');
    } finally {
      setDeletingId(null);
    }
  };

  const openEdit = (item: RequestItem) => {
    setEditingItem(item);
    setEditError('');
    setEditForm({
      nama: item.nama,
      phone: item.no_telp,
      tanggal_mulai: item.tanggal_mulai || '',
      tanggal_selesai: item.tanggal_selesai || '',
      jenis_project: item.jenis_project,
      deskripsi: item.deskripsi,
    });
  };

  const closeEdit = () => {
    if (saving) return;
    setEditingItem(null);
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setSaving(true);
    setEditError('');

    try {
      const res = await fetch(`/api/requests/${editingItem.id}/edit`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      const json = await res.json();

      if (!res.ok) {
        setEditError(json.message || 'Gagal menyimpan perubahan');
        return;
      }

      setData((prev) => prev.map((item) =>
        item.id === editingItem.id
          ? {
              ...item,
              nama: editForm.nama,
              no_telp: editForm.phone,
              perusahaan: hitungDurasi(editForm.tanggal_mulai, editForm.tanggal_selesai),
              tanggal_mulai: editForm.tanggal_mulai,
              tanggal_selesai: editForm.tanggal_selesai,
              jenis_project: editForm.jenis_project,
              deskripsi: editForm.deskripsi,
            }
          : item
      ));

      setEditingItem(null);
    } catch {
      setEditError('Terjadi kesalahan saat menyimpan');
    } finally {
      setSaving(false);
    }
  };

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
          <Link href="/dashboard" className="udb-nav-item">
            <LayoutGrid size={18} /> Dashboard
          </Link>
          <Link href="/dashboard/kelola-pengajuan" className="udb-nav-item udb-nav-active">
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

      <main className="udb-content kp-content">
        <div className="udb-header">
          <div>
            <h1><ClipboardList size={26} className="udb-header-icon" /> Kelola Pengajuan</h1>
            <p>Kelola Data Pengajuan Project</p>
          </div>
        </div>

        <div className="udb-panel kp-panel">
          <div className="kp-panel-head">
            <div>
              <h3>Semua Project Request</h3>
              <p className="kp-panel-sub">Pantau status, timeline, dan catatan dari setiap pengajuanmu.</p>
            </div>
            <div className="kp-panel-actions">
              {!loading && !error && <span className="kp-count">{data.length} data</span>}
              <Link href="/project-request" className="kp-btn-new">
                <PlusCircle size={15} /> Ajukan Baru
              </Link>
            </div>
          </div>

          {error && <p className="udb-error">{error}</p>}

          {!loading && !error && data.length === 0 && (
            <div className="kp-empty">
              <span className="kp-empty-icon"><Inbox size={26} /></span>
              <strong>Belum ada project request</strong>
              <p>Ajukan project pertamamu dan pantau perkembangannya di sini.</p>
              <Link href="/project-request" className="kp-btn-new"><PlusCircle size={15} /> Ajukan sekarang</Link>
            </div>
          )}

          {(loading || data.length > 0) && (
            <div className="kp-table-wrap">
              <table className="kp-table">
                <colgroup>
                  {COL_WIDTHS.map((w, i) => <col key={i} style={{ width: w }} />)}
                </colgroup>
                <thead>
                  <tr>
                    <th>Diajukan</th>
                    <th>Pemohon</th>
                    <th>Jenis Project</th>
                    <th>Deskripsi</th>
                    <th>Timeline</th>
                    <th>Catatan</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {loading && Array.from({ length: 3 }).map((_, i) => (
                    <tr key={`sk-${i}`} className="kp-skeleton">
                      <td><span className="kp-sk kp-sk-md" /><span className="kp-sk kp-sk-sm" /></td>
                      <td><span className="kp-sk kp-sk-md" /><span className="kp-sk kp-sk-sm" /></td>
                      <td><span className="kp-sk kp-sk-md" /></td>
                      <td><span className="kp-sk kp-sk-lg" /><span className="kp-sk kp-sk-md" /></td>
                      <td><span className="kp-sk kp-sk-sm" /></td>
                      <td><span className="kp-sk kp-sk-lg" /></td>
                      <td><span className="kp-sk kp-sk-md" /></td>
                      <td></td>
                    </tr>
                  ))}

                  {!loading && data.map((r, i) => (
                    <tr key={r.id} className="kp-row" style={rowStyle(i)}>
                      {/* Diajukan */}
                      <td>
                        <div className="kp-stack">
                          <span className="kp-strong">{formatDate(r.created_at)}</span>
                          <span className="kp-muted-sm">{formatTime(r.created_at)} WIB</span>
                        </div>
                      </td>

                      {/* Pemohon */}
                      <td>
                        <div className="kp-stack">
                          <span className="kp-strong kp-ellipsis">{r.nama}</span>
                          <span className="kp-muted-sm kp-ellipsis" title={r.email}>{r.email}</span>
                        </div>
                      </td>

                      {/* Jenis Project */}
                      <td>
                        <span className="kp-chip kp-chip-jenis">{jenisIcon(r.jenis_project)} {r.jenis_project}</span>
                      </td>

                      {/* Deskripsi */}
                      <td>
                        <p className="kp-clamp" title={r.deskripsi}>{r.deskripsi}</p>
                      </td>

                      {/* Timeline */}
                      <td>
                        <div className="kp-stack">
                          <span className="kp-strong">{formatDate(r.tanggal_mulai)}</span>
                          <span className="kp-muted-sm">s/d {formatDate(r.tanggal_selesai)}</span>
                          <span className="kp-chip kp-chip-timeline"><Clock size={13} /> {r.perusahaan || '-'}</span>
                        </div>
                      </td>

                      {/* Catatan */}
                      <td>
                        <span className="kp-clamp" title={catatanProject(r)}>{catatanProject(r)}</span>
                      </td>

                      {/* Status */}
                      <td>
                        <span className={`kp-badge kp-badge-${r.status.toLowerCase().replace(' ', '-')}`}>{r.status}</span>
                      </td>

                      {/* Aksi */}
                      <td className="kp-col-action">
                        {r.status === 'Pending' && (
                          <div className="udb-action-group">
                            <button onClick={() => openEdit(r)} className="udb-btn-edit" title="Edit project request">
                              <Pencil size={15} />
                            </button>
                            <button onClick={() => handleDelete(r.id)} disabled={deletingId === r.id} className="udb-btn-delete" title="Hapus project request">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {editingItem && (
        <div className="udb-modal-overlay" onClick={closeEdit}>
          <div className="udb-modal" onClick={(e) => e.stopPropagation()}>
            <div className="udb-modal-header">
              <div>
                <p className="udb-modal-eyebrow">Kelola Pengajuan</p>
                <h3>Edit Project Request</h3>
              </div>
              <button className="udb-modal-close" onClick={closeEdit} aria-label="Tutup">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="udb-modal-form">
              <div className="udb-modal-section">
                <p className="udb-modal-section-label">Kontak</p>

                <div className="udb-modal-field">
                  <label><User size={14} /> Nama Lengkap</label>
                  <input name="nama" value={editForm.nama} onChange={handleEditChange} required />
                </div>

                <div className="udb-modal-field">
                  <label><Phone size={14} /> No. Telepon</label>
                  <input name="phone" value={editForm.phone} onChange={handleEditChange} required />
                </div>
              </div>

              <div className="udb-modal-divider" />

              <div className="udb-modal-section">
                <p className="udb-modal-section-label">Detail Kebutuhan</p>

                <div className="udb-modal-field">
                  <label><Calendar size={14} /> Tanggal Mulai</label>
                  <input type="date" name="tanggal_mulai" value={editForm.tanggal_mulai} onChange={handleEditChange} required />
                </div>

                <div className="udb-modal-field">
                  <label><Calendar size={14} /> Tanggal Selesai</label>
                  <input type="date" name="tanggal_selesai" value={editForm.tanggal_selesai} onChange={handleEditChange}
                    min={editForm.tanggal_mulai} required />
                </div>

                <div className="udb-modal-field">
                  <label><Clock size={14} /> Durasi (otomatis)</label>
                  <input value={hitungDurasi(editForm.tanggal_mulai, editForm.tanggal_selesai)} readOnly />
                </div>

                <div className="udb-modal-field">
                  <label><Layers size={14} /> Jenis Project</label>
                  <select name="jenis_project" value={editForm.jenis_project} onChange={handleEditChange} required>
                    <option value="">Pilih jenis project</option>
                    <option value="Website">Website</option>
                    <option value="Mobile App">Mobile App</option>
                    <option value="Desktop App">Desktop App</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                <div className="udb-modal-field">
                  <label><FileText size={14} /> Deskripsi Kebutuhan</label>
                  <textarea name="deskripsi" value={editForm.deskripsi} onChange={handleEditChange} rows={4} required />
                </div>
              </div>

              {editError && <p className="udb-error">{editError}</p>}

              <div className="udb-modal-actions">
                <button type="button" className="udb-btn-secondary" onClick={closeEdit} disabled={saving}>Batal</button>
                <button type="submit" className="udb-btn-primary" disabled={saving}>
                  {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}