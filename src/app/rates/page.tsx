"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/language-context';
import { Card } from '@/components/ui/card';
import { translations } from '@/lib/i18n';

export default function RatesPage() {
  const { language } = useLanguage();
  const content = translations[language];
  const [rates, setRates] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/market-rates');
      setRates(await response.json());
    }
    load();
  }, []);

  return (
    <div className="space-y-8 py-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{content.nav.rates}</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{content.marketTitle}</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">Daily market updates for traders and farmers in Nigam Mandi.</p>
      </motion.div>

      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-zinc-500">
                <th className="px-4 py-3">Commodity</th>
                <th className="px-4 py-3">Rate</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {rates.map((rate) => (
                <tr key={rate.id} className="border-t border-zinc-200 dark:border-zinc-800">
                  <td className="px-4 py-3 font-medium">{rate.commodity}</td>
                  <td className="px-4 py-3">₹{rate.rate}</td>
                  <td className="px-4 py-3">{new Date(rate.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
