'use client';

import { useState } from 'react';
import Link from 'next/link';
import './project-request.css';

export default function ProjectRequestPage() {
  const [form, setForm] = useState({
    nama: '', email: '', phone: '', perusahaan: '',
    jenis: '', deskripsi: '', timeline: '', meeting: 'online', alamat: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const res = await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();

    if (!res.ok) {
      setStatus('error');
      setErrorMsg(data.message || 'Terjadi kesalahan');
      return;
    }

    setStatus('success');
    setForm({ nama: '', email: '', phone: '', perusahaan: '', jenis: '', deskripsi: '', timeline: '', meeting: 'online', alamat: '' });
  };

  return (
   <div className="pr-page">
      <div className="pr-card">
        <Link href="/" className="pr-back">← Kembali ke Beranda</Link>
        <h1>Ajukan Project Request</h1>

        {status === 'success' ? (
          <div className="pr-success">Request berhasil dikirim! Tim kami akan segera menghubungi Anda.</div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="pr-field">
              <label>Nama Lengkap</label>
              <input name="nama" value={form.nama} onChange={handleChange} required />
            </div>
            <div className="pr-field">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="pr-field">
              <label>No. Telepon</label>
              <input name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="pr-field">
              <label>Perusahaan (opsional)</label>
              <input name="perusahaan" value={form.perusahaan} onChange={handleChange} />
            </div>
            <div className="pr-field">
              <label>Jenis Project</label>
              <select name="jenis" value={form.jenis} onChange={handleChange} required>
                <option value="">Pilih jenis project</option>
                <option value="Website">Website</option>
                <option value="Mobile App">Mobile App</option>
                <option value="Desktop App">Desktop App</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
            <div className="pr-field">
              <label>Deskripsi Kebutuhan</label>
              <textarea name="deskripsi" value={form.deskripsi} onChange={handleChange} rows={4} required />
            </div>
            <div className="pr-field">
              <label>Timeline</label>
              <input name="timeline" value={form.timeline} onChange={handleChange} placeholder="mis. 1-2 bulan" required />
            </div>
            <div className="pr-field">
              <label>Tipe Meeting</label>
              <select name="meeting" value={form.meeting} onChange={handleChange}>
                <option value="online">Online</option>
                <option value="offline">Offline</option>
              </select>
            </div>
            {form.meeting === 'offline' && (
              <div className="pr-field">
                <label>Alamat Meeting</label>
                <input name="alamat" value={form.alamat} onChange={handleChange} required />
              </div>
            )}

            {status === 'error' && <p className="pr-error">{errorMsg}</p>}

            <button type="submit" disabled={status === 'loading'} className="pr-submit">
              {status === 'loading' ? 'Mengirim...' : 'Kirim Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}