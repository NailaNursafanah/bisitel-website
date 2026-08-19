'use client';

import Link from 'next/link';

const produkKami = [
  { label: 'Core Banking', href: '/#produk' },
  { label: 'Mobile Banking', href: '/#produk' },
  { label: 'Mobile Collection', href: '/#produk' },
];

const tautanCepat = [
  { label: 'About Us', href: '/#tentang' },
  { label: 'Product', href: '/#produk' },
  { label: 'Technology', href: '/#arsitektur' },
  { label: 'Advantages', href: '/#keunggulan' },
  { label: 'Contact', href: '/#kontak' },
];

export default function Footer() {
  return (
    <footer id="kontak">
     {/* ============ CTA: Siap memulai proyek digitalisasi ============ */}
<div className="cta-banner-outer cta-banner-outer--project">
  <div className="wrap cta-banner-v2">
    <div className="cta-banner-text">
      <span className="kicker cta-kicker-v2">Let&apos;s Work Together</span>
      <h2>
        Siap memulai proyek digitalisasi <em>bersama kami?</em>
      </h2>
      <p>
        Kami siap membantu mewujudkan kebutuhan sistem keuangan Anda menjadi
        solusi digital yang nyata.
      </p>
    </div>

    <div className="cta-banner-cta-v2">
      <span className="cta-banner-cta-label">Konsultasi Tanpa Biaya</span>
      <Link href="/project-request" className="btn btn-cta-white">
        Project Bersama
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  </div>
</div>

      {/* ============ Footer links — TIDAK DIUBAH ============ */}
      <div className="wrap foot-grid foot-grid-v2">
        <div>
          <img src="/images/imageremov.png" alt="BISITEL" style={{ height: 42, width: 'auto' }} />
          <p style={{ marginTop: 18, maxWidth: '32ch' }}>
            PT. Biruni Kreasi Teknologi penyedia platform core banking end-to-end untuk BPR, koperasi, dan lembaga keuangan mikro.
          </p>

          <div className="footer-social">
            <a href="#" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.84v2.05h.05c.53-1 1.84-2.05 3.79-2.05 4.06 0 4.81 2.67 4.81 6.13V23h-4v-6.87c0-1.64-.03-3.75-2.29-3.75-2.29 0-2.64 1.79-2.64 3.63V23h-4V8z" />
              </svg>
            </a>
            <a href="#" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.5v-7l6.3 3.5-6.3 3.5z" />
              </svg>
            </a>
            <a href="mailto:support@bisitel.com" aria-label="Email">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 6l10 7 10-7" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4>Hubungi Kami</h4>
          <ul className="footer-info-list">
            <li>
              <svg className="footer-info-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>Graha Biruni Pondok Hijau Permai Jl. Kenanga Utara 1 Blok G2/22 - Bekasi Timur</span>
            </li>
            <li>
              <svg className="footer-info-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
              </svg>
              <a href="tel:081212761988">+62 812-1276-1988</a>
            </li>
            <li>
              <svg className="footer-info-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 6l10 7 10-7" />
              </svg>
              <a href="mailto:support@bisitel.com">support@bisitel.com</a>
            </li>
            <li>
              <svg className="footer-info-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.4 4 5.5 4 9s-1.5 6.6-4 9c-2.5-2.4-4-5.5-4-9s1.5-6.6 4-9Z" />
              </svg>
              <a href="https://www.bisitel.com" target="_blank" rel="noopener noreferrer">
                www.bisitel.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Tautan Cepat</h4>
          <ul className="footer-link-list">
            {tautanCepat.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>
                  <span className="footer-link-chevron">›</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Produk Kami</h4>
          <ul className="footer-link-list">
            {produkKami.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>
                  <span className="footer-link-chevron">›</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap bottom-line bottom-line-v2">
        <span>© {new Date().getFullYear()} PT. Biruni Kreasi Teknologi. All rights reserved.</span>
        <div className="bottom-line-right">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <span className="bottom-line-sep">|</span>
          <Link href="/terms-of-service">Terms of Service</Link>
          <span className="bottom-line-badge">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            Keamanan Terjamin
          </span>
        </div>
      </div>
    </footer>
  );
}