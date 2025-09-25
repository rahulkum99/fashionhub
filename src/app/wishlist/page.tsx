'use client';

import { useWishlist } from '@/contexts/WishlistContext';

export default function WishlistPage() {
  const { items } = useWishlist();
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Wishlist</h1>
      {items.length === 0 ? (
        <div className="text-muted-foreground">No items in wishlist.</div>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((x) => (
            <li key={x.id} className="card p-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-muted rounded flex items-center justify-center text-xl">{x.image}</div>
              <div>
                <div className="font-medium">{x.name}</div>
                <div className="text-sm text-muted-foreground">₹{x.price}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
