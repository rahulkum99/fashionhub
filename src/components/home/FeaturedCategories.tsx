'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const FeaturedCategories = () => {
  const categories = [
    {
      id: 'sarees',
      name: 'Sarees',
      description: 'Elegant traditional wear',
      image: '👘',
      href: '/category/sarees',
      count: '500+ styles',
      gradient: 'from-pink-500/20 to-rose-500/20'
    },
    {
      id: 'kurtis',
      name: 'Kurtis',
      description: 'Comfortable & stylish',
      image: '👗',
      href: '/category/kurtis',
      count: '800+ styles',
      gradient: 'from-blue-500/20 to-indigo-500/20'
    },
    {
      id: 'dresses',
      name: 'Dresses',
      description: 'Perfect for every occasion',
      image: '👗',
      href: '/category/dresses',
      count: '600+ styles',
      gradient: 'from-purple-500/20 to-pink-500/20'
    },
    {
      id: 'lehengas',
      name: 'Lehengas',
      description: 'Festive & party wear',
      image: '👘',
      href: '/category/lehengas',
      count: '300+ styles',
      gradient: 'from-orange-500/20 to-red-500/20'
    },
    {
      id: 'tops',
      name: 'Tops & T-Shirts',
      description: 'Casual everyday wear',
      image: '👕',
      href: '/category/tops',
      count: '400+ styles',
      gradient: 'from-green-500/20 to-teal-500/20'
    },
    {
      id: 'girls',
      name: 'Girls\' Clothing',
      description: 'Trendy kids & teens wear',
      image: '👧',
      href: '/girls',
      count: '200+ styles',
      gradient: 'from-yellow-500/20 to-orange-500/20'
    }
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated collections designed for every style and occasion
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group block"
            >
              <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${category.gradient} p-8 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg`}>
                {/* Category Icon */}
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl">{category.image}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground mb-2">
                    {category.description}
                  </p>
                  <p className="text-sm text-primary font-medium">
                    {category.count}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <div className="flex items-center text-white font-medium">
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
