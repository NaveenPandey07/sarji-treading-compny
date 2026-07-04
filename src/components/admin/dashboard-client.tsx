"use client";

import { useEffect, useState } from 'react';
import { PlusCircle, TrendingUp, Images, Mail, ShoppingBag, UserRound } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface DashboardClientProps {
  initialCounts: {
    products: number;
    rates: number;
    gallery: number;
    messages: number;
    entries: number;
  };
}

export function DashboardClient({ initialCounts }: DashboardClientProps) {
  const [products, setProducts] = useState<any[]>([]);
  const [rates, setRates] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [entries, setEntries] = useState<any[]>([]);
  const [productForm, setProductForm] = useState({ productName: '', image: '', description: '', todayPrice: '', unit: '' });
  const [rateForm, setRateForm] = useState({ commodity: '', rate: '' });
  const [galleryForm, setGalleryForm] = useState({ image: '', title: '' });
  const [entryForm, setEntryForm] = useState({ farmerName: '', mobile: '', village: '', commodity: '', quantity: '', rate: '', total: '' });

  useEffect(() => {
    async function load() {
      const [productsRes, ratesRes, galleryRes, messagesRes, entriesRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/market-rates'),
        fetch('/api/gallery'),
        fetch('/api/contact'),
        fetch('/api/purchase-entries'),
      ]);
      setProducts(await productsRes.json());
      setRates(await ratesRes.json());
      setGallery(await galleryRes.json());
      setMessages(await messagesRes.json());
      setEntries(await entriesRes.json());
    }
    load();
  }, []);

  async function handleCreateProduct(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(productForm) });
    if (res.ok) {
      const created = await res.json();
      setProducts([created, ...products]);
      setProductForm({ productName: '', image: '', description: '', todayPrice: '', unit: '' });
    }
  }

  async function handleCreateRate(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/market-rates', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rateForm) });
    if (res.ok) {
      const created = await res.json();
      setRates([created, ...rates]);
      setRateForm({ commodity: '', rate: '' });
    }
  }

  async function handleCreateGallery(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/gallery', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(galleryForm) });
    if (res.ok) {
      const created = await res.json();
      setGallery([created, ...gallery]);
      setGalleryForm({ image: '', title: '' });
    }
  }

  async function handleCreateEntry(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/purchase-entries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...entryForm, total: String(Number(entryForm.quantity) * Number(entryForm.rate)) }) });
    if (res.ok) {
      const created = await res.json();
      setEntries([created, ...entries]);
      setEntryForm({ farmerName: '', mobile: '', village: '', commodity: '', quantity: '', rate: '', total: '' });
    }
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {[
          { label: 'Products', value: initialCounts.products, icon: ShoppingBag },
          { label: 'Market Rates', value: initialCounts.rates, icon: TrendingUp },
          { label: 'Gallery', value: initialCounts.gallery, icon: Images },
          { label: 'Messages', value: initialCounts.messages, icon: Mail },
          { label: 'Purchase Entries', value: initialCounts.entries, icon: UserRound },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-500">{item.label}</p>
                  <p className="text-2xl font-semibold">{item.value}</p>
                </div>
                <div className="rounded-2xl bg-brand-100 p-3 text-brand-700 dark:bg-brand-900/20">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Add Product</CardTitle>
            <CardDescription>Create a commodity card for the products page.</CardDescription>
          </CardHeader>
          <form onSubmit={handleCreateProduct} className="space-y-3">
            <Input placeholder="Product name" value={productForm.productName} onChange={(e) => setProductForm({ ...productForm, productName: e.target.value })} />
            <Input placeholder="Image URL" value={productForm.image} onChange={(e) => setProductForm({ ...productForm, image: e.target.value })} />
            <Input placeholder="Description" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input placeholder="Today price" type="number" value={productForm.todayPrice} onChange={(e) => setProductForm({ ...productForm, todayPrice: e.target.value })} />
              <Input placeholder="Unit" value={productForm.unit} onChange={(e) => setProductForm({ ...productForm, unit: e.target.value })} />
            </div>
            <Button type="submit" className="w-full"><PlusCircle className="mr-2 h-4 w-4" />Add Product</Button>
          </form>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Update Market Rate</CardTitle>
            <CardDescription>Record a fresh market rate for the public rates table.</CardDescription>
          </CardHeader>
          <form onSubmit={handleCreateRate} className="space-y-3">
            <Input placeholder="Commodity" value={rateForm.commodity} onChange={(e) => setRateForm({ ...rateForm, commodity: e.target.value })} />
            <Input placeholder="Rate" type="number" value={rateForm.rate} onChange={(e) => setRateForm({ ...rateForm, rate: e.target.value })} />
            <Button type="submit" className="w-full"><PlusCircle className="mr-2 h-4 w-4" />Save Rate</Button>
          </form>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Add Gallery Item</CardTitle>
            <CardDescription>Share a new farm or mandi image.</CardDescription>
          </CardHeader>
          <form onSubmit={handleCreateGallery} className="space-y-3">
            <Input placeholder="Image URL" value={galleryForm.image} onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.value })} />
            <Input placeholder="Title" value={galleryForm.title} onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })} />
            <Button type="submit" className="w-full"><PlusCircle className="mr-2 h-4 w-4" />Add to Gallery</Button>
          </form>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Add Purchase Entry</CardTitle>
            <CardDescription>Log a purchase entry for a farmer.</CardDescription>
          </CardHeader>
          <form onSubmit={handleCreateEntry} className="space-y-3">
            <Input placeholder="Farmer name" value={entryForm.farmerName} onChange={(e) => setEntryForm({ ...entryForm, farmerName: e.target.value })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input placeholder="Mobile" value={entryForm.mobile} onChange={(e) => setEntryForm({ ...entryForm, mobile: e.target.value })} />
              <Input placeholder="Village" value={entryForm.village} onChange={(e) => setEntryForm({ ...entryForm, village: e.target.value })} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input placeholder="Commodity" value={entryForm.commodity} onChange={(e) => setEntryForm({ ...entryForm, commodity: e.target.value })} />
              <Input placeholder="Quantity" type="number" value={entryForm.quantity} onChange={(e) => setEntryForm({ ...entryForm, quantity: e.target.value })} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input placeholder="Rate" type="number" value={entryForm.rate} onChange={(e) => setEntryForm({ ...entryForm, rate: e.target.value })} />
              <Input placeholder="Total" type="number" value={entryForm.total} onChange={(e) => setEntryForm({ ...entryForm, total: e.target.value })} />
            </div>
            <Button type="submit" className="w-full"><PlusCircle className="mr-2 h-4 w-4" />Save Purchase Entry</Button>
          </form>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Recent Messages</CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {messages.slice(0, 3).map((message) => (
              <div key={message.id} className="rounded-2xl border border-zinc-200 p-3 text-sm dark:border-zinc-800">
                <p className="font-semibold">{message.name}</p>
                <p className="text-zinc-500">{message.mobile}</p>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">{message.message}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Products</CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="rounded-2xl border border-zinc-200 p-3 text-sm dark:border-zinc-800">
                <p className="font-semibold">{product.productName}</p>
                <p className="text-zinc-500">₹{product.todayPrice}/{product.unit}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Purchase Entries</CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {entries.slice(0, 3).map((entry) => (
              <div key={entry.id} className="rounded-2xl border border-zinc-200 p-3 text-sm dark:border-zinc-800">
                <p className="font-semibold">{entry.farmerName}</p>
                <p className="text-zinc-500">{entry.commodity} • {entry.quantity}{entry.unit ?? ''}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
