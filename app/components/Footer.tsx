'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="kontak">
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
              Telp. <a href="tel:081212761988">0812-1276-1988</a>
            </li>
            <li style={{ marginTop: 6 }}>
              Email: <a href="mailto:support@bisitel.com">support@bisitel.com</a>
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
            <li><Link href="/about">About Us</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#produk">Product</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#arsitektur">Technology</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#keunggulan">Keunggulan</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#klien">Client</Link></li>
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