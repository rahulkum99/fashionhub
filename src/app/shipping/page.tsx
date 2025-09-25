'use client';

export default function ShippingPage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Shipping Information</h1>
      <div className="card p-6 space-y-2 text-muted-foreground">
        <p>Standard delivery: 3–5 business days</p>
        <p>Express delivery: 1–2 business days</p>
        <p>Shipping charges calculated at checkout</p>
      </div>
    </main>
  );
}
