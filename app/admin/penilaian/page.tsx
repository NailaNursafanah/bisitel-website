'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Archive, Inbox } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import PenilaianAdmin from '../dashboard/PenilaianAdmin';
import '../dashboard/dashboard.css';

export default function DashboardPenilaian() {
  const [arsip, setArsip] = useState(false);
  const [jumlahArsip, setJumlahArsip] = useState(0);

  return (
    <div className="dashboard">
      <Sidebar />
      <main className="content">
        <div className="content-header">
          <div>
            <h1>Dashboard Penilaian</h1>
            <p>Semua penilaian project dari user.</p>
          </div>
          <div className="pnx-aksi-atas">
            <button type="button" className={`pnx-arsip ${arsip ? 'on' : ''}`}
              onClick={() => setArsip((a) => !a)}>
              {arsip
                ? <><Inbox size={16} /> Ulasan Terbaru</>
                : <><Archive size={16} /> Arsip <b>{jumlahArsip}</b></>}
            </button>
            <Link href="/admin/dashboard" className="pn-back">
              <ArrowLeft size={16} /> Kembali ke Dashboard Utama
            </Link>
          </div>
        </div>

        <PenilaianAdmin arsip={arsip} onJumlahArsip={setJumlahArsip} />
      </main>
    </div>
  );
}   