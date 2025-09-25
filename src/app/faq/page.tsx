'use client';

export default function FAQPage() {
  const items = [
    { q: 'What is your return policy?', a: 'Returns accepted within 7 days of delivery for unused items with tags.' },
    { q: 'Do you offer Cash on Delivery (COD)?', a: 'Yes, COD is available on select pin codes.' },
    { q: 'How long does shipping take?', a: '2–5 business days depending on your location.' },
  ];
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>
      <div className="space-y-4 max-w-3xl">
        {items.map((x, i) => (
          <div className="card p-4" key={i}>
            <div className="font-semibold">{x.q}</div>
            <div className="text-muted-foreground">{x.a}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
