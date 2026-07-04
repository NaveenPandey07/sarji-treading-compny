"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { translations } from '@/lib/i18n';

export default function ProductsPage() {
  const { language } = useLanguage();
  const content = translations[language];
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/products');
      setProducts(await response.json());
    }
    load();
  }, []);

  return (
    <div className="space-y-8 py-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{content.nav.products}</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">Premium agricultural commodities</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">Explore the major agricultural produce handled by Sarji Trading Company.</p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden p-0">
            <img src={product.image} alt={product.productName} className="h-48 w-full object-cover" />
            <div className="p-5">
              <CardHeader className="p-0">
                <CardTitle>{product.productName}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
              </CardHeader>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-semibold text-brand-700">₹{product.todayPrice}/{product.unit}</span>
                <Link href="/contact">
                  <Button size="sm">Inquiry</Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
