"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { translations } from '@/lib/i18n';

export default function ContactPage() {
  const { language } = useLanguage();
  const content = translations[language];
  const [form, setForm] = useState({ name: '', mobile: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (response.ok) setSubmitted(true);
  }

  return (
    <div className="space-y-8 py-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{content.nav.contact}</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{content.contactTitle}</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">Reach out for commodity purchase, market guidance, or farmer support.</p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Business address</CardTitle>
              <CardDescription>Nigam Mandi, India</CardDescription>
            </CardHeader>
            <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-brand-700" /> Nigam Mandi, India</div>
              <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-brand-700" /> +91-9936517092</div>
              <div className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-brand-700" /> +91-8953318966</div>
              <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-brand-700" /> info@sarjitrading.com</div>
            </div>
          </Card>

          <Card>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.405949741124!2d77.594566!3d12.971599!2m3!1f0!2f0!3f0!3m2!1m1!2s0x0%3A0x0!5e0!3m2!1s en!2sin!4v1710848331344!5m2!1sen!2sin"
              className="h-60 w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            />
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Send us a message</CardTitle>
            <CardDescription>We'll respond with support for the commodity you want to trade.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="Mobile" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
            <Input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <textarea className="min-h-32 w-full rounded-2xl border border-brand-100 bg-white/80 p-4 text-sm shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-zinc-800 dark:bg-zinc-950" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Your message" />
            <Button type="submit" className="w-full">Send Message</Button>
            {submitted ? <p className="text-sm text-brand-700">Thank you. Your message has been received.</p> : null}
          </form>
        </Card>
      </div>
    </div>
  );
}
