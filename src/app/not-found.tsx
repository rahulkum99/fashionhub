import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Page Not Found | FashionHub',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-muted/30">
      <div className="text-center max-w-md">
        <p className="text-6xl font-bold text-primary/20 mb-4">404</p>
        <h1 className="text-2xl font-bold text-foreground mb-2">Page not found</h1>
        <p className="text-muted-foreground mb-8">
          Sorry, we couldn’t find the page you’re looking for. It may have been moved or doesn’t exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              Back to Home
            </Button>
          </Link>
          <Link href="/categories">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              Browse Categories
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
