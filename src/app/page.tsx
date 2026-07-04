"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, Truck, Wallet } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { translations } from '@/lib/i18n';

const services = [
  { title: 'Commodity Purchase', icon: Leaf },
  { title: 'Commission Agent', icon: ShieldCheck },
  { title: 'Fast Payment', icon: Wallet },
  { title: 'Transport Assistance', icon: Truck },
];

export default function HomePage() {
  const { language } = useLanguage();
  const content = translations[language];
  const [products, setProducts] = useState<any[]>([]);
  const [rates, setRates] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const [productsRes, ratesRes] = await Promise.all([fetch('/api/products'), fetch('/api/market-rates')]);
      setProducts(await productsRes.json());
      setRates(await ratesRes.json());
    }
    load();
  }, []);

  return (
    <div className="space-y-16 py-6">
      <section className="grid gap-8 rounded-[2rem] border border-white/50 bg-white/70 p-8 shadow-soft backdrop-blur-xl lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Badge>{content.location}</Badge>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{content.siteName}</h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400">{content.heroTitle}</p>
          </div>
          <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">{content.heroSubtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/rates">
              <Button>
                {content.viewRates} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">{content.contactUs}</Button>
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-900 p-8 text-white">
          <p className="text-sm uppercase tracking-[0.3em]">Trusted since 2005</p>
          <h2 className="mt-4 text-3xl font-semibold">Buying & selling agricultural produce with confidence.</h2>
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4">Fair prices for farmers and traders</div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4">Transparent commission and fast payment cycles</div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4">Support for every stage of the trade</div>
          </div>
        </motion.div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>{content.aboutTitle}</CardTitle>
            <CardDescription>{content.aboutBody}</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{content.servicesTitle}</CardTitle>
            <CardDescription>Reliable support for every farmer, trader and bulk buyer.</CardDescription>
          </CardHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
                  <Icon className="mb-3 h-5 w-5 text-brand-700" />
                  <p className="font-semibold">{service.title}</p>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{content.productTitle}</p>
            <h2 className="text-2xl font-semibold">Featured commodities</h2>
          </div>
          <Link href="/products" className="text-sm font-medium text-brand-700">View all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <Card key={product.id} className="overflow-hidden p-0">
              <img src={product.image} alt={product.productName} className="h-44 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-semibold">{product.productName}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{product.description}</p>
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
      </section>

      <section>
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{content.marketTitle}</p>
          <h2 className="text-2xl font-semibold">Live market snapshot</h2>
        </div>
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
                {rates.slice(0, 6).map((rate) => (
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
      </section>
    </div>
  );
}
