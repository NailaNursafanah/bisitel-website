'use client';

import { useEffect } from 'react';
import Navbar from './components/Navbar';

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

const arsitektur: [string, string][] = [
  ['Konsep', '3-Tier Web Architecture'],
  ['Operating System', 'Server: Linux Debian / CentOS &nbsp;·&nbsp; Client: Linux, Windows'],
  ['Database', 'MySQL 5'],
  ['Development Tools', 'Java Web, ZKoss Framework'],
  ['Hardware', 'Server: HP Proliant DL120 G9<br>Client: Pentium Core2Duo, RAM 4GB<br>Jaringan: LAN & Internet FO, VPN over Internet'],
];

const klien = [
  { nama: 'BPR Arthaguna Sejahtera', logo: 'PT BANK PERKEREDITAN RAKYAT BPR ARTHAGUNA SEJAHTERA.webp', scale: 2.2 },
  { nama: 'BPR Naribi Perkasa', logo: 'PT BANK PERKEREDITAN RAKYAT NARIBI PERKASA BANKNYA UMKM.png', scale: 1 },
  { nama: 'BPR Tata Karya Indonesia', logo: 'PT BANK PERKEREDITAN RAKYAT TATA KARYA INDONESIA.png', scale: 1 },
  { nama: 'BPR Bantoru Perintis', logo: 'PT BPR BANTORU PERINTIS.png'},
  { nama: 'BPR Varia Centralartha', logo: 'PT BPR VARIA CENTRALARTHA.webp'},
  { nama: 'Koperasi Lima Garuda', logo: 'KOPERASI 5 GARUDA.png'},
  { nama: 'BPR Karunia', logo: 'image13.jpeg'},
  { nama: 'BPR Karunia Kanaka', logo: 'image14.jpeg'},
  { nama: 'BPR Menaramas Mitra', logo: 'image15.png'},
  { nama: 'BPR Dana Karunia Sejahtera', logo: 'image17.png'},
  { nama: 'BPR Bekasi Binatanjung Makmur', logo: 'image16.png'},
  { nama: 'Danatama Syariah', logo: 'image18.jpeg' },
  { nama: 'Koperasi Kasih Karunia', logo: 'image20.png'},
  { nama: 'Koperasi Mahkota Artha Jaya', logo: 'image19.png'},
  { nama: 'Koperasi Citra Makmur Sejati', logo: 'image21.png'},
  { nama: 'Kossuma', logo: 'image23.png' },
  { nama: 'Koperasi Millenium Swadaya Utama', logo: 'image22.png'},
  { nama: 'Lima Ventura', logo: 'image24.png'},
  { nama: 'Onorus Mitra Selaras', logo: 'image26.png'},
];

const daftarKlien = [
  'BPR Tapeunadana',
  'BPR Rasyid',
  'BPR Prabu Mitra',
  'BPR Musi Artha Lestari',
  'BPR Sumber Artha Rahayu',
  'BPR Fajar Artha Makmur',
  'BPR Tri Dharma',
  'BPR Bumi Pendawa Cipanas',
  'BPR Mandiri Artha',
  'BPR Dharmawan Adiguna Lestari',
  'BPR Puspita Sari',
  'BPR Bahana Ekonomi Sentosa',
  'BPR Daya Artha',
  'BPR Serang',
  'BPR Muliatama Dananjaya',
  'Koperasi Manunggal Sejahtera',
  'Koperasi Danata',
  'Koperasi Mitra Artha Dana Mandiri',
  'KSP Sukses Artha Mandiri',
  'KSPPS Salimah',
  'KSPPS Berkah Madani',
  'KSPPS BUMI',
  'KSPPS Universitas Airlangga',
  'KSPPS Sahabat',
  'INKOSINA',
  'KSPPS Berkah Madani Gas Alam',
  'KSPPS Medika Surabaya',
  'Varia Interfinance',
  'Mashill International',
  'Intensif Multi Finance',
];

function inisial(nama: string) {
  return nama.replace(/^(BPR|Koperasi)\s+/i, '').slice(0, 2).toUpperCase();
}

export default function Home() {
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
            <div className="eyebrow">CORE BANKING PLATFORM</div>
            <h1>Microbanking System</h1>
            <p className="lede">
              BISITEL merupakan platform Core Banking End-to-End
              yang membantu BPR, koperasi simpan pinjam,
              dan lembaga keuangan mikro
              dalam proses digitalisasi transaksi finansial.
            </p>
            <div className="cta-row">
              <a href="#produk" className="btn btn-primary">Lihat Produk</a>
              <a href="#tentang" className="btn btn-outline">Pelajari Lebih Lanjut</a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TENTANG ================= */}
      <section id="tentang" className="bg-alt fade">
        <div className="wrap">
          <div className="grid grid-2">
            <div>
              <div className="kicker">Tentang Kami</div>
              <h2 className="section-title" style={{ marginBottom: 20 }}>PT. Biruni Kreasi Teknologi</h2>
              <p className="section-desc" style={{ maxWidth: 'none' }}>
                PT. Biruni Kreasi Teknologi adalah perusahaan Information and Communication Technology (ICT)
                yang berdiri sejak Februari 2015, digagas oleh para praktisi berpengalaman di bidangnya.
                Kami menyediakan solusi teknologi perbankan yang terintegrasi bagi BPR, koperasi simpan pinjam,
                dan lembaga keuangan mikro — dengan profesionalisme, integritas, dan prinsip kemitraan sebagai
                landasan utama setiap layanan yang kami berikan.
              </p>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: 10 }}>Visi</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
                Menjadi perusahaan penyedia jasa IT yang terdepan dan terpercaya dalam pengembangan
                teknologi informasi, dengan selalu memberikan solusi inovatif bagi setiap mitra.
              </p>
              <h3 style={{ marginBottom: 10 }}>Misi</h3>
              <ul style={{ color: 'var(--ink-soft)', fontSize: 14, lineHeight: 1.7, margin: 0, paddingLeft: 18 }}>
                <li>Berorientasi kemitraan dengan semangat dan budaya profesional</li>
                <li>Inovasi berkesinambungan yang efektif dan efisien dalam penanganan solusi</li>
                <li>Mengakomodasi potensi SDM dan mengembangkan peluang bisnis di bidang teknologi informasi</li>
              </ul>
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
          <div className="grid grid-3 fade">
            {produk.map((item, i) => (
              <div className="card" key={item[0]}>
                <div className="card-idx">{String(i + 1).padStart(2, '0')}</div>
                <h3>{item[0]}</h3>
                <p>{item[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ARSITEKTUR ================= */}
      <section id="arsitektur" className="bg-alt">
        <div className="wrap">
          <div className="section-head fade">
            <div className="kicker">Technology</div>
            <h2 className="section-title">Arsitektur Sistem</h2>
          </div>
          <table className="fade">
            <tbody>
              {arsitektur.map((row) => (
                <tr key={row[0]}>
                  <th style={{ width: 200 }}>{row[0]}</th>
                  <td dangerouslySetInnerHTML={{ __html: row[1] }} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

   {/* ================= KEUNGGULAN ================= */}
      <section id="keunggulan" className="bg-dark">
        <div className="wrap">
          <div className="keunggulan-layout">
            <div className="keunggulan-text fade">
              <div className="kicker">Fitur Unggulan</div>
              <h2 className="section-title" style={{ textAlign: 'left' }}>Mobile Banking &amp; Collection</h2>
              <p className="section-desc" style={{ textAlign: 'left', margin: '0 0 28px' }}>
                Transaksi &amp; penagihan langsung dari smartphone, kapan saja dan di mana saja.
              </p>

              <div className="feature-block">
                <h3>Mobile Banking</h3>
                <ul>
                  <li>Transfer antar rekening &amp; antar bank</li>
                  <li>Cek saldo &amp; mutasi rekening real-time</li>
                  <li>Pembayaran &amp; pembelian (PPOB)</li>
                  <li>Riwayat transaksi lengkap</li>
                </ul>
              </div>

              <div className="feature-block">
                <h3>Mobile Collection</h3>
                <ul>
                  <li>Penagihan pinjaman &amp; setoran lapangan</li>
                  <li>Pencarian data nasabah cepat</li>
                  <li>Cetak struk via printer bluetooth</li>
                  <li>Sinkronisasi otomatis ke server pusat</li>
                </ul>
              </div>
            </div>

            <div className="keunggulan-visual fade">
              <div className="phone-glow" />

              <div className="phone-mock phone-mock-back">
                <div className="phone-screen">
                  <div className="code-topbar">
                    <span className="code-dot dot-red" />
                    <span className="code-dot dot-yellow" />
                    <span className="code-dot dot-green" />
                    <span className="code-filename">MobileCollection.tsx</span>
                  </div>
                  <pre className="code-body">
<span className="c-kw">import</span> <span className="c-var">React</span> <span className="c-kw">from</span> <span className="c-str">'react'</span>;{'\n'}
<span className="c-kw">import</span> {'{'} <span className="c-var">View</span>, <span className="c-var">Text</span> {'}'} <span className="c-kw">from</span> <span className="c-str">'react-native'</span>;{'\n\n'}
<span className="c-kw">const</span> <span className="c-fn">MobileCollection</span> = () =&gt; {'{'}{'\n'}
{'  '}<span className="c-kw">const</span> [<span className="c-var">data</span>, <span className="c-var">setData</span>] = <span className="c-fn">useState</span>([]);{'\n\n'}
{'  '}<span className="c-kw">const</span> <span className="c-fn">ambilNasabah</span> = <span className="c-kw">async</span> () =&gt; {'{'}{'\n'}
{'    '}<span className="c-kw">const</span> <span className="c-var">res</span> = <span className="c-kw">await</span> <span className="c-var">api</span>.<span className="c-fn">get</span>(<span className="c-str">'/nasabah'</span>);{'\n'}
{'    '}<span className="c-fn">setData</span>(<span className="c-var">res</span>.<span className="c-var">data</span>);{'\n'}
{'  '}{'}'};{'\n'}
{'}'};
                  </pre>
                </div>
              </div>

              <div className="phone-mock phone-mock-front">
                <div className="phone-screen">
                  <div className="code-topbar">
                    <span className="code-dot dot-red" />
                    <span className="code-dot dot-yellow" />
                    <span className="code-dot dot-green" />
                    <span className="code-filename">MobileBanking.tsx</span>
                  </div>
                  <pre className="code-body">
<span className="c-kw">const</span> <span className="c-fn">MobileBanking</span> = () =&gt; {'{'}{'\n'}
{'  '}<span className="c-kw">const</span> [<span className="c-var">saldo</span>, <span className="c-var">setSaldo</span>] = <span className="c-fn">useState</span>(0);{'\n\n'}
{'  '}<span className="c-fn">useEffect</span>(() =&gt; {'{'}{'\n'}
{'    '}<span className="c-fn">ambilSaldo</span>();{'\n'}
{'  '}{'}'}, []);{'\n\n'}
{'  '}<span className="c-kw">return</span> ({'\n'}
{'    '}&lt;<span className="c-tag">View</span>&gt;{'\n'}
{'      '}&lt;<span className="c-tag">Text</span>&gt;<span className="c-str">Saldo Anda</span>&lt;/<span className="c-tag">Text</span>&gt;{'\n'}
{'      '}&lt;<span className="c-tag">Text</span>&gt;{'{'}<span className="c-var">saldo</span>{'}'}&lt;/<span className="c-tag">Text</span>&gt;{'\n'}
{'    '}&lt;/<span className="c-tag">View</span>&gt;{'\n'}
{'  '});{'\n'}
{'}'};
                  </pre>
                </div>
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

      {/* ================= KLIEN ================= */}
      <section id="klien" className="bg-alt">
        <div className="wrap">
          <div className="section-head fade">
            <div className="kicker">Dipercaya Oleh</div>
            <h2 className="section-title">MITRA BISITEL</h2>
            <p className="section-desc">Sebagian BPR dan koperasi yang menjalankan operasionalnya di atas BISITEL.</p>
          </div>

          <div className="grid grid-4 fade">
            {klien.map((item) => (
              <div className="client-card" key={item.nama}>
                <img
                  src={`/images/klien/${item.logo}`}
                  alt={item.nama}
                  style={{ '--logo-scale': item.scale } as React.CSSProperties}
                  onError={(e) => {
                    const img = e.currentTarget;
                    img.style.visibility = 'hidden';
                    img.replaceWith(
                      Object.assign(document.createElement('div'), {
                        textContent: inisial(item.nama),
                        style: 'font-family:"Fraunces",serif;font-size:22px;font-weight:600;color:var(--ink-soft);',
                      })
                    );
                  }}
                />
                <div className="client-overlay">{item.nama}</div>
              </div>
            ))}
          </div>

          <div className="card fade" style={{ marginTop: 32, padding: 28 }}>
            <h3 style={{ marginBottom: 14 }}>Daftar Perusahaan Pengguna BISITEL</h3>
            <div className="roster">
              {daftarKlien.map((nama, i) => (
                <p key={nama}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  {nama}
                </p>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 36, marginTop: 26 }}>
            <div>
              <div style={{ fontFamily: "'Fraunces',serif", fontSize: '2.2rem', fontWeight: 600 }}>6+</div>
              <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>Tahun Pengalaman</div>
            </div>
            <div>
              <div style={{ fontFamily: "'Fraunces',serif", fontSize: '2.2rem', fontWeight: 600 }}>60+</div>
              <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>Perusahaan Pengguna</div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer id="kontak">
        <div className="wrap foot-grid">
          <div>
            <img src="/images/imageremov.png" alt="BISITEL" style={{ height: 100, width: 'auto' }} />
            <p>
              PT. Biruni Kreasi Teknologi Penyedia platform microbanking end to end untuk BPR, koperasi, dan
              lembaga keuangan mikro.
            </p>
          </div>
          <div>
            <h4>Hubungi Kami</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li>Graha Biruni Pondok Hijau Permai Jl. Kenanga Utara 1 Blok G2/22 - Bekasi Timur</li>
              <li style={{ marginTop: 6 }}>Telp. 0812-1276-1988</li>
              <li style={{ marginTop: 6 }}>Email: <a href="mailto:support@bisitel.com">support@bisitel.com</a></li>
              <li style={{ marginTop: 6 }}><a href="https://www.bisitel.com">www.bisitel.com</a></li>
            </ul>
          </div>
          <div>
            <h4>Tautan Cepat</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li><a href="#tentang">About Us</a></li>
              <li style={{ marginTop: 6 }}><a href="#produk">Product</a></li>
              <li style={{ marginTop: 6 }}><a href="#arsitektur">Technology</a></li>
              <li style={{ marginTop: 6 }}><a href="#keunggulan">Keunggulan</a></li>
              <li style={{ marginTop: 6 }}><a href="#klien">Client</a></li>
            </ul>
          </div>
        </div>
        <div className="wrap bottom-line">
          <span>© {new Date().getFullYear()} PT. Biruni Kreasi Teknologi. All rights reserved.</span>
          <span>Terdaftar sebagai Vendor Aplikasi — Otoritas Jasa Keuangan</span>
        </div>
      </footer>
    </>
  );
}