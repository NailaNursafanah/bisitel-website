'use client';

import HeroLogo3D from './components/HeroLogo3D';
import { useEffect, useRef, type ReactElement } from 'react';
import Link from 'next/link';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
const arsitektur = [
  { label: 'Konsep', desc: '3-Tier Web Architecture yang modular dan fleksibel untuk berbagai kebutuhan bisnis perbankan.', tag: 'Web Architecture', icon: 'layers' },
  { label: 'Operating System', desc: 'Server Linux (RHEL / CentOS / Ubuntu) dan Windows Server untuk performa dan stabilitas optimal.', tag: 'Linux, Windows', icon: 'server' },
  { label: 'Database', desc: 'MySQL 8 dengan performa tinggi, replikasi, dan keamanan data terjamin.', tag: 'MySQL 8', icon: 'database' },
  { label: 'Development Tools', desc: 'Java (JDK), J2EE Framework, Spring Framework, REST API, dan berbagai library modern untuk pengembangan cepat dan terstandar.', tag: 'Java, Spring, REST API', icon: 'code' },
  { label: 'Hardware', desc: 'Server HP ProLiant Gen10/Gen11, Client Premium (Core i7/i9), RAM 32GB+, Storage SSD RAID, Jaringan LAN & Internet FO, VPN over Internet.', tag: 'Enterprise Grade', icon: 'cpu' },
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

/* ================= ABOUT — icons & data baru ================= */
const aboutIcons: Record<string, ReactElement> = {
  eye: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  target: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  ),
  users: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 20c1-3.4 3.2-5 6-5s5 1.6 6 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16 4.8c1.4.4 2.4 1.6 2.4 3.2 0 1.6-1 2.8-2.4 3.2M18.5 15.3c2 .5 3.2 1.9 3.5 4.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  bulb: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 18h6M10 21h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 3a6.5 6.5 0 0 0-3.6 11.9c.6.4 1 1.1 1 1.9v.2h5.2v-.2c0-.8.4-1.5 1-1.9A6.5 6.5 0 0 0 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  bank: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 9.5 12 4l9 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 9.5v9.5M9 9.5v9.5M15 9.5v9.5M19.5 9.5v9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M2.5 19h19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  box: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.5 8 12 3.5 20.5 8 12 12.5 3.5 8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M3.5 8v8L12 20.5 20.5 16V8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 12.5V20.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  shieldCheck: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  arrow: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  heart: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 20s-7-4.35-9.5-9A5.5 5.5 0 0 1 12 6.5 5.5 5.5 0 0 1 21.5 11c-2.5 4.65-9.5 9-9.5 9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
};

/* ================= TECHNOLOGY — ikon fitur bawah ================= */
const techFeatureIcons: Record<string, ReactElement> = {
  shieldCheck: aboutIcons.shieldCheck,
  rocket: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2c3 2 5 6 5 10 0 2-1 4-2 5l-3 3-3-3c-1-1-2-3-2-5 0-4 2-8 5-10Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 16l-3 3M15 16l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  speed: keunggulanIcons.speed,
  cloud: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.1 9.1 4 4 0 0 0 7 18Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
};

const techFeatures = [
  { icon: 'shieldCheck', title: 'Keamanan Terjamin', desc: 'Multi layer security, enkripsi data, dan kontrol akses ketat.' },
  { icon: 'rocket', title: 'Skalabilitas Tinggi', desc: 'Infrastruktur modular yang mudah berkembang sesuai kebutuhan.' },
  { icon: 'speed', title: 'Performa Optimal', desc: 'Infrastruktur modern untuk performa sistem terbaik.' },
  { icon: 'cloud', title: 'High Availability', desc: 'Sistem andal, minim downtime, dan selalu tersedia.' },
] as const;

/* ================= PRODUK — icons & data ================= */
const produkIcons: Record<string, ReactElement> = {
  bank: aboutIcons.bank,
  mobile: keunggulanIcons.phone,
  code: techIcons.code,
  document: tksIcons.document,
  shieldCheck: aboutIcons.shieldCheck,
  cpu: techIcons.cpu,
  device: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="7.5" y="6" width="9" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="9" cy="16" r="1" fill="currentColor" />
      <circle cx="12" cy="16" r="1" fill="currentColor" />
      <circle cx="15" cy="16" r="1" fill="currentColor" />
    </svg>
  ),
  card: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="5.5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 9.5h18" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 14.5h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  globe: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 12h17M12 3.5c2.6 2.3 4 5.3 4 8.5s-1.4 6.2-4 8.5c-2.6-2.3-4-5.3-4-8.5s1.4-6.2 4-8.5Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  network: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="5" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="19" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.6 7.2 10.5 16.4M17.4 7.2 13.5 16.4M7 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  clock: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.5V12l3.2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const produkFeatureIcons: Record<string, ReactElement> = {
  shield: keunggulanIcons.shield,
  bolt: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 3 5 13.5h5.5L11 21l8-11.5h-5.5L13 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  bars: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="13" width="4" height="7" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <rect x="10" y="8" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <rect x="16" y="4" width="4" height="16" rx="1" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  headset: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 19v1a3 3 0 0 1-3 3h-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

const produk = [
  ['eMBare', 'Platform core banking end-to-end untuk BPR/S, koperasi simpan pinjam, dan lembaga keuangan mikro modular dan selalu update dengan regulasi terbaru', 'bank'],
  ['Payment Point', 'Solusi profit sharing untuk pembayaran & pembelian online: pulsa, listrik, tiket, asuransi, BPJS, hingga kredit motor', 'device'],
  ['Payment Collection', 'Penagihan & setoran tabungan door-to-door secara real time via HP Android dengan cetak struk bluetooth', 'card'],
  ['Mobile Banking', 'Transaksi keuangan langsung dari HP cek saldo, mutasi rekening, hingga pembayaran tagihan', 'mobile'],
  ['Custom Software', 'Pengembangan software yang disesuaikan dengan kebutuhan dan kondisi spesifik klien', 'code'],
  ['Internet Solution', 'Web design, portal, dan e-commerce sebagai media bisnis yang cepat, murah, dan mudah', 'globe'],
  ['LOS/FOS', 'Aplikasi analisa dan pengelolaan pinjaman agar proses pemberian kredit lebih tepat sasaran', 'document'],
  ['SLIK OJK', 'Integrasi pelaporan Sistem Layanan Informasi Keuangan sesuai ketentuan OJK', 'shieldCheck'],
  ['Hardware Solution', 'Pengadaan perangkat hardware sesuai kebutuhan operasional klien', 'cpu'],
  ['Instalasi Jaringan', 'Pengadaan dan pemasangan jaringan LAN/MAN/WAN sesuai kebutuhan klien', 'network'],
];

const produkFeatures = [
  { icon: 'shield', title: 'Aman & Terpercaya', desc: 'Sistem berlapis dengan standar keamanan perbankan.' },
  { icon: 'bolt', title: 'Terintegrasi', desc: 'Seluruh modul saling terhubung secara real-time.' },
  { icon: 'bars', title: 'Fleksibel & Skalabel', desc: 'Dapat disesuaikan dengan kebutuhan dan pertumbuhan bisnis Anda.' },
  { icon: 'headset', title: 'Support 24/7', desc: 'Tim profesional siap membantu kapan saja Anda butuh.' },
] as const;

/* ================= HERO — 4 kartu fitur di bawah (reuse ikon dari produkFeatureIcons) ================= */
const heroFeatures = [
  { icon: 'bolt', title: 'Terintegrasi', desc: 'Semua modul bisnis dalam satu platform terintegrasi.' },
  { icon: 'shield', title: 'Aman & Terpercaya', desc: 'Keamanan data berlapis dengan standar enterprise.' },
  { icon: 'bars', title: 'Fleksibel & Scalable', desc: 'Mudah disesuaikan dan siap tumbuh bersama bisnis Anda.' },
  { icon: 'headset', title: 'Support 24/7', desc: 'Tim profesional siap membantu kapan saja Anda butuh.' },
] as const;

const misiItems = [
  { icon: 'users', text: 'Berorientasi kemitraan dengan semangat dan budaya profesional' },
  { icon: 'bulb', text: 'Inovasi berkesinambungan yang efektif dan efisien dalam penanganan solusi' },
  { icon: 'target', text: 'Mengakomodasi potensi SDM dan mengembangkan peluang bisnis di bidang teknologi informasi' },
] as const;

const aboutStats = [
  { icon: 'bank', num: '2015', label: 'Tahun Berdiri', desc: 'Pengalaman lebih dari 9 tahun di industri perbankan' },
  { icon: 'users', num: '100+', label: 'Mitra Terpercaya', desc: 'BPR, Koperasi, dan Lembaga Keuangan Mikro' },
  { icon: 'box', num: '1M+', label: 'Transaksi per Hari', desc: 'Dipercaya untuk memproses jutaan transaksi setiap hari' },
  { icon: 'shieldCheck', num: '100%', label: 'Komitmen Kami', desc: 'Integritas, keamanan, dan kualitas adalah prioritas utama' },
] as const;

const clientStatIcons: Record<string, ReactElement> = {
  bank: aboutIcons.bank,
  shieldCheck: aboutIcons.shieldCheck,
  users: aboutIcons.users,
  trending: tksIcons.trending,
};

const clientStats = [
  { icon: 'bank', num: '100+', label: 'Institusi', desc: 'Telah menggunakan BISITEL' },
  { icon: 'shieldCheck', num: '9+', label: 'Tahun Pengalaman', desc: 'Melayani industri keuangan' },
  { icon: 'users', num: '1M+', label: 'Pengguna Aktif', desc: 'Di seluruh platform kami' },
  { icon: 'trending', num: '99.9%', label: 'Uptime System', desc: 'Andal & selalu tersedia' },
] as const;

/* ================= KEUNGGULAN — data card (Mobile Banking & Mobile Collection) ================= */
const keunggulanCards = [
  {
    num: '01',
    slug: 'core-banking',
    icon: 'bank',
    title: 'Core Banking',
    desc: 'Platform core banking end-to-end yang lengkap, andal, dan sesuai regulasi untuk mendukung seluruh operasional bank.',
    items: [
      'Pembukaan rekening',
      'Tabungan, Deposito & Kredit',
      'General Ledger & Akuntansi',
      'Manajemen SDM & Cabang',
      'Laporan keuangan & OJK',
    ],
    photo: '/images/produk/core-banking.png',
    photoAlt: 'Tampilan aplikasi Core Banking BISITEL',
  },
  {
    num: '02',
    slug: 'mobile-banking',
    icon: 'phone',
    title: 'Mobile Banking',
    desc: 'Transaksi keuangan langsung dari smartphone, kapan saja dan di mana saja.',
    items: [
      'Transfer antar rekening & antar bank',
      'Cek saldo & mutasi rekening real-time',
      'Pembayaran & pembelian (PPOB)',
      'Riwayat transaksi lengkap',
      'Notifikasi transaksi real-time',
      'Keamanan berlapis',
    ],
    photo: '/images/produk/mobile-banking.png',
    photoAlt: 'Tampilan aplikasi Mobile Banking BISITEL',
  },
  {
    num: '03',
    slug: 'mobile-collection',
    icon: 'clipboard',
    title: 'Mobile Collection',
    desc: 'Penagihan & collection langsung dari lapangan untuk efisiensi tim Anda.',
    items: [
      'Penagihan pinjaman & setoran lapangan',
      'Pencarian data nasabah cepat',
      'Cetak struk via printer bluetooth',
      'Sinkronisasi otomatis ke server pusat',
      'Monitoring & tracking real-time',
    ],
    photo: '/images/produk/mobile-collection.png',
    photoAlt: 'Struk pembayaran dan kartu Mobile Collection BISITEL',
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

function ClientLogo({ item }: { item: (typeof klien)[number] }) {
  return (
    <div className="client-card" title={item.nama}>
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
  );
}
function DecorativeVisual() {
  return (
    <div className="produk-head-visual" aria-hidden="true">
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="cubeGlow2" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#B9C7F2" stopOpacity=".55" />
            <stop offset="100%" stopColor="#B9C7F2" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* glow lembut di belakang */}
        <ellipse cx="200" cy="150" rx="180" ry="140" fill="url(#cubeGlow2)" />

        {/* orbit putus-putus */}
        <ellipse cx="200" cy="158" rx="140" ry="118" fill="none" stroke="#2C4A8C" strokeOpacity=".22" strokeWidth="1.4" strokeDasharray="3 7" />

        {/* garis penghubung ke tiap badge */}
        <path d="M200 150 L94 64" stroke="#2C4A8C" strokeOpacity=".3" strokeWidth="1.3" strokeDasharray="2 5" />
        <path d="M200 150 L306 64" stroke="#2C4A8C" strokeOpacity=".3" strokeWidth="1.3" strokeDasharray="2 5" />
        <path d="M200 150 L66 214" stroke="#2C4A8C" strokeOpacity=".3" strokeWidth="1.3" strokeDasharray="2 5" />
        <path d="M200 150 L334 214" stroke="#2C4A8C" strokeOpacity=".3" strokeWidth="1.3" strokeDasharray="2 5" />

        {/* platform bawah + shadow */}
        <ellipse cx="200" cy="222" rx="82" ry="14" fill="#2C4A8C" opacity=".10" />
        <rect x="140" y="192" width="120" height="30" rx="15" fill="#F4F6FC" stroke="#DCE2F2" strokeWidth="1.2" />

        {/* logo mengambang di tengah */}
        <g filter="url(#logoShadow)">
          <rect x="164" y="112" width="72" height="72" rx="20" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.4" />
          <rect x="184" y="132" width="14" height="14" rx="3" fill="#2C4A8C" />
          <rect x="202" y="132" width="14" height="14" rx="3" fill="#2C4A8C" />
          <rect x="184" y="150" width="14" height="14" rx="3" fill="#8C6A2F" />
          <rect x="202" y="150" width="14" height="14" rx="3" fill="#B8863E" />
        </g>

        {/* badge — bank (kiri atas) */}
        <g>
          <rect x="72" y="42" width="44" height="44" rx="12" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
          <path d="M85 68.5 h18 M87 68.5 v-9 M94 68.5 v-9 M101 68.5 v-9 M85 59.5 L94 52 L103 59.5" stroke="#2C4A8C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* badge — mobile (kanan atas) */}
        <g>
          <rect x="284" y="42" width="44" height="44" rx="12" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
          <rect x="298" y="51" width="16" height="26" rx="3" stroke="#2C4A8C" strokeWidth="1.6" />
          <line x1="304" y1="72" x2="308" y2="72" stroke="#2C4A8C" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        {/* badge — card (kiri bawah) */}
        <g>
          <rect x="44" y="192" width="44" height="44" rx="12" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
          <rect x="55" y="203" width="22" height="16" rx="2.5" stroke="#2C4A8C" strokeWidth="1.6" />
          <line x1="55" y1="209" x2="77" y2="209" stroke="#2C4A8C" strokeWidth="1.6" />
          <line x1="59" y1="215" x2="66" y2="215" stroke="#2C4A8C" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        {/* badge — clock (kanan bawah) */}
        <g>
          <rect x="312" y="192" width="44" height="44" rx="12" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
          <circle cx="334" cy="214" r="10.5" stroke="#2C4A8C" strokeWidth="1.6" />
          <path d="M334 208 v6.5 l4.5 3" stroke="#2C4A8C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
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
        <div className="wrap">
          <div className="hero-layout">
            <div className="hero-content fade">
              <div className="eyebrow">Core Banking Platform</div>
              <h1>Infrastruktur digital untuk <em>lembaga keuangan mikro</em> Indonesia</h1>
              <p className="hero-lede">
                Platform terintegrasi yang aman, andal, dan fleksibel untuk mendorong
                pertumbuhan bisnis keuangan mikro Anda.
              </p>

              <div className="cta-row">
                <a href="#produk" className="btn btn-primary">
                  Lihat Produk
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
                <Link href="/#tentang" className="btn btn-outline">
                  <span className="btn-play-icon">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  Pelajari Lebih Lanjut
                </Link>
              </div>
<div className="hero-trusted">
  <span className="hero-trusted-label">
    Dipercaya oleh lembaga keuangan terkemuka
  </span>

  <div className="hero-trusted-marquee">
    <div className="hero-trusted-track">
      {[
        'image13.jpeg',
        'image14.jpeg',
        'image15.png',
        'image16.png',
        'image17.png',
        'image18.jpeg',
        'image19.png',
        'image20.png',
        'image21.png',
        'image22.png',
        'image23.png',
        'image24.png',
        'image25.png',
        'image26.png',
        'KOPERASI 5 GARUDA.png',
        'PT BANK PERKEREDITAN RAKYAT BPR ARTHAGUNA SEJAHTERA.webp',
        'PT BANK PERKEREDITAN RAKYAT NARIBI PERKASA BANKNYA UMKM.png',
        'PT BANK PERKEREDITAN RAKYAT TATA KARYA INDONESIA.png',
        'PT BPR BANTORU PERINTIS.png',
        'PT BPR VARIA CENTRALARTHA.webp',
      ].map((logo, i) => (
        <div className="hero-trusted-logo" key={`${logo}-${i}`}>
          <img
            src={`/images/klien/${logo}`}
            alt="Partner BISITEL"
          />
        </div>
      ))}
    </div>
  </div>
</div>
            </div>

<div className="hero-visual fade" aria-hidden="true">
   <div className="hero-visual-glow" />
  <div className="hero-visual-frame">
  <HeroLogo3D />
  </div>
</div>
          </div>

          <div className="hero-features fade">
            {heroFeatures.map((f) => (
              <div className="hero-feature" key={f.title}>
                <div className="hero-feature-icon">{produkFeatureIcons[f.icon]}</div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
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
        <h2 className="section-title about-title">
          Tentang <span className="about-title-accent">BISITEL</span>
        </h2>
        <span className="about-underline" aria-hidden="true" />

        <p className="about-lede">
          <strong>BISITEL</strong> adalah platform core banking end-to-end
          yang dikembangkan oleh{' '}
          <strong>PT. Biruni Kreasi Teknologi</strong> — perusahaan
          Information and Communication Technology (ICT) yang berdiri sejak
          Februari 2015, digagas oleh para praktisi berpengalaman di bidang
          teknologi perbankan.
        </p>

        <div className="about-bg-panel">
          <p>
            Kami membantu BPR, koperasi simpan pinjam, dan lembaga keuangan
            mikro mendigitalisasi seluruh proses transaksi finansial — mulai
            dari operasional teller harian hingga pelaporan kepatuhan ke OJK
            — dengan profesionalisme, integritas, dan prinsip kemitraan
            sebagai landasan utama setiap layanan yang kami berikan.
          </p>
        </div>

        <Link href="/#kontak" className="btn btn-primary about-cta">
          Lebih Dekat dengan Kami
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* KANAN */}
      <div className="about-card-stack">

        <div className="about-card about-card-visi">
          <div className="about-card-icon-row">
            <span className="about-card-icon-circle">{aboutIcons.eye}</span>
            <span className="about-card-icon">Visi</span>
          </div>
          <p>
            Menjadi perusahaan penyedia jasa IT yang terdepan dan terpercaya
            dalam pengembangan teknologi informasi, dengan selalu memberikan
            solusi inovatif bagi setiap mitra.
          </p>
          <img
            src="/images/about-mountain.png"
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: '-10px',
              bottom: '-10px',
              width: '175px',
              height: '180px',
              opacity: 0.55,
              pointerEvents: 'none',
            }}
          />
        </div>

        <div className="about-card about-card-dark">
          <div className="about-card-icon-row">
            <span className="about-card-icon-circle about-card-icon-circle-dark">{aboutIcons.target}</span>
            <span className="about-card-icon">Misi</span>
          </div>
          <ul className="about-misi-list">
            {misiItems.map((item) => (
              <li key={item.text}>
                <span className="about-misi-icon">{aboutIcons[item.icon]}</span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>

    {/* STATS BAR */}
    <div className="about-stats-bar fade">
      {aboutStats.map((s) => (
        <div className="about-stat-item" key={s.label}>
          <span className="about-stat-icon">{aboutIcons[s.icon]}</span>
          <div>
            <div className="about-stat-num">{s.num}</div>
            <div className="about-stat-label">{s.label}</div>
            <div className="about-stat-desc">{s.desc}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ================= PRODUK ================= */}
      <section id="produk">
        <div className="wrap">
          <div className="section-head produk-head fade">
  <div className="produk-head-text">
    <div className="kicker">Layanan Kami</div>
    <h2 className="section-title">
      Produk <span className="produk-title-accent">Unggulan</span>
    </h2>
    <p className="section-desc">Modul aplikasi yang mendukung seluruh siklus operasional bank atau koperasi secara end-to-end.</p>
  </div>

 <div className="produk-head-visual" aria-hidden="true">
  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="cubeGlow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#B9C7F2" stopOpacity=".55" />
        <stop offset="100%" stopColor="#B9C7F2" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* glow */}
    <ellipse cx="200" cy="150" rx="180" ry="140" fill="url(#cubeGlow)" />

    {/* orbit */}
    <ellipse cx="200" cy="160" rx="185" ry="88" fill="none" stroke="#2C4A8C" strokeOpacity=".28" strokeWidth="1.4" strokeDasharray="3 7" />

    {/* platform shadow */}
    <ellipse cx="200" cy="222" rx="105" ry="18" fill="#2C4A8C" opacity=".10" />

    {/* platform */}
    <path d="M200 194 L300 220 L200 246 L100 220 Z" fill="#F4F6FC" stroke="#DCE2F2" strokeWidth="1.2" />

    {/* ===== cube top face (4 facets) ===== */}
    <path d="M200 60 L170 76 L200 92 L230 76 Z" fill="#D6DFFA" />
    <path d="M230 76 L260 92 L230 108 L200 92 Z" fill="#C3D0F7" />
    <path d="M170 76 L140 92 L170 108 L200 92 Z" fill="#C3D0F7" />
    <path d="M200 92 L230 108 L200 124 L170 108 Z" fill="#AFC0F2" />

    {/* ===== cube left face (4 facets) ===== */}
    <path d="M140 92 L170 108 L170 150 L140 134 Z" fill="#7E93DE" />
    <path d="M170 108 L200 124 L200 166 L170 150 Z" fill="#6A82D6" />
    <path d="M140 134 L170 150 L170 192 L140 176 Z" fill="#6A82D6" />
    <path d="M170 150 L200 166 L200 208 L170 192 Z" fill="#5872CC" />

    {/* ===== cube right face (4 facets) ===== */}
    <path d="M230 108 L260 92 L260 134 L230 150 Z" fill="#4C64BE" />
    <path d="M200 124 L230 108 L230 150 L200 166 Z" fill="#3E54AC" />
    <path d="M230 150 L260 134 L260 176 L230 192 Z" fill="#3E54AC" />
    <path d="M200 166 L230 150 L230 192 L200 208 Z" fill="#33469C" />

    {/* ===== badges ===== */}
    <g>
      <rect x="72" y="42" width="44" height="44" rx="12" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
      <path d="M85 68.5 h18 M87 68.5 v-9 M94 68.5 v-9 M101 68.5 v-9 M85 59.5 L94 52 L103 59.5" stroke="#2C4A8C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g>
      <rect x="288" y="42" width="44" height="44" rx="12" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
      <rect x="302" y="51" width="16" height="26" rx="3" stroke="#2C4A8C" strokeWidth="1.6" />
      <line x1="308" y1="72" x2="312" y2="72" stroke="#2C4A8C" strokeWidth="1.6" strokeLinecap="round" />
    </g>
    <g>
      <rect x="44" y="192" width="44" height="44" rx="12" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
      <rect x="55" y="203" width="22" height="16" rx="2.5" stroke="#2C4A8C" strokeWidth="1.6" />
      <line x1="55" y1="209" x2="77" y2="209" stroke="#2C4A8C" strokeWidth="1.6" />
      <line x1="59" y1="215" x2="66" y2="215" stroke="#2C4A8C" strokeWidth="1.6" strokeLinecap="round" />
    </g>
    <g>
      <rect x="316" y="192" width="44" height="44" rx="12" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
      <circle cx="338" cy="214" r="10.5" stroke="#2C4A8C" strokeWidth="1.6" />
      <path d="M338 208 v6.5 l4.5 3" stroke="#2C4A8C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
</div>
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
      <span className="spec-card-index">
  {String(i + 1).padStart(2, '0')}
  <span className="spec-card-index-rule" />
</span>
<span className="spec-card-icon-circle">{produkIcons[item[2]]}</span>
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

          <div className="produk-features fade">
            {produkFeatures.map((f) => (
              <div className="produk-feature" key={f.title}>
                <div className="produk-feature-icon">{produkFeatureIcons[f.icon]}</div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CLIENT / CUSTOMER ================= */}
      <section id="klien" className="bg-alt">
        <div className="wrap">
          <div className="client-head fade">
            <div className="client-head-text">
              <div className="kicker">Customer Kami</div>
              <h2 className="section-title">
                Dipercaya oleh Berbagai <span className="client-head-accent">Institusi</span>
              </h2>
              <p className="section-desc">
                BISITEL telah menjadi mitra terpercaya bagi berbagai bank, koperasi,
                dan lembaga keuangan di seluruh Indonesia dalam mendukung
                transformasi digital dan operasional mereka.
              </p>
            </div>

            <div className="client-stats-grid">
              {clientStats.map((s) => (
                <div className="client-stat-card" key={s.label}>
                  <span className="client-stat-icon">{clientStatIcons[s.icon]}</span>
                  <div className="client-stat-num">{s.num}</div>
                  <div className="client-stat-label">{s.label}</div>
                  <div className="client-stat-desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="client-marquee-panel fade">
            <p className="client-strip-label">Beberapa institusi yang telah mempercayai BISITEL</p>

            <div className="client-strip-rows">
              <div className="client-marquee">
                <div className="client-track">
                  {[...klien, ...klien].map((item, i) => (
                    <ClientLogo item={item} key={`row1-${item.nama}-${i}`} />
                  ))}
                </div>
              </div>

              <div className="client-marquee">
                <div className="client-track client-track-reverse">
                  {[...klien, ...klien].map((item, i) => (
                    <ClientLogo item={item} key={`row2-${item.nama}-${i}`} />
                  ))}
                </div>
              </div>
            </div>

            <div className="client-cta-bar">
              <div className="client-cta-bar-text">
                <span className="client-cta-bar-icon">{aboutIcons.heart}</span>
                <p>
                  Bergabunglah dengan institusi lainnya yang telah merasakan{' '}
                  <strong>manfaat solusi BISITEL.</strong>
                </p>
              </div>
              <a href="/#kontak" className="btn btn-primary">
                Hubungi Kami {aboutIcons.arrow}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGY ================= */}
      <section id="arsitektur" className="bg-alt">
        <div className="wrap">
          <div className="section-head tech-head fade">
            <div className="tech-head-text">
              <div className="kicker">Technology</div>
              <h2 className="section-title">Arsitektur Sistem</h2>
              <p className="section-desc">Dirancang dengan arsitektur modern dan skalabel untuk memastikan keandalan, keamanan, dan performa terbaik.</p>
            </div>
          </div>

          <div className="fade">
            <div className="tech-timeline">
              <div className="tech-timeline-line" aria-hidden="true" />
              {arsitektur.map((item, i) => (
                <div className="tech-timeline-item" key={item.label}>
                  <span className="tech-timeline-num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="tech-card">
                    <div className="tech-timeline-icon">{techIcons[item.icon]}</div>
                    <h3>{item.label}</h3>
                    <span className="tech-timeline-rule" aria-hidden="true" />
                    <p>{item.desc}</p>
                    <span className="tech-tag">{item.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="produk-features tech-features-strip fade">
  {techFeatures.map((f) => (
    <div className="produk-feature" key={f.title}>
      <div className="produk-feature-icon">{techFeatureIcons[f.icon]}</div>
      <div>
        <h4>{f.title}</h4>
        <p>{f.desc}</p>
      </div>
    </div>
  ))}
</div>
        </div>
      </section>

      {/* ================= KEUNGGULAN (card grid: Mobile Banking & Mobile Collection) ================= */}
      {/* ================= KEUNGGULAN (card grid: Mobile Banking & Mobile Collection) ================= */}
<section id="keunggulan" className="bg-alt">
  <div className="wrap">
    <div className="section-head produk-head fade">
      <div className="produk-head-text">
        <div className="kicker">Fitur Unggulan</div>
        <h2 className="section-title">Produk Unggulan</h2>
        <p className="section-desc">Transaksi & penagihan langsung dari smartphone, kapan saja dan di mana saja.</p>
      </div>
      <DecorativeVisual />
    </div>

    <div className="keunggulan-card-grid fade">
      {keunggulanCards.map((c) => (
  <div className="keunggulan-card" id={`keunggulan-${c.slug}`} key={c.num}>
          <div className="keunggulan-card-inner">
  <div className="keunggulan-card-text">
    <div className="keunggulan-card-badges">
      <span className="keunggulan-card-num">{c.num}</span>
      <span className="keunggulan-card-icon">{keunggulanIcons[c.icon]}</span>
    </div>

    <h3>{c.title}</h3>
    <p className="keunggulan-card-desc">{c.desc}</p>

    <ul className="keunggulan-card-checklist">
      {c.items.map((item) => (
        <li key={item}>
          <span className="keunggulan-check-icon">{keunggulanIcons.check}</span>
          {item}
        </li>
      ))}
    </ul>
  </div>

  <div className="keunggulan-card-photo">
    <img src={c.photo} alt={c.photoAlt} />
  </div>
</div>
        </div>
      ))}
    </div>

    <div className="produk-features fade">
      {produkFeatures.map((f) => (
        <div className="produk-feature" key={f.title}>
          <div className="produk-feature-icon">{produkFeatureIcons[f.icon]}</div>
          <div>
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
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

      <Footer />
    </>
  );
}