'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Star, ShoppingBag, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

const FeaturedProducts = () => {
  const products = [
    {
      id: '1',
      name: 'Elegant Silk Saree',
      price: 2999,
      originalPrice: 3999,
      image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=500&q=80',
      rating: 4.8,
      reviews: 124,
      isNew: true,
      isOnSale: true,
      colors: ['Pink', 'Blue', 'Green'],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: '2',
      name: 'Designer Kurti Set',
      price: 1299,
      originalPrice: 1599,
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80',
      rating: 4.6,
      reviews: 89,
      isNew: false,
      isOnSale: true,
      colors: ['Red', 'Yellow', 'Purple'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: '3',
      name: 'Party Maxi Dress',
      price: 1999,
      originalPrice: 1999,
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&q=80',
      rating: 4.9,
      reviews: 156,
      isNew: true,
      isOnSale: false,
      colors: ['Black', 'Navy', 'Burgundy'],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: '4',
      name: 'Festive Lehenga',
      price: 4999,
      originalPrice: 6999,
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=80',
      rating: 4.7,
      reviews: 67,
      isNew: false,
      isOnSale: true,
      colors: ['Gold', 'Silver', 'Rose Gold'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: '5',
      name: 'Casual Top & Jeans',
      price: 899,
      originalPrice: 899,
      image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&q=80',
      rating: 4.5,
      reviews: 203,
      isNew: false,
      isOnSale: false,
      colors: ['White', 'Black', 'Grey'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: '6',
      name: 'Girls\' Party Dress',
      price: 699,
      originalPrice: 999,
      image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=500&q=80',
      rating: 4.8,
      reviews: 45,
      isNew: true,
      isOnSale: true,
      colors: ['Pink', 'Purple', 'Blue'],
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            Featured Products
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Handpicked styles that are trending right now. Find your perfect match from our curated collection.
          </p>
        </div>

        {/* Products Grid - 1 col mobile, 2 sm, 3 lg, 4 xl */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-4 md:gap-6">
          {products.map((product) => (
            <div key={product.id} className="group bg-background rounded-xl sm:rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
              {/* Product Image */}
              <div className="relative aspect-square bg-muted/50 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 320px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* Badges */}
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1 sm:gap-2">
                  {product.isNew && (
                    <span className="bg-primary text-primary-foreground text-[10px] sm:text-xs font-medium px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full">
                      New
                    </span>
                  )}
                  {product.isOnSale && (
                    <span className="bg-accent text-accent-foreground text-[10px] sm:text-xs font-medium px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full">
                      Sale
                    </span>
                  )}
                </div>

                {/* Action Buttons - show on hover or touch */}
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex flex-col gap-1 sm:gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button type="button" className="p-1.5 sm:p-2 bg-background/80 hover:bg-background rounded-full shadow-sm transition-colors touch-manipulation" aria-label="Add to wishlist">
                    <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                  <button type="button" className="p-1.5 sm:p-2 bg-background/80 hover:bg-background rounded-full shadow-sm transition-colors touch-manipulation" aria-label="Quick view">
                    <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                </div>

                {/* Quick Add Button */}
                <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button size="sm" className="w-full text-xs sm:text-sm py-1.5 sm:py-2">
                    <ShoppingBag className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" />
                    Quick Add
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-2 sm:p-4">
                <h3 className="font-semibold text-foreground mb-1 sm:mb-2 line-clamp-2 text-sm sm:text-base">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 sm:h-4 sm:w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-2 sm:mb-3 flex-wrap">
                  <span className="text-base sm:text-lg font-bold text-foreground">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-xs sm:text-sm text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {/* Colors & Sizes */}
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs text-muted-foreground shrink-0">Colors:</span>
                    <div className="flex gap-1 flex-wrap">
                      {product.colors.slice(0, 3).map((color, index) => (
                        <div
                          key={index}
                          className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border border-border shrink-0"
                          style={{ backgroundColor: color.toLowerCase() }}
                        />
                      ))}
                      {product.colors.length > 3 && (
                        <span className="text-xs text-muted-foreground">+{product.colors.length - 3}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs text-muted-foreground shrink-0">Sizes:</span>
                    <div className="flex gap-1 flex-wrap">
                      {product.sizes.slice(0, 4).map((size, index) => (
                        <span key={index} className="text-[10px] sm:text-xs px-1 py-0.5 bg-muted rounded">
                          {size}
                        </span>
                      ))}
                      {product.sizes.length > 4 && (
                        <span className="text-xs text-muted-foreground">+{product.sizes.length - 4}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8 sm:mt-12">
          <Link href="/products">
            <Button size="lg">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
