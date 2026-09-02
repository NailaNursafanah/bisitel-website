'use client';

import Link from 'next/link';
import CtaProjectBanner from './CtaProjectBanner';

const keunggulanKami = [
  { label: 'Core Banking', href: '/#keunggulan-core-banking' },
  { label: 'Mobile Banking', href: '/#keunggulan-mobile-banking' },
  { label: 'Mobile Collection', href: '/#keunggulan-mobile-collection' },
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
      <CtaProjectBanner />

      {/* ============ Footer links — TIDAK DIUBAH ============ */}
      <div className="wrap foot-grid foot-grid-v2">
        <div>
          <img src="/images/image2.png" alt="BISITEL" style={{ height: 42, width: 'auto' }} />
          <p style={{ marginTop: 18, maxWidth: '32ch' }}>
            PT. Biruni Kreasi Teknologi penyedia platform core banking end-to-end untuk BPR, koperasi, dan lembaga keuangan mikro.
          </p>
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
                <a href={item.href}>
                  <span className="footer-link-chevron">›</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

                <div>
          <h4>Keunggulan Kami</h4>
          <ul className="footer-link-list">
            {keunggulanKami.map((item) => (
              <li key={item.label}>
                <a href={item.href}>
                  <span className="footer-link-chevron">›</span>
                  {item.label}
                </a>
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