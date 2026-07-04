"use client";

import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, TicketCheck, Truck, Wallet } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { translations } from '@/lib/i18n';

const services = [
  { title: 'Commodity Purchase', description: 'Buying grains, pulses, and other agricultural produce directly from farmers.', icon: Leaf },
  { title: 'Commission Agent', description: 'Reliable market representation on your behalf at Nigam Mandi.', icon: ShieldCheck },
  { title: 'Farmer Support', description: 'Guidance on pricing, transport, and fair dealing for every transaction.', icon: TicketCheck },
  { title: 'Market Guidance', description: 'Daily insights for choosing the right time and place to sell.', icon: Wallet },
  { title: 'Fast Payment', description: 'Prompt settlement with clear communication throughout the process.', icon: Wallet },
  { title: 'Transport Assistance', description: 'Coordinated logistics support to make trade smoother.', icon: Truck },
];

export default function ServicesPage() {
  const { language } = useLanguage();
  const content = translations[language];

  return (
    <div className="space-y-8 py-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{content.nav.services}</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{content.servicesTitle}</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">Our services are built to support farmers, wholesalers and traders with dependable trading assistance.</p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.title}>
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
