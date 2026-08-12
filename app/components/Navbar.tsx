'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type UserInfo = {
  id: number;
  name: string;
  email: string;
} | null;

const LINKS = [
  { href: '/#tentang', label: 'About Us' },
  { href: '/#produk', label: 'Product' },
  { href: '/#arsitektur', label: 'Technology' },
  { href: '/#keunggulan', label: 'Advantages' },
  { href: '/#kontak', label: 'Contact' },
];

export default function Navbar() {
  const [user, setUser] = useState<UserInfo>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user ?? null);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <nav>
      <div className="nav-inner">

        {/* LOGO */}
        <Link href="/" className="nav-brand">
          <img
            src="/images/imageremov.png"
            alt="BISITEL"
          />
        </Link>

        {/* MENU */}
        <div className="nav-links">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}

          {/* DASHBOARD */}
          {!loading && user && (
            <Link
              href="/dashboard"
              className="nav-dashboard"
            >
              Dashboard
            </Link>
          )}
        </div>

        {/* ACTIONS */}
        <div className="nav-actions">

          {/* USER SUDAH LOGIN */}
          {!loading && user && (
            <Link
              href="/dashboard"
              className="nav-user"
            >
              <span className="nav-user-dot" />
              <span>{user.name}</span>
            </Link>
          )}

          {/* USER BELUM LOGIN */}
          {!loading && !user && (
            <Link
              href="/login"
              className="btn btn-login btn-sm"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 20.5c1.5-3.6 4.6-5.5 8-5.5s6.5 1.9 8 5.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span>Login</span>
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
}