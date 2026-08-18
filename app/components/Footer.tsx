'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="kontak">
      {/* ============ CTA: Siap memulai proyek digitalisasi ============ */}
      <div className="wrap cta-banner cta-banner-with-visual">
        <div className="cta-banner-text">
          <span className="kicker">Let&apos;s Work Together</span>
          <h2>
            Siap memulai proyek <em>digitalisasi</em> bersama kami?
          </h2>
          <p>
            Kami siap membantu mewujudkan kebutuhan sistem keuangan Anda menjadi
            solusi digital yang nyata.
          </p>

          <div className="cta-banner-actions">
            <Link href="/project-request" className="btn btn-primary">
              Project Request
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>

            <a href="#produk" className="cta-play-link">
              <span className="cta-play-icon">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              Lihat Produk Kami
            </a>
          </div>
        </div>

        <div className="cta-banner-visual">
          <div className="cta-banner-glow" aria-hidden="true" />
          <img
            src="/images/dashboard-laptop.png"
            alt="BISITEL Dashboard preview"
            className="cta-laptop-img"
          />
        </div>
      </div>

      {/* ============ Footer links ============ */}
      <div className="wrap foot-grid">
        <div>
          <img src="/images/imageremov.png" alt="BISITEL" style={{ height: 42, width: 'auto' }} />
          <p style={{ marginTop: 18, maxWidth: '32ch' }}>
            PT. Biruni Kreasi Teknologi Penyedia platform microbanking end to end untuk BPR, koperasi, dan lembaga keuangan mikro.
          </p>
        </div>

        <div>
          <h4>Hubungi Kami</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li>
              Graha Biruni Pondok Hijau Permai Jl. Kenanga Utara 1 Blok G2/22 - Bekasi Timur
            </li>
            <li style={{ marginTop: 14 }}>
             <a href="tel:081212761988">+62 812-1276-1988</a>
            </li>
            <li style={{ marginTop: 6 }}>
             <a href="mailto:support@bisitel.com">support@bisitel.com</a>
            </li>
            <li style={{ marginTop: 6 }}>
              <a href="https://www.bisitel.com" target="_blank" rel="noopener noreferrer">
                www.bisitel.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Tautan Cepat</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li><Link href="/#tentang">About Us</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#produk">Product</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#arsitektur">Technology</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#keunggulan">Advantages</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#kontak">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="wrap bottom-line">
        <span>© {new Date().getFullYear()} PT. Biruni Kreasi Teknologi. All rights reserved.</span>
        <span>Terdaftar sebagai Vendor Aplikasi — Otoritas Jasa Keuangan</span>
      </div>
    </footer>
  );
}