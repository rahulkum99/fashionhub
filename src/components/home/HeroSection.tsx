'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const HeroSection = () => {
  const heroContent = {
    eyebrow: "Festive Collection ‘25",
    title: "Find Your Signature Style",
    highlight: "For Women & Girls",
    subtitle:
      "From elegant sarees to trendy western wear — curate looks for work, party, and festivals.",
    ctaPrimary: "Shop Women",
    ctaSecondary: "Explore New Arrivals",
    coupon: "FLAT10",
    features: [
      "Free shipping over ₹999",
      "Easy 7-day returns",
      "Size & fit guide",
      "COD available",
    ],
  } as const;

  return (
    <section
      className="relative overflow-hidden py-18 lg:py-28"
      aria-label="Hero - Featured fashion collections"
    >
      {/* Decorative gradient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-28 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-32 -right-28 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_0%,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0)_60%)]" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left: Content */}
          <div className="space-y-8">
            {/* Eyebrow + Promo */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {heroContent.eyebrow}
              </span>
              <span className="inline-flex w-fit items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                Use code {heroContent.coupon} for 10% off
              </span>
            </div>

            {/* Heading */}
            <div className="space-y-3">
              <h1 className="text-4xl leading-tight font-bold text-foreground lg:text-6xl">
                {heroContent.title}{" "}
                <span className="text-gradient">{heroContent.highlight}</span>
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground lg:text-xl">
                {heroContent.subtitle}
              </p>
            </div>

            {/* Trust list */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Key benefits">
              {heroContent.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-primary" aria-hidden />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/women" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">
                  {heroContent.ctaPrimary}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </Button>
              </Link>
              <Link href="/new-arrivals" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  {heroContent.ctaSecondary}
                </Button>
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="inline-flex items-center gap-1">
                <span className="text-yellow-400">★★★★★</span>
                <span>4.8/5 by 50k+ shoppers</span>
              </div>
              <span className="hidden h-3 w-px bg-border sm:inline-block" />
              <div>Trusted by fashion lovers across India</div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative">
            <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-primary/15 to-accent/15 p-8">
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-5xl shadow-md lg:h-40 lg:w-40 lg:text-6xl">
                  👗
                </div>
                <h3 className="text-2xl font-bold text-foreground">Fashion Forward</h3>
                <p className="max-w-sm text-muted-foreground">
                  Curated collections for every occasion — work, party, and festive.
                </p>
              </div>
            </div>

            {/* Floating accents */}
            <div className="absolute -top-4 -right-4 flex h-20 w-20 items-center justify-center rounded-full bg-accent/20 animate-pulse">
              <span className="text-2xl">✨</span>
            </div>
            <div className="absolute -bottom-4 -left-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 animate-bounce">
              <span className="text-xl">💫</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
