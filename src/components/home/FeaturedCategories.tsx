'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const FeaturedCategories = () => {
  const categories = [
    {
      id: 'sarees',
      name: 'Sarees',
      description: 'Elegant traditional wear',
      image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=600&q=80',
      href: '/category/sarees',
      count: '500+ styles',
      gradient: 'from-pink-500/20 to-rose-500/20'
    },
    {
      id: 'kurtis',
      name: 'Kurtis',
      description: 'Comfortable & stylish',
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
      href: '/category/kurtis',
      count: '800+ styles',
      gradient: 'from-blue-500/20 to-indigo-500/20'
    },
    {
      id: 'dresses',
      name: 'Dresses',
      description: 'Perfect for every occasion',
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80',
      href: '/category/dresses',
      count: '600+ styles',
      gradient: 'from-purple-500/20 to-pink-500/20'
    },
    {
      id: 'lehengas',
      name: 'Lehengas',
      description: 'Festive & party wear',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
      href: '/category/lehengas',
      count: '300+ styles',
      gradient: 'from-orange-500/20 to-red-500/20'
    },
    {
      id: 'tops',
      name: 'Tops & T-Shirts',
      description: 'Casual everyday wear',
      image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
      href: '/category/tops',
      count: '400+ styles',
      gradient: 'from-green-500/20 to-teal-500/20'
    },
    {
      id: 'girls',
      name: 'Girls\' Clothing',
      description: 'Trendy kids & teens wear',
      image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80',
      href: '/girls',
      count: '200+ styles',
      gradient: 'from-yellow-500/20 to-orange-500/20'
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            Shop by Category
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Discover our carefully curated collections designed for every style and occasion
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-2xl"
            >
              <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${category.gradient} transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-lg min-h-[200px] sm:min-h-[240px]`}>
                {/* Category Image - full bleed with overlay text */}
                <div className="absolute inset-0">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </div>
                <div className="relative h-full min-h-[200px] sm:min-h-[240px] flex flex-col justify-end p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1 drop-shadow-md">
                    {category.name}
                  </h3>
                  <p className="text-sm text-white/90 mb-1">
                    {category.description}
                  </p>
                  <p className="text-sm text-white/80 font-medium mb-3">
                    {category.count}
                  </p>
                  <div className="flex items-center text-white font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/categories">
            <Button variant="outline" size="lg">
              View All Categories
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
