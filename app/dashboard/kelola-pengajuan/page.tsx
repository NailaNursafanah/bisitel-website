'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Pencil,
  Trash2,
  X,
  ClipboardList,
  LayoutGrid,
  PlusCircle,
  LogOut,
  Home,
  User,
  Phone,
  Clock,
  Layers,
  FileText,
  Video,
  MapPin,
} from 'lucide-react';
import '../dashboard.css';

type RequestItem = {
  id: number;
  nama: string;
  email: string;
  no_telp: string;
  perusahaan: string;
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

export default function KelolaPengajuan() {
  const router = useRouter();
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [editingItem, setEditingItem] = useState<RequestItem | null>(null);
  const [editForm, setEditForm] = useState({
    nama: '', phone: '', perusahaan: '',
    jenis_project: '', deskripsi: '', meeting: 'Online', alamat: '',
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
      perusahaan: item.perusahaan,
      jenis_project: item.jenis_project,
      deskripsi: item.deskripsi,
      meeting: item.meeting,
      alamat: item.alamat || '',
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
              perusahaan: editForm.perusahaan,
              jenis_project: editForm.jenis_project,
              deskripsi: editForm.deskripsi,
              meeting: editForm.meeting as 'Online' | 'Offline',
              alamat: editForm.alamat,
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

      <main className="udb-content">
        <div className="udb-header">
          <div>
            <h1><ClipboardList size={26} className="udb-header-icon" /> Kelola Pengajuan</h1>
            <p>Kelola Data Pengajuan Project</p>
          </div>
        </div>

        <div className="udb-panel">
          <div className="udb-panel-header">
            <h3>Semua Project Request</h3>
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
                    <th>Pemohon</th>
                    <th>Jenis Project</th>
                    <th>Deskripsi</th>
                    <th>Timeline</th>
                    <th>Status</th>
                    <th>Jadwal Meeting</th>
                    <th>Catatan Admin</th>
                    <th>Diajukan</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {loading && <tr><td colSpan={9}>Memuat data...</td></tr>}
                  {!loading && data.map((r) => (
                    <tr key={r.id}>
                      <td>
                        {r.nama}
                        <br />
                        <span className="udb-meeting-type">{r.email}</span>
                      </td>
                      <td>{r.jenis_project}</td>
                      <td>{r.deskripsi}</td>
                      <td>{r.perusahaan}</td>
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
                      <td>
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
                  <label><Clock size={14} /> Timeline</label>
                  <input name="perusahaan" value={editForm.perusahaan} onChange={handleEditChange} placeholder="mis. 1-2 bulan" required />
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

              <div className="udb-modal-divider" />

              <div className="udb-modal-section">
                <p className="udb-modal-section-label">Jadwal Meeting</p>

                <div className="udb-modal-field">
                  <label><Video size={14} /> Tipe Meeting</label>
                  <select name="meeting" value={editForm.meeting} onChange={handleEditChange}>
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                  </select>
                </div>

                {editForm.meeting === 'Offline' && (
                  <div className="udb-modal-field">
                    <label><MapPin size={14} /> Alamat Meeting</label>
                    <input name="alamat" value={editForm.alamat} onChange={handleEditChange} required />
                  </div>
                )}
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