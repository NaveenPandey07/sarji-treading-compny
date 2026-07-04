"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { translations } from '@/lib/i18n';

const navLinks = [
  { href: '/', key: 'home' },
  { href: '/about', key: 'about' },
  { href: '/products', key: 'products' },
  { href: '/rates', key: 'rates' },
  { href: '/gallery', key: 'gallery' },
  { href: '/services', key: 'services' },
  { href: '/farmer-registration', key: 'register' },
  { href: '/contact', key: 'contact' },
  { href: '/admin/login', key: 'admin' },
] as const;

export function Header() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('sarji-theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const nextTheme = savedTheme === 'dark' || (!savedTheme && systemDark) ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    window.localStorage.setItem('sarji-theme', nextTheme);
  };

  const content = translations[language];

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-lg font-semibold text-white shadow-soft">S</div>
          <div>
            <p className="text-sm font-semibold text-brand-700 dark:text-brand-400">{content.siteName}</p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">{content.location}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn('rounded-full px-3 py-2 text-sm font-medium transition hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-zinc-800', pathname === item.href && 'bg-brand-600 text-white')}
            >
              {content.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}>
            {language === 'en' ? 'हि' : 'EN'}
          </Button>
          <Button variant="outline" size="sm" onClick={toggleTheme} className="px-3">
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button variant="default" size="sm" className="hidden md:inline-flex" onClick={() => setMobileOpen((prev) => !prev)}>
            <Menu className="mr-2 h-4 w-4" />
            Menu
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/60 bg-white/95 p-4 dark:border-zinc-800 dark:bg-zinc-950/95 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="rounded-2xl px-3 py-2 text-sm font-medium hover:bg-brand-50 dark:hover:bg-zinc-800">
                {content.nav[item.key]}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
