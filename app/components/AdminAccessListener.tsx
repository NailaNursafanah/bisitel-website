'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminAccessListener() {
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Kombinasi rahasia: Ctrl + Alt + A
      if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'a') {
        router.push('/admin/login');
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);

  return null; // komponen ini nggak nampilin apa-apa di layar
}