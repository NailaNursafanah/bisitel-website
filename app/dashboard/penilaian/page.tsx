'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, LayoutGrid, ClipboardList, PlusCircle, LogOut, Home, Star } from 'lucide-react';
import '../dashboard.css';
import '../revisi-user.css';
import PenilaianUser from '../PenilaianUser';

export default function HalamanPenilaianUser() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/user-logout', { method: 'POST' });
    router.push('/');
    router.refresh();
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
          <Link href="/dashboard/kelola-pengajuan" className="udb-nav-item">
            <ClipboardList size={18} /> Kelola Pengajuan
          </Link>
          <Link href="/project-request" className="udb-nav-item">
            <PlusCircle size={18} /> Project Request
          </Link>
          <Link href="/dashboard/penilaian" className="udb-nav-item udb-nav-active">
            <Star size={18} /> Penilaian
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
            <h1>Penilaian</h1>
            <p>Beri penilaian untuk project kamu yang sudah selesai.</p>
          </div>
          <div className="udb-header-right">
            <Link href="/dashboard" className="pn-back">
              <ArrowLeft size={16} /> Kembali ke Dashboard Utama
            </Link>
          </div>
        </div>

        <PenilaianUser />
      </main>
    </div>
  );
}