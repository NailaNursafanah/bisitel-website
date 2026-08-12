'use client';

import { useEffect, useRef, type ReactElement } from 'react';
import Link from 'next/link';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const produk = [
  ['eMBare', 'Platform core banking end-to-end untuk BPR/S, koperasi simpan pinjam, dan lembaga keuangan mikro modular dan selalu update dengan regulasi terbaru'],
  ['Payment Point', 'Solusi profit sharing untuk pembayaran & pembelian online: pulsa, listrik, tiket, asuransi, BPJS, hingga kredit motor'],
  ['Payment Collection', 'Penagihan & setoran tabungan door-to-door secara real time via HP Android dengan cetak struk bluetooth'],
  ['Mobile Banking', 'Transaksi keuangan langsung dari HP cek saldo, mutasi rekening, hingga pembayaran tagihan'],
  ['Custom Software', 'Pengembangan software yang disesuaikan dengan kebutuhan dan kondisi spesifik klien'],
  ['Internet Solution', 'Web design, portal, dan e-commerce sebagai media bisnis yang cepat, murah, dan mudah'],
  ['LOS/FOS', 'Aplikasi analisa dan pengelolaan pinjaman agar proses pemberian kredit lebih tepat sasaran'],
  ['SLIK OJK', 'Integrasi pelaporan Sistem Layanan Informasi Keuangan sesuai ketentuan OJK'],
  ['Hardware Solution', 'Pengadaan perangkat hardware sesuai kebutuhan operasional klien'],
  ['Instalasi Jaringan', 'Pengadaan dan pemasangan jaringan LAN/MAN/WAN sesuai kebutuhan klien'],
];

const arsitektur = [
  { label: 'Konsep', desc: '3-Tier Web Architecture', icon: 'layers' },
  { label: 'Operating System', desc: 'Server: Linux Debian / CentOS · Client: Linux, Windows', icon: 'server' },
  { label: 'Database', desc: 'MySQL 5', icon: 'database' },
  { label: 'Development Tools', desc: 'Java Web, ZKoss Framework', icon: 'code' },
  { label: 'Hardware', desc: 'Server HP Proliant DL120 G9 · Client Pentium Core2Duo, RAM 4GB · Jaringan LAN & Internet FO, VPN over Internet', icon: 'cpu' },
] as const;

const tks = [
  { label: 'Permodalan', kode: 'CAR', acuan: '≥ 12.0', nilai: '40,69', icon: 'wallet' },
  { label: 'Kualitas Aktiva', kode: 'KAP', acuan: '≤ 10.35', nilai: '7,66', icon: 'document' },
  { label: 'Rentabilitas', kode: 'ROA', acuan: '≥ 1.215', nilai: '3,43', icon: 'trending' },
  { label: 'Likuiditas', kode: 'LDR', acuan: '≤ 94.75', nilai: '72,92', icon: 'droplet' },
] as const;

const techIcons: Record<string, ReactElement> = {
  layers: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l9 5-9 5-9-5 9-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M3 13l9 5 9-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 18l9 5 9-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  server: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="4" width="18" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="13" width="18" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7" cy="7.5" r="1" fill="currentColor" />
      <circle cx="7" cy="16.5" r="1" fill="currentColor" />
    </svg>
  ),
  database: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="5.5" rx="8" ry="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 5.5V18.5C4 20.16 7.58 21.5 12 21.5C16.42 21.5 20 20.16 20 18.5V5.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 12C4 13.66 7.58 15 12 15C16.42 15 20 13.66 20 12" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  code: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 6L3 12L9 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 6L21 12L15 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  cpu: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 3V6M15 3V6M9 18V21M15 18V21M3 9H6M3 15H6M18 9H21M18 15H21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

const tksIcons: Record<string, ReactElement> = {
  wallet: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a1 1 0 0 1 1 1v2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="3" y="7.5" width="18" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15 13.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" fill="currentColor" />
    </svg>
  ),
  document: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 3.5h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14 3.5v4h4" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 13h6M9 16.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  trending: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.5 16 9 10.5l4 4 7-7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 6.5H20v4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  droplet: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3.5c3 3.6 6 7.4 6 10.8a6 6 0 0 1-12 0c0-3.4 3-7.2 6-10.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  shield: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  info: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 11v5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="12" cy="8" r="1" fill="currentColor" />
    </svg>
  ),
};

const keunggulanIcons: Record<string, ReactElement> = {
  phone: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="7" y="2.5" width="10" height="19" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 18h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  clipboard: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="4" width="14" height="17" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 3.5h6a1 1 0 0 1 1 1V6H8V4.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 11h6M9 15h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  check: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 12.5l5 5L20 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  speed: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 15a8 8 0 1 1 16 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12 15l4-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="12" cy="15" r="1.1" fill="currentColor" />
    </svg>
  ),
  sync: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 17a4.5 4.5 0 0 1-.5-8.97A6 6 0 0 1 18 10a4 4 0 0 1-.6 7.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 13.5 12 11l2.5 2.5M12 11v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  person: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 20c1.2-3.6 4-5.5 7-5.5s5.8 1.9 7 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  shield: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const keunggulanList = [
  {
    num: '01',
    icon: 'phone',
    title: 'Mobile Banking',
    items: [
      'Transfer antar rekening & antar bank',
      'Cek saldo & mutasi rekening real-time',
      'Pembayaran & pembelian (PPOB)',
      'Riwayat transaksi lengkap',
    ],
  },
  {
    num: '02',
    icon: 'clipboard',
    title: 'Mobile Collection',
    items: [
      'Penagihan pinjaman & setoran lapangan',
      'Pencarian data nasabah cepat',
      'Cetak struk via printer bluetooth',
      'Sinkronisasi otomatis ke server pusat',
    ],
  },
] as const;

const keunggulanFeatures = [
  { icon: 'shield', title: 'Aman & Terpercaya', desc: 'Sistem terjamin dengan keamanan berlapis.' },
  { icon: 'speed', title: 'Cepat & Real-time', desc: 'Transaksi diproses instan kapan pun dibutuhkan.' },
  { icon: 'sync', title: 'Sinkronisasi Otomatis', desc: 'Data tersinkron otomatis ke server pusat.' },
] as const;

const klien = [
  { nama: 'BPR Arthaguna Sejahtera', logo: 'PT BANK PERKEREDITAN RAKYAT BPR ARTHAGUNA SEJAHTERA.webp', scale: 2.2 },
  { nama: 'BPR Naribi Perkasa', logo: 'PT BANK PERKEREDITAN RAKYAT NARIBI PERKASA BANKNYA UMKM.png', scale: 1 },
  { nama: 'BPR Tata Karya Indonesia', logo: 'PT BANK PERKEREDITAN RAKYAT TATA KARYA INDONESIA.png', scale: 1 },
  { nama: 'BPR Bantoru Perintis', logo: 'PT BPR BANTORU PERINTIS.png' },
  { nama: 'BPR Varia Centralartha', logo: 'PT BPR VARIA CENTRALARTHA.webp' },
  { nama: 'Koperasi Lima Garuda', logo: 'KOPERASI 5 GARUDA.png' },
  { nama: 'BPR Karunia', logo: 'image13.jpeg' },
  { nama: 'BPR Karunia Kanaka', logo: 'image14.jpeg' },
  { nama: 'BPR Menaramas Mitra', logo: 'image15.png' },
  { nama: 'BPR Dana Karunia Sejahtera', logo: 'image17.png' },
  { nama: 'BPR Bekasi Binatanjung Makmur', logo: 'image16.png' },
  { nama: 'Danatama Syariah', logo: 'image18.jpeg' },
  { nama: 'Koperasi Kasih Karunia', logo: 'image20.png' },
  { nama: 'Koperasi Mahkota Artha Jaya', logo: 'image19.png' },
  { nama: 'Koperasi Citra Makmur Sejati', logo: 'image21.png' },
  { nama: 'Kossuma', logo: 'image23.png' },
];

function inisial(nama: string) {
  return nama.replace(/^(BPR|Koperasi)\s+/i, '').slice(0, 2).toUpperCase();
}

export default function Home() {
  const produkTrackRef = useRef<HTMLDivElement>(null);
  const scrollProduk = (dir: number) => {
    const el = produkTrackRef.current;
    if (!el) return;
    const card = el.querySelector('.spec-card') as HTMLElement | null;
    const amount = card ? card.offsetWidth + 20 : 300;
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  useEffect(() => {
    const items = document.querySelectorAll('.fade');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('show');
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="hero">
        <video autoPlay muted loop playsInline className="hero-video">
          <source src="/videos/videoopening.mp4" type="video/mp4" />
          Browser tidak mendukung video.
        </video>
        <div className="wrap hero-grid">
          <div className="fade">
            <div className="eyebrow">Core Banking Platform</div>
            <h1>Infrastruktur digital untuk <em>lembaga keuangan mikro</em> Indonesia</h1>
            <div className="cta-row">
              <a href="#produk" className="btn btn-primary">Lihat Produk</a>
              <Link href="/about" className="btn btn-outline">Pelajari Lebih Lanjut</Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="num">6+</div>
                <div className="label">Tahun Pengalaman</div>
              </div>
              <div className="hero-stat">
                <div className="num">60+</div>
                <div className="label">Perusahaan Pengguna</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT US ================= */}
      <section id="tentang" className="fade">
        <div className="wrap">

          <div className="about-layout">

            {/* KIRI */}
            <div className="about-intro">
              <div className="kicker">Tentang Kami</div>
              <h2 className="section-title">BISITEL</h2>

              <p className="about-lede">
                <strong>BISITEL</strong> adalah platform core banking end-to-end
                yang dikembangkan oleh{' '}
                <strong>PT. Biruni Kreasi Teknologi</strong> — perusahaan
                Information and Communication Technology (ICT) yang berdiri sejak
                Februari 2015, digagas oleh para praktisi berpengalaman di bidang
                teknologi perbankan.
              </p>

              <p>
                Kami membantu BPR, koperasi simpan pinjam, dan lembaga keuangan
                mikro mendigitalisasi seluruh proses transaksi finansial — mulai
                dari operasional teller harian hingga pelaporan kepatuhan ke OJK —
                dengan profesionalisme, integritas, dan prinsip kemitraan sebagai
                landasan utama setiap layanan yang kami berikan.
              </p>
            </div>

            {/* KANAN */}
            <div className="about-card-stack">

              <div className="about-card">
                <div className="about-card-icon">Visi</div>

                <p>
                  Menjadi perusahaan penyedia jasa IT yang terdepan dan terpercaya
                  dalam pengembangan teknologi informasi, dengan selalu memberikan
                  solusi inovatif bagi setiap mitra.
                </p>
              </div>

              <div className="about-card">
                <div className="about-card-icon">Misi</div>

                <ul className="about-list">
                  <li>
                    Berorientasi kemitraan dengan semangat dan budaya profesional
                  </li>

                  <li>
                    Inovasi berkesinambungan yang efektif dan efisien dalam
                    penanganan solusi
                  </li>

                  <li>
                    Mengakomodasi potensi SDM dan mengembangkan peluang bisnis di
                    bidang teknologi informasi
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= PRODUK ================= */}
      <section id="produk">
        <div className="wrap">
          <div className="section-head fade">
            <div className="kicker">Layanan Kami</div>
            <h2 className="section-title">Product</h2>
            <p className="section-desc">Modul aplikasi yang mendukung seluruh siklus operasional bank atau koperasi.</p>
          </div>

          <div className="spec-carousel fade">
            <button
              type="button"
              className="spec-nav spec-nav-prev"
              onClick={() => scrollProduk(-1)}
              aria-label="Sebelumnya"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="spec-track" ref={produkTrackRef}>
              {produk.map((item, i) => (
                <div className="spec-card" key={item[0]}>
                  <span className="spec-card-index">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item[0]}</h3>
                  <p>{item[1]}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="spec-nav spec-nav-next"
              onClick={() => scrollProduk(1)}
              aria-label="Selanjutnya"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ================= CLIENT STRIP (antara Product & Technology) ================= */}
      <div className="client-strip">
        <p className="client-strip-label">Dipercaya Oleh</p>
        <div className="client-marquee">
          <div className="client-track">
            {[...klien, ...klien].map((item, i) => (
              <div className="client-card" key={`${item.nama}-${i}`} title={item.nama}>
                <img
                  src={`/images/klien/${item.logo}`}
                  alt={item.nama}
                  style={{ '--logo-scale': item.scale ?? 1 } as React.CSSProperties}
                  onError={(e) => {
                    const img = e.currentTarget;
                    img.replaceWith(
                      Object.assign(document.createElement('div'), {
                        textContent: inisial(item.nama),
                        className: 'fallback',
                      })
                    );
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= TECHNOLOGY ================= */}
      <section id="arsitektur" className="bg-alt">
        <div className="wrap">
          <div className="section-head fade">
            <div className="kicker">Technology</div>
            <h2 className="section-title">Arsitektur Sistem</h2>
            <p className="section-desc">Dirancang dengan arsitektur modern dan skalabel untuk memastikan keandalan, keamanan, dan performa terbaik.</p>
          </div>

          <div className="fade">
            <div className="tech-timeline">
              <div className="tech-timeline-line" aria-hidden="true" />
              {arsitektur.map((item, i) => (
                <div className="tech-timeline-item" key={item.label}>
                  <span className="tech-timeline-num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="tech-timeline-icon">{techIcons[item.icon]}</div>
                  <h3>{item.label}</h3>
                  <span className="tech-timeline-rule" aria-hidden="true" />
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= KEUNGGULAN ================= */}
      {/* ================= KEUNGGULAN ================= */}
<section id="keunggulan" className="bg-alt">
  <div className="wrap">
    <div className="section-head fade">
      <div className="kicker">Fitur Unggulan</div>
      <h2 className="section-title">Mobile Banking &amp; Collection</h2>
      <p className="section-desc">Transaksi & penagihan langsung dari smartphone, kapan saja dan di mana saja.</p>
    </div>

    <div className="keunggulan-layout fade">
      <div className="keunggulan-list">
        {keunggulanList.map((group) => (
          <div className="keunggulan-group" key={group.num}>
            <div className="keunggulan-group-icon">{keunggulanIcons[group.icon]}</div>
            <div className="keunggulan-group-body">
              <div className="keunggulan-group-head">
                <span className="keunggulan-group-num">{group.num}</span>
                <h3>{group.title}</h3>
              </div>
              <ul className="keunggulan-check-list">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="keunggulan-check-icon">{keunggulanIcons.check}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="keunggulan-art" aria-hidden="true">
        <div className="art-glow" />
        <div className="lux-card">
          <div className="lux-card-pattern" />
          <div className="lux-card-top">
            <svg width="32" height="24" viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0.5" y="0.5" width="31" height="23" rx="4.5" fill="url(#chipGrad)" stroke="rgba(255,255,255,.3)" />
              <line x1="10.5" y1="0.5" x2="10.5" y2="23.5" stroke="rgba(11,23,48,.3)" />
              <line x1="21.5" y1="0.5" x2="21.5" y2="23.5" stroke="rgba(11,23,48,.3)" />
              <line x1="0.5" y1="12" x2="31.5" y2="12" stroke="rgba(11,23,48,.3)" />
              <defs>
                <linearGradient id="chipGrad" x1="0" y1="0" x2="32" y2="24" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F0D9A6" />
                  <stop offset="1" stopColor="#B8863E" />
                </linearGradient>
              </defs>
            </svg>
            <span className="lux-card-brand">BISITEL</span>
          </div>
          <div className="lux-card-number">•••• •••• •••• ••••</div>
          <div className="lux-card-bottom">
            <div>
              <span className="lux-card-label">Cardholder</span>
              <span className="lux-card-value">PT Biruni Kreasi Teknologi</span>
            </div>
            <div>
              <span className="lux-card-label">Valid</span>
              <span className="lux-card-value">08/29</span>
            </div>
          </div>
        </div>

        <div className="art-badge badge-shield">{keunggulanIcons.shield}</div>
        <div className="art-badge badge-person">{keunggulanIcons.person}</div>
      </div>
    </div>

    <div className="keunggulan-features fade">
      {keunggulanFeatures.map((f) => (
        <div className="keunggulan-feature" key={f.title}>
          <div className="keunggulan-feature-icon">{keunggulanIcons[f.icon]}</div>
          <h4>{f.title}</h4>
          <p>{f.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ================= TKS ================= */}
      <section id="tks" className="bg-alt">
        <div className="wrap">
          <div className="section-head fade">
            <div className="kicker">Kepatuhan &amp; Pelaporan</div>
            <h2 className="section-title">Tingkat Kesehatan (TKS) Otomatis</h2>
            <p className="section-desc">Contoh keluaran penilaian rasio kesehatan bank sesuai ketentuan OJK:</p>
          </div>

          <div className="tks-list fade">
            {tks.map((item) => (
              <div className="tks-row" key={item.kode}>
                <div className="tks-icon">{tksIcons[item.icon]}</div>

                <div className="tks-main">
                  <h3>{item.label}</h3>
                  <span className="tks-code">{item.kode}</span>
                </div>

                <div className="tks-stat">
                  <span className="tks-stat-label">Nilai Acuan</span>
                  <span className="tks-stat-value">{item.acuan}</span>
                </div>

                <div className="tks-divider" />

                <div className="tks-stat">
                  <span className="tks-stat-label">Nilai Ratio</span>
                  <span className="tks-stat-value tks-stat-value-lg">{item.nilai}</span>
                </div>

                <span className="tks-badge">
                  {tksIcons.shield}
                  Sehat
                </span>
              </div>
            ))}
          </div>

          <div className="tks-footnote fade">
            <div className="tks-footnote-text">
              <span className="tks-footnote-icon">{tksIcons.info}</span>
              <p>Predikat &ldquo;Sehat&rdquo; menunjukkan bahwa rasio berada dalam batas aman sesuai ketentuan OJK.</p>
            </div>
            <svg className="tks-illustration" width="120" height="70" viewBox="0 0 120 70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M2 52C14 52 18 30 30 30C42 30 40 14 54 14" stroke="var(--gold)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="1 6" opacity=".6" />
              <circle cx="2" cy="52" r="2.5" fill="var(--gold)" opacity=".5" />
              <circle cx="30" cy="30" r="2.5" fill="var(--gold)" opacity=".5" />
              <rect x="46" y="44" width="10" height="20" rx="2" fill="var(--gold)" opacity=".35" />
              <rect x="60" y="34" width="10" height="30" rx="2" fill="var(--gold)" opacity=".55" />
              <rect x="74" y="20" width="10" height="44" rx="2" fill="var(--gold)" opacity=".8" />
              <path d="M98 8L116 15V32C116 45 108 55 98 60C88 55 80 45 80 32V15L98 8Z" fill="var(--gradient)" opacity=".92" />
              <path d="M91 34L96 39L106 27" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </section>

      {/* ================= CTA (full-bleed) ================= */}
      <div className="cta-banner-full">
        <div className="wrap cta-banner">
          <div className="cta-banner-text">
            <div className="kicker">Let&rsquo;s Work Together</div>
            <h2>Siap memulai proyek digitalisasi bersama kami?</h2>
            <p>Kami siap membantu mewujudkan kebutuhan sistem keuangan Anda menjadi solusi digital yang nyata.</p>
          </div>
          <div className="cta-banner-action">
            <span className="cta-banner-note">Konsultasi tanpa biaya</span>
            <Link href="/project-request" className="btn btn-primary">Project Request ↗</Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}