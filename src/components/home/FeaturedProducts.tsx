'use client';

import React from 'react';
import Link from 'next/link';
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
      image: '👘',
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
      image: '👗',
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
      image: '👗',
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
      image: '👘',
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
      image: '👕',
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
      image: '👧',
      rating: 4.8,
      reviews: 45,
      isNew: true,
      isOnSale: true,
      colors: ['Pink', 'Purple', 'Blue'],
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked styles that are trending right now. Find your perfect match from our curated collection.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group bg-background rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
              {/* Product Image */}
              <div className="relative aspect-square bg-gradient-to-br from-primary/10 to-accent/10 p-8 flex items-center justify-center">
                <span className="text-6xl">{product.image}</span>
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full">
                      New
                    </span>
                  )}
                  {product.isOnSale && (
                    <span className="bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded-full">
                      Sale
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="p-2 bg-background/80 hover:bg-background rounded-full shadow-sm transition-colors">
                    <Heart className="h-4 w-4" />
                  </button>
                  <button className="p-2 bg-background/80 hover:bg-background rounded-full shadow-sm transition-colors">
                    <Eye className="h-4 w-4" />
                  </button>
                </div>

                {/* Quick Add Button */}
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button size="sm" className="w-full">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Quick Add
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg font-bold text-foreground">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {/* Colors & Sizes */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Colors:</span>
                    <div className="flex gap-1">
                      {product.colors.slice(0, 3).map((color, index) => (
                        <div
                          key={index}
                          className="w-4 h-4 rounded-full border border-border"
                          style={{ backgroundColor: color.toLowerCase() }}
                        />
                      ))}
                      {product.colors.length > 3 && (
                        <span className="text-xs text-muted-foreground">
                          +{product.colors.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Sizes:</span>
                    <div className="flex gap-1">
                      {product.sizes.slice(0, 4).map((size, index) => (
                        <span
                          key={index}
                          className="text-xs px-1 py-0.5 bg-muted rounded"
                        >
                          {size}
                        </span>
                      ))}
                      {product.sizes.length > 4 && (
                        <span className="text-xs text-muted-foreground">
                          +{product.sizes.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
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
