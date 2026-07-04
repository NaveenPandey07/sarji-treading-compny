"use client";

import { motion } from 'framer-motion';
import { BadgeCheck, Banknote, Clock3, Handshake } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { translations } from '@/lib/i18n';

const pillars = [
  { title: 'Buying agricultural produce', icon: BadgeCheck },
  { title: 'Commission Agent', icon: Handshake },
  { title: 'Fair Price', icon: Banknote },
  { title: 'Fast Payment', icon: Clock3 },
];

export default function AboutPage() {
  const { language } = useLanguage();
  const content = translations[language];

  return (
    <div className="space-y-10 py-8">
      <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-white/60 bg-white/70 p-8 shadow-soft backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{content.aboutTitle}</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{content.siteName}</h1>
        <p className="mt-4 max-w-3xl text-lg text-zinc-600 dark:text-zinc-400">{content.aboutBody}</p>
      </motion.section>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <Card key={pillar.title}>
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle>{pillar.title}</CardTitle>
                <CardDescription>Trusted service for farmers and traders at Nigam Mandi.</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
