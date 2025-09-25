'use client';

import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/Button';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form className="lg:col-span-2 card p-6 space-y-4">
          <div>
            <div className="font-semibold mb-2">Shipping Information</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input className="input" placeholder="Full Name" />
              <input className="input" placeholder="Phone" />
              <input className="input sm:col-span-2" placeholder="Address" />
              <input className="input" placeholder="City" />
              <input className="input" placeholder="State" />
              <input className="input" placeholder="Pincode" />
            </div>
          </div>
          <div>
            <div className="font-semibold mb-2">Payment</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input className="input" placeholder="Card Number" />
              <input className="input" placeholder="Name on Card" />
              <input className="input" placeholder="Expiry (MM/YY)" />
              <input className="input" placeholder="CVV" />
            </div>
          </div>
          <Button onClick={(e) => { e.preventDefault(); clearCart(); alert('Order placed!'); }}>Place Order</Button>
        </form>

        <aside className="card p-6">
          <div className="font-semibold mb-2">Order Summary</div>
          <ul className="text-sm text-muted-foreground mb-4">
            {items.map((i, idx) => (
              <li key={idx} className="flex items-center justify-between">
                <span>{i.name} × {i.quantity}</span>
                <span>₹{i.price * i.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between font-semibold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
