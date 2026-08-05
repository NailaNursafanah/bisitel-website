  'use client';

  import { useEffect, useState } from 'react';
  import Link from 'next/link';
  import ThemeToggle from './ThemeToggle';

  type UserInfo = { id: number; name: string; email: string } | null;

  export default function Navbar() {
    const [user, setUser] = useState<UserInfo>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      fetch('/api/auth/me')
        .then((res) => res.json())
        .then((data) => setUser(data.user))
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    }, []);

    return (
      <nav>
        <div className="nav-inner">
          <img
          src="/images/imageremov.png" alt="BISITEL" style={{ height: 60, width: 'auto' }}/>

          <div className="nav-links">
            <a href="/#tentang">About Us</a>
            <a href="/#produk">Product</a>
            <a href="/#arsitektur">Technology</a>
            <a href="/#keunggulan">Advantages</a>
            <a href="/#klien">Client</a>
            <a href="/project-request">Project</a>
            {!loading && user && <Link href="/dashboard">Dashboard</Link>}
          </div>

          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <ThemeToggle />
            <a href="/#kontak" className="btn btn-outline">Contact</a>
            {!loading && !user && (
              <Link href="/login" className="btn btn-outline">Login</Link>
            )}
            {!loading && user && (
              <span style={{ fontSize: 14, color: 'var(--ink)' }}>{user.name}</span>
            )}
          </div>
        </div>
      </nav>
    );
  }