    'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, FileText, LogOut } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const menu = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Project Request', href: '/admin/project-request', icon: FileText },
  ];

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <aside className="sidebar">
    <div className="sidebar-logo">
    <img src="/images/imageremov.png" alt="BISITEL" className="sidebar-logo-img" />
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