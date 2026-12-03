'use client';

import { useState } from 'react';
import Link from 'next/link';
import { User, Mail, Phone, Briefcase, FileText, Clock3, Calendar } from 'lucide-react';
import { hariIni, hitungDurasi } from '@/lib/timeline';
import './project-request.css';

const formKosong = {
  nama: '', email: '', phone: '',
  jenis: '', deskripsi: '', tanggal_mulai: '', tanggal_selesai: '',
};

// Tanggal selesai paling cepat = sehari setelah tanggal mulai
function hariSetelah(tanggal: string) {
  const d = new Date(`${tanggal}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export default function ProjectRequestPage() {
  const [form, setForm] = useState(formKosong);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const durasi = hitungDurasi(form.tanggal_mulai, form.tanggal_selesai);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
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
      setForm(formKosong);
    } catch {
      setStatus('error');
      setErrorMsg('Gagal terhubung ke server');
    }
  };

  return (
    <div className="pr-page">
      <div className="pr-waves" aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <path d="M0,200 C300,100 500,300 800,220 C1100,140 1300,260 1600,180"
            stroke="#3b82f6" strokeWidth="1.5" fill="none" opacity="0.35" />
          <path d="M0,320 C280,420 560,220 860,340 C1140,450 1360,300 1600,380"
            stroke="#60a5fa" strokeWidth="1.2" fill="none" opacity="0.28" />
          <path d="M0,550 C300,470 520,650 820,560 C1120,470 1340,600 1600,520"
            stroke="#3b82f6" strokeWidth="1" fill="none" opacity="0.22" />
          <path d="M0,700 C260,640 540,760 840,680 C1140,600 1380,720 1600,660"
            stroke="#60a5fa" strokeWidth="1.4" fill="none" opacity="0.18" />
          <path d="M0,120 C320,60 600,160 900,90 C1200,20 1400,120 1600,70"
            stroke="#93c5fd" strokeWidth="0.8" fill="none" opacity="0.15" />
        </svg>
      </div>

      <div className="pr-card">
        <Link href="/" className="pr-back">← Kembali ke Beranda</Link>
        <h1>Ajukan Project Request</h1>

        {status === 'success' ? (
          <div className="pr-success">Request berhasil dikirim! Tim kami akan segera menghubungi Anda.</div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="pr-field">
              <label>Nama Lengkap</label>
              <div className="pr-input-wrap">
                <User size={16} className="pr-input-icon" />
                <input className="pr-input" name="nama" value={form.nama} onChange={handleChange}
                  placeholder="Masukkan nama lengkap Anda" required />
              </div>
            </div>

            <div className="pr-field">
              <label>Email</label>
              <div className="pr-input-wrap">
                <Mail size={16} className="pr-input-icon" />
                <input className="pr-input" type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="Masukkan email Anda" required />
              </div>
            </div>

            <div className="pr-field">
              <label>No. Telepon</label>
              <div className="pr-input-wrap">
                <Phone size={16} className="pr-input-icon" />
                <input className="pr-input" name="phone" value={form.phone} onChange={handleChange}
                  placeholder="Masukkan nomor telepon Anda" required />
              </div>
            </div>

            <div className="pr-field">
              <label>Tanggal Mulai</label>
              <div className="pr-input-wrap">
                <Calendar size={16} className="pr-input-icon" />
                <input className="pr-input" type="date" name="tanggal_mulai" value={form.tanggal_mulai}
                  onChange={handleChange} min={hariIni()} required />
              </div>
            </div>

            <div className="pr-field">
              <label>Tanggal Selesai</label>
              <div className="pr-input-wrap">
                <Calendar size={16} className="pr-input-icon" />
                <input className="pr-input" type="date" name="tanggal_selesai" value={form.tanggal_selesai}
                  onChange={handleChange} min={hariSetelah(form.tanggal_mulai || hariIni())} required />
              </div>
            </div>

            <div className="pr-field">
              <label>Durasi (otomatis)</label>
              <div className="pr-input-wrap">
                <Clock3 size={16} className="pr-input-icon" />
                <input className="pr-input" value={durasi}
                  placeholder="Pilih tanggal mulai dan selesai" readOnly />
              </div>
            </div>

            <div className="pr-field">
              <label>Jenis Project</label>
              <div className="pr-input-wrap">
                <Briefcase size={16} className="pr-input-icon" />
                <select className="pr-input pr-select" name="jenis" value={form.jenis} onChange={handleChange} required>
                  <option value="">Pilih jenis project</option>
                  <option value="Website">Website</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="Desktop App">Desktop App</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
            </div>

            <div className="pr-field">
              <label>Deskripsi Kebutuhan</label>
              <div className="pr-input-wrap pr-input-wrap-textarea">
                <FileText size={16} className="pr-input-icon pr-input-icon-top" />
                <textarea className="pr-input" name="deskripsi" value={form.deskripsi} onChange={handleChange}
                  rows={4} placeholder="Ceritakan kebutuhan project Anda" required />
              </div>
            </div>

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