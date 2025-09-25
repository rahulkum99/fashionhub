'use client';

export default function SizeGuidePage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Size Guide</h1>
      <p className="text-muted-foreground mb-4">Use this guide to find your perfect fit.</p>
      <div className="card p-6">
        <ul className="list-disc pl-6 text-muted-foreground">
          <li>Measure bust, waist, and hips with a measuring tape.</li>
          <li>Compare measurements with our product size chart.</li>
          <li>If in doubt between sizes, choose the larger size.</li>
        </ul>
      </div>
    </main>
  );
}
