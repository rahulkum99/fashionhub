'use client';

import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, total, updateQuantity, removeItem } = useCart();

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <div className="text-muted-foreground">Your cart is empty.</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, idx) => (
              <div key={idx} className="card p-4 flex items-center gap-4">
                <div className="w-16 h-16 bg-muted rounded flex items-center justify-center text-2xl">{item.image}</div>
                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-muted-foreground">{formatPrice(item.price)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1, item.size, item.color)} className="btn-outline px-3 py-1">-</button>
                  <div>{item.quantity}</div>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1, item.size, item.color)} className="btn-outline px-3 py-1">+</button>
                </div>
                <button onClick={() => removeItem(item.id, item.size, item.color)} className="btn-outline px-3 py-1">Remove</button>
              </div>
            ))}
          </div>
          <div className="card p-6 space-y-4">
            <div className="text-lg font-semibold flex items-center justify-between">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link href="/checkout" className="btn-primary inline-block text-center">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </main>
  );
}
