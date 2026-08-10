'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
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
  { icon: 'layers', label: 'Konsep', desc: '3-Tier Web Architecture' },
  { icon: 'server', label: 'Operating System', desc: 'Server: Linux Debian / CentOS · Client: Linux, Windows' },
  { icon: 'database', label: 'Database', desc: 'MySQL 5' },
  { icon: 'code', label: 'Development Tools', desc: 'Java Web, ZKoss Framework' },
  { icon: 'cpu', label: 'Hardware', desc: 'Server HP Proliant DL120 G9 · Client Pentium Core2Duo, RAM 4GB · Jaringan LAN & Internet FO, VPN over Internet' },
] as const;

const TECH_ICONS: Record<string, ReactNode> = {
  layers: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="m3 13 9 5 9-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  server: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="4" width="18" height="7" rx="1.6" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3" y="13" width="18" height="7" rx="1.6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="7" cy="7.5" r="1" fill="currentColor" />
      <circle cx="7" cy="16.5" r="1" fill="currentColor" />
    </svg>
  ),
  database: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="5.5" rx="8" ry="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 5.5V18c0 1.66 3.58 3 8 3s8-1.34 8-3V5.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  code: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="m9 8-5 4 5 4M15 8l5 4-5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  cpu: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="12" height="12" rx="1.6" stroke="currentColor" strokeWidth="1.8" />
      <rect x="9.5" y="9.5" width="5" height="5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 3v2.5M15 3v2.5M9 18.5V21M15 18.5V21M3 9h2.5M3 15h2.5M18.5 9H21M18.5 15H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
};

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
  const [showAllProduk, setShowAllProduk] = useState(false);
  const produkTampil = showAllProduk ? produk : produk.slice(0, 2);

  const techTrackRef = useRef<HTMLDivElement>(null);
  const scrollTech = (dir: number) => {
    const el = techTrackRef.current;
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
            <p className="lede">
              BISITEL adalah platform core banking end-to-end yang membantu BPR, koperasi
              simpan pinjam, dan lembaga keuangan mikro dalam proses digitalisasi transaksi
              finansial — dari teller hingga pelaporan OJK.
            </p>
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

    <div className="section-head fade">
      <div className="kicker">Tentang Kami</div>
      <h2 className="section-title">Siapa BISITEL?</h2>
    </div>

    <div className="about-layout">

      {/* KIRI */}
      <div className="about-intro">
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

        <dl className="about-facts">
          <div>
            <dt>Didirikan</dt>
            <dd>Februari 2015</dd>
          </div>

          <div>
            <dt>Fokus Layanan</dt>
            <dd>BPR, Koperasi Simpan Pinjam &amp; LKM</dd>
          </div>

          <div>
            <dt>Cakupan</dt>
            <dd>Core banking hingga pelaporan regulasi OJK</dd>
          </div>

          <div>
            <dt>Status</dt>
            <dd>Terdaftar sebagai Vendor Aplikasi OJK</dd>
          </div>
        </dl>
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

          <div className="fade">
            <div className="grid grid-2">
              {produkTampil.map((item, i) => (
                <div className="card" key={item[0]}>
                  <span className="card-idx">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item[0]}</h3>
                  <p>{item[1]}</p>
                </div>
              ))}
            </div>
          </div>

          {produk.length > 2 && (
            <div className="show-more-wrap fade">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setShowAllProduk((v) => !v)}
              >
                {showAllProduk ? 'Tampilkan Lebih Sedikit' : 'Pelajari Selanjutnya'}
              </button>
            </div>
          )}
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
          </div>

          <div className="spec-carousel fade">
            <button
              type="button"
              className="spec-nav spec-nav-prev"
              onClick={() => scrollTech(-1)}
              aria-label="Sebelumnya"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="spec-track" ref={techTrackRef}>
              {arsitektur.map((item, i) => (
                <div className="spec-card" key={item.label}>
                  <span className="spec-card-index">{String(i + 1).padStart(2, '0')}</span>
                  <div className="spec-card-icon">{TECH_ICONS[item.icon]}</div>
                  <h3>{item.label}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="spec-nav spec-nav-next"
              onClick={() => scrollTech(1)}
              aria-label="Selanjutnya"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ================= KEUNGGULAN ================= */}
      <section id="keunggulan" className="bg-deep">
        <div className="wrap">
          <div className="section-head fade">
            <div className="kicker">Fitur Unggulan</div>
            <h2 className="section-title">Mobile Banking &amp; Collection</h2>
            <p className="section-desc">Transaksi & penagihan langsung dari smartphone, kapan saja dan di mana saja.</p>
          </div>

          <div className="keunggulan-layout fade">
            <div className="keunggulan-cards">
              <div className="card">
                <h3>Mobile Banking</h3>
                <ul>
                  <li>Transfer antar rekening &amp; antar bank</li>
                  <li>Cek saldo &amp; mutasi rekening real-time</li>
                  <li>Pembayaran &amp; pembelian (PPOB)</li>
                  <li>Riwayat transaksi lengkap</li>
                </ul>
              </div>
              <div className="card">
                <h3>Mobile Collection</h3>
                <ul>
                  <li>Penagihan pinjaman &amp; setoran lapangan</li>
                  <li>Pencarian data nasabah cepat</li>
                  <li>Cetak struk via printer bluetooth</li>
                  <li>Sinkronisasi otomatis ke server pusat</li>
                </ul>
              </div>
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
                <div className="lux-card-number">•••• •••• •••• 4821</div>
                <div className="lux-card-bottom">
                  <div>
                    <span className="lux-card-label">Cardholder</span>
                    <span className="lux-card-value">PT Biruni Kreasi</span>
                  </div>
                  <div>
                    <span className="lux-card-label">Valid</span>
                    <span className="lux-card-value">08/29</span>
                  </div>
                </div>
              </div>

              <div className="art-badge badge-shield">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="art-badge badge-lock">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TKS ================= */}
      <section id="tks">
        <div className="wrap">
          <div className="section-head fade">
            <div className="kicker">Kepatuhan &amp; Pelaporan</div>
            <h2 className="section-title">Tingkat Kesehatan (TKS) Otomatis</h2>
            <p className="section-desc">Contoh keluaran penilaian rasio kesehatan bank sesuai ketentuan OJK:</p>
          </div>
          <table className="fade">
            <tbody>
              <tr>
                <th>Faktor</th>
                <th>Rasio</th>
                <th>Nilai Acuan</th>
                <th>Nilai Ratio</th>
                <th>Predikat</th>
              </tr>
              <tr>
                <td>Permodalan</td>
                <td>CAR</td>
                <td>&ge; 12.0</td>
                <td>40,69</td>
                <td><span className="status-ok">Sehat</span></td>
              </tr>
              <tr>
                <td>Kualitas Aktiva</td>
                <td>KAP</td>
                <td>&le; 10.35</td>
                <td>7,66</td>
                <td><span className="status-ok">Sehat</span></td>
              </tr>
              <tr>
                <td>Rentabilitas</td>
                <td>ROA</td>
                <td>&ge; 1.215</td>
                <td>3,43</td>
                <td><span className="status-ok">Sehat</span></td>
              </tr>
              <tr>
                <td>Likuiditas</td>
                <td>LDR</td>
                <td>&le; 94.75</td>
                <td>72,92</td>
                <td><span className="status-ok">Sehat</span></td>
              </tr>
            </tbody>
          </table>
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