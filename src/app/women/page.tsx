'use client';

import Link from 'next/link';

export default function WomenPage() {
  const categories = [
    { name: 'Sarees', href: '/category/sarees' },
    { name: 'Kurtis', href: '/category/kurtis' },
    { name: 'Dresses', href: '/category/dresses' },
    { name: 'Lehengas', href: '/category/lehengas' },
    { name: 'Tops & T-Shirts', href: '/category/tops' },
    { name: 'Jeans', href: '/category/jeans' },
  ];

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Women&apos;s Clothing</h1>
      <p className="text-muted-foreground mb-8">Explore our curated collections for every occasion.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <Link key={c.name} href={c.href} className="card p-6 hover:shadow-md">
            <div className="font-semibold">{c.name}</div>
            <div className="text-sm text-muted-foreground">Shop {c.name.toLowerCase()}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
