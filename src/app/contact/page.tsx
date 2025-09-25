'use client';

import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <form className="card p-6 space-y-4 max-w-xl">
        <input className="input" placeholder="Your Name" />
        <input className="input" placeholder="Email" />
        <textarea className="input" placeholder="Message" rows={5} />
        <Button type="submit">Send Message</Button>
      </form>
    </main>
  );
}
