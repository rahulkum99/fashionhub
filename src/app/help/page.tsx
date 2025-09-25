'use client';

import Link from 'next/link';

export default function HelpPage() {
  const links = [
    { label: 'FAQ', href: '/faq' },
    { label: 'Size Guide', href: '/size-guide' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Returns & Exchanges', href: '/returns' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Help Center</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {links.map((l) => (
          <li key={l.href} className="card p-6">
            <Link href={l.href} className="font-medium hover:underline">{l.label}</Link>
            <div className="text-sm text-muted-foreground">Find answers and guidance</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
