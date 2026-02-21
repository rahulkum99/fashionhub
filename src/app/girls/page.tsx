'use client';

import Link from 'next/link';

export default function GirlsPage() {
  const categories = [
    { name: 'Casual Wear (7–12 yrs)', href: '/category/girls-casual' },
    { name: 'Ethnic Wear (2–6 yrs)', href: '/category/girls-ethnic' },
    { name: 'Party / Formal (13–18 yrs)', href: '/category/girls-party' },
  ];

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Girls&apos; Clothing</h1>
      <p className="text-muted-foreground mb-8">Trendy kids & teens wear curated by age groups.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <Link key={c.name} href={c.href} className="card p-6 hover:shadow-md">
            <div className="font-semibold">{c.name}</div>
            <div className="text-sm text-muted-foreground">Shop now</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
