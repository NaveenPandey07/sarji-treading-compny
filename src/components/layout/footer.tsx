"use client";

import Link from 'next/link';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/i18n';

export function Footer() {
  const { language } = useLanguage();
  const content = translations[language];

  return (
    <footer className="border-t border-white/60 bg-white/80 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-lg font-semibold text-brand-700 dark:text-brand-400">{content.siteName}</p>
          <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">{content.footerText}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-zinc-600 dark:text-zinc-400">
          <Link href="/about" className="hover:text-brand-700">{content.nav.about}</Link>
          <Link href="/products" className="hover:text-brand-700">{content.nav.products}</Link>
          <Link href="/contact" className="hover:text-brand-700">{content.nav.contact}</Link>
        </div>
      </div>
    </footer>
  );
}
