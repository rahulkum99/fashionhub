'use client';

export default function TrackOrderPage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Track Order</h1>
      <div className="card p-6 space-y-4 max-w-xl">
        <input className="input" placeholder="Enter Order ID (e.g., ORD-001)" />
        <button className="btn-primary">Track</button>
      </div>
    </main>
  );
}
