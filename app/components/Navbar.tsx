'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

type UserInfo = {
  id: number;
  name: string;
  email: string;
} | null;

const ABOUT_LINKS = [
  { href: '/#tentang', label: 'About Us' },
  { href: '/#keunggulan', label: 'Advantages' },
  { href: '/#klien', label: 'Client' },
];

const LINKS = [
  { href: '/#produk', label: 'Product' },
  { href: '/#arsitektur', label: 'Technology' },
  { href: '/#kontak', label: 'Contact' },
];

export default function Navbar() {
  const [user, setUser] = useState<UserInfo>(null);
  const [loading, setLoading] = useState(true);
  const [aboutOpen, setAboutOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setAboutOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <nav>
      <div className="nav-inner">

        {/* LOGO */}
        <a href="/" className="nav-brand">
          <img src="/images/imageremov.png" alt="BISITEL" />
        </a>

        {/* MENU */}
        <div className="nav-links">
          {/* ABOUT DROPDOWN */}
          <div className="nav-dropdown" ref={aboutRef}>
            <button
              type="button"
              className="nav-dropdown-trigger"
              aria-expanded={aboutOpen}
              onClick={() => setAboutOpen((v) => !v)}
            >
              About
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`nav-dropdown-chevron${aboutOpen ? ' is-open' : ''}`}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {aboutOpen && (
              <div className="nav-dropdown-panel">
                <span className="nav-dropdown-label">About</span>
                <span className="nav-dropdown-underline" aria-hidden="true" />
                <div className="nav-dropdown-items">
                  {ABOUT_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setAboutOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}

          {/* DASHBOARD */}
          {!loading && user && (
            <Link href="/dashboard" className="nav-dashboard">
              Dashboard
            </Link>
          )}
        </div>

        {/* ACTIONS */}
        <div className="nav-actions">

          {/* USER SUDAH LOGIN */}
          {!loading && user && (
            <Link href="/dashboard" className="nav-user">
              <span className="nav-user-dot" />
              <span>{user.name}</span>
            </Link>
          )}

          {/* USER BELUM LOGIN */}
          {!loading && !user && (
            <Link href="/login" className="btn btn-login btn-sm">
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