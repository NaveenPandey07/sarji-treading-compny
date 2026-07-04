"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/language-context';
import { Card } from '@/components/ui/card';
import { translations } from '@/lib/i18n';

export default function GalleryPage() {
  const { language } = useLanguage();
  const content = translations[language];
  const [gallery, setGallery] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/gallery');
      setGallery(await response.json());
    }
    load();
  }, []);

  return (
    <div className="space-y-8 py-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{content.nav.gallery}</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{content.galleryTitle}</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">A visual snapshot of our mandi activity and trading support.</p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {gallery.map((item) => (
          <Card key={item.id} className="overflow-hidden p-0">
            <img src={item.image} alt={item.title} className="h-60 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{item.title}</h3>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
