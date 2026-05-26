'use client';

import { useEffect, useState } from 'react';
import App from '../../src/App';

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-stone-400 font-sans text-sm animate-pulse">
          Loading Admin Dashboard...
        </div>
      </div>
    );
  }

  return <App initialTab="admin-blog" />;
}
