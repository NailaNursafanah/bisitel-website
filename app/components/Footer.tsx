'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot-grid">
        <div>
          <img src="/images/imageremov.png" alt="BISITEL" style={{ height: 42, width: 'auto' }} />
          <p style={{ marginTop: 18, maxWidth: '32ch' }}>
            Platform core banking end-to-end untuk BPR, koperasi simpan pinjam, dan lembaga keuangan mikro.
          </p>
        </div>

        <div>
          <h4>Tautan Cepat</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li><Link href="/about">About Us</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#produk">Product</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#arsitektur">Technology</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#keunggulan">Advantages</Link></li>
            <li style={{ marginTop: 6 }}><Link href="/#klien">Client</Link></li>
          </ul>
        </div>

        <div>
          <h4>Kontak Singkat</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li>Bekasi Timur, Jawa Barat</li>
            <li style={{ marginTop: 6 }}>
              <a href="mailto:support@bisitel.com">support@bisitel.com</a>
            </li>
            <li style={{ marginTop: 6 }}><Link href="/contact">Selengkapnya →</Link></li>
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