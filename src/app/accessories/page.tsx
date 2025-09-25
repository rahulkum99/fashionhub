'use client';

export default function AccessoriesPage() {
  const items = [
    'Dupattas & Stoles',
    'Belts & Hair Accessories',
    'Footwear',
    'Bags & Clutches',
  ];

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Accessories</h1>
      <p className="text-muted-foreground mb-8">Complete your look with curated accessories.</p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((x) => (
          <li key={x} className="card p-6">{x}</li>
        ))}
      </ul>
    </main>
  );
}
