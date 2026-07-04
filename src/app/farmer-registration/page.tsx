"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PhoneCall } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { translations } from '@/lib/i18n';

export default function FarmerRegistrationPage() {
  const { language } = useLanguage();
  const content = translations[language];
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="space-y-8 py-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{content.nav.register}</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{content.registrationTitle}</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">{content.registrationText}</p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
              <PhoneCall className="h-5 w-5" />
            </div>
            <CardTitle>Register your produce</CardTitle>
            <CardDescription>Share your crop details and our team will contact you for the best trading opportunity.</CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input placeholder="Farmer name" />
            <Input placeholder="Village" />
            <Input placeholder="Commodity" />
            <Input placeholder="Phone number" />
            <Input placeholder="Expected quantity" />
            <Button type="submit" className="w-full">Submit Registration</Button>
            {submitted ? <p className="text-sm text-brand-700">Thank you! We will contact you shortly.</p> : null}
          </form>
        </Card>
      </div>
    </div>
  );
}
