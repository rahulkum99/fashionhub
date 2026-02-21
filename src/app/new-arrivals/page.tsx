'use client';

import Link from 'next/link';

export default function NewArrivalsPage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">New Arrivals</h1>
      <p className="text-muted-foreground mb-8">Fresh styles added this week. Don&apos;t miss out!</p>
      <Link href="/category/dresses" className="btn-primary inline-block">Shop Dresses</Link>
    </main>
  );
}
