"use client";

import { useEffect, useState } from 'react';
import { LanguageProvider } from '@/context/language-context';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(46,125,50,0.2),_transparent_40%),linear-gradient(135deg,_#f7fbf5_0%,_#ecf8e8_100%)] text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-50">
        <Header />
        <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8">{children}</main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
