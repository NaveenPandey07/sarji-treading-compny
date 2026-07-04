"use client";

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Language } from '@/lib/i18n';

interface LanguageContextValue {
  language: Language;
  setLanguage: (value: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const stored = window.localStorage.getItem('sarji-language') as Language | null;
    if (stored === 'en' || stored === 'hi') {
      setLanguageState(stored);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('sarji-language', language);
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage: setLanguageState }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
