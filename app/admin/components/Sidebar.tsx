'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, FileText, CalendarCheck, LogOut } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const menu = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Kelola Project', href: '/admin/project-request', icon: FileText },
    { label: 'Detail Meeting', href: '/admin/detail-meeting', icon: CalendarCheck },
  ];

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-waves" aria-hidden="true">
        <svg viewBox="0 0 400 900" preserveAspectRatio="xMidYMid slice">
          <path d="M-20,120 C60,60 140,160 220,110 C300,60 360,140 420,90"
            stroke="#60a5fa" strokeWidth="1.4" fill="none" opacity="0.3" />
          <path d="M-20,260 C70,340 150,200 230,280 C310,350 370,240 420,300"
            stroke="#3b82f6" strokeWidth="1.1" fill="none" opacity="0.24" />
          <path d="M-20,480 C60,420 150,540 230,470 C310,410 370,500 420,450"
            stroke="#93c5fd" strokeWidth="0.9" fill="none" opacity="0.2" />
          <path d="M-20,650 C70,600 140,700 220,640 C300,580 370,660 420,620"
            stroke="#60a5fa" strokeWidth="1.2" fill="none" opacity="0.16" />

          <circle cx="70" cy="140" r="2" fill="#facc15" opacity="0.6" />
          <circle cx="180" cy="95" r="1.4" fill="#93c5fd" opacity="0.5" />
          <circle cx="260" cy="290" r="1.8" fill="#60a5fa" opacity="0.55" />
          <circle cx="110" cy="310" r="1.3" fill="#facc15" opacity="0.4" />
          <circle cx="320" cy="470" r="2" fill="#93c5fd" opacity="0.45" />
          <circle cx="150" cy="500" r="1.4" fill="#3b82f6" opacity="0.5" />
          <circle cx="240" cy="640" r="1.6" fill="#facc15" opacity="0.4" />
          <circle cx="60" cy="670" r="1.3" fill="#93c5fd" opacity="0.5" />
        </svg>
      </div>

      <div className="sidebar-logo">
        <img src="/images/image2.png" alt="BISITEL" className="sidebar-logo-img" />
      </div>

      <ul className="sidebar-menu">
        {menu.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link href={item.href} className={active ? 'active' : ''}>
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
        <li>
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </li>
      </ul>

      <div className="sidebar-footer">
        © 2026 PT. Biruni Kreasi Teknologi
        <br />
        All rights reserved.
      </div>
    </aside>
  );
}