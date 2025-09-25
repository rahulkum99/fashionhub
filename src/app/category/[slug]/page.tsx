'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import ProductGrid from '@/components/product/ProductGrid';
import ProductFilters from '@/components/product/ProductFilters';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';
import { ChevronDown, Grid, List, SlidersHorizontal } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isOnSale?: boolean;
  colors?: string[];
  sizes?: string[];
  href?: string;
}

const CategoryPage = () => {
  const params = useParams();
  const slug = params.slug as string;
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string | string[]>>({});

  // Sample data - in real app, this would come from an API
  const sampleProducts: Product[] = [
    {
      id: '1',
      name: 'Elegant Silk Saree with Zari Work',
      price: 2999,
      originalPrice: 3999,
      image: '👘',
      rating: 4.8,
      reviews: 124,
      isNew: true,
      isOnSale: true,
      colors: ['Pink', 'Blue', 'Green', 'Red'],
      sizes: ['S', 'M', 'L', 'XL'],
      href: '/products/1'
    },
    {
      id: '2',
      name: 'Designer Cotton Kurti Set',
      price: 1299,
      originalPrice: 1599,
      image: '👗',
      rating: 4.6,
      reviews: 89,
      isNew: false,
      isOnSale: true,
      colors: ['Red', 'Yellow', 'Purple'],
      sizes: ['S', 'M', 'L'],
      href: '/products/2'
    },
    {
      id: '3',
      name: 'Party Maxi Dress with Sequins',
      price: 1999,
      originalPrice: 1999,
      image: '👗',
      rating: 4.9,
      reviews: 156,
      isNew: true,
      isOnSale: false,
      colors: ['Black', 'Navy', 'Burgundy'],
      sizes: ['S', 'M', 'L', 'XL'],
      href: '/products/3'
    },
    {
      id: '4',
      name: 'Festive Lehenga with Heavy Embroidery',
      price: 4999,
      originalPrice: 6999,
      image: '👘',
      rating: 4.7,
      reviews: 67,
      isNew: false,
      isOnSale: true,
      colors: ['Gold', 'Silver', 'Rose Gold'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      href: '/products/4'
    },
    {
      id: '5',
      name: 'Casual Cotton Top & Jeans Set',
      price: 899,
      originalPrice: 899,
      image: '👕',
      rating: 4.5,
      reviews: 203,
      isNew: false,
      isOnSale: false,
      colors: ['White', 'Black', 'Grey'],
      sizes: ['S', 'M', 'L'],
      href: '/products/5'
    },
    {
      id: '6',
      name: 'Girls\' Party Dress with Bow',
      price: 699,
      originalPrice: 999,
      image: '👧',
      rating: 4.8,
      reviews: 45,
      isNew: true,
      isOnSale: true,
      colors: ['Pink', 'Purple', 'Blue'],
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
      href: '/products/6'
    }
  ];

  const filters = [
    {
      title: 'Price Range',
      key: 'price',
      type: 'range' as const,
      options: []
    },
    {
      title: 'Size',
      key: 'size',
      type: 'checkbox' as const,
      options: [
        { value: 'S', label: 'Small', count: 45 },
        { value: 'M', label: 'Medium', count: 67 },
        { value: 'L', label: 'Large', count: 52 },
        { value: 'XL', label: 'Extra Large', count: 38 },
        { value: 'XXL', label: '2X Large', count: 23 }
      ]
    },
    {
      title: 'Color',
      key: 'color',
      type: 'checkbox' as const,
      options: [
        { value: 'red', label: 'Red', count: 23 },
        { value: 'blue', label: 'Blue', count: 34 },
        { value: 'green', label: 'Green', count: 28 },
        { value: 'pink', label: 'Pink', count: 31 },
        { value: 'black', label: 'Black', count: 42 },
        { value: 'white', label: 'White', count: 29 }
      ]
    },
    {
      title: 'Occasion',
      key: 'occasion',
      type: 'checkbox' as const,
      options: [
        { value: 'casual', label: 'Casual', count: 89 },
        { value: 'party', label: 'Party', count: 45 },
        { value: 'wedding', label: 'Wedding', count: 23 },
        { value: 'office', label: 'Office', count: 67 },
        { value: 'festival', label: 'Festival', count: 34 }
      ]
    },
    {
      title: 'Fabric',
      key: 'fabric',
      type: 'checkbox' as const,
      options: [
        { value: 'cotton', label: 'Cotton', count: 78 },
        { value: 'silk', label: 'Silk', count: 45 },
        { value: 'georgette', label: 'Georgette', count: 32 },
        { value: 'chiffon', label: 'Chiffon', count: 28 },
        { value: 'linen', label: 'Linen', count: 19 }
      ]
    }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'popular', label: 'Most Popular' }
  ];

  const categoryNames: Record<string, string> = {
    'sarees': 'Sarees',
    'kurtis': 'Kurtis',
    'dresses': 'Dresses',
    'lehengas': 'Lehengas',
    'tops': 'Tops & T-Shirts',
    'jeans': 'Jeans',
    'girls': 'Girls\' Clothing'
  };

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setProducts(sampleProducts);
      setLoading(false);
    }, 1000);
  }, [slug]);

  const handleFilterChange = (key: string, value: string | string[], type: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleClearFilters = () => {
    setActiveFilters({});
  };

  const handleAddToCart = (productId: string) => {
    console.log('Add to cart:', productId);
  };

  const handleAddToWishlist = (productId: string) => {
    console.log('Add to wishlist:', productId);
  };

  const handleQuickView = (productId: string) => {
    console.log('Quick view:', productId);
  };

  const categoryName = categoryNames[slug] || 'Products';

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
            {categoryName}
          </h1>
          <p className="text-muted-foreground">
            Discover our curated collection of {categoryName.toLowerCase()}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80">
            <div className="lg:sticky lg:top-8">
              <ProductFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                activeFilters={activeFilters}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  {products.length} products found
                </span>
              </div>

              <div className="flex items-center gap-4">
                {/* Sort */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-border rounded-lg text-sm bg-background"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* View Mode */}
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>

                {/* Mobile Filters */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>

            {/* Mobile Filters */}
            {showFilters && (
              <div className="lg:hidden mb-6">
                <ProductFilters
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  activeFilters={activeFilters}
                />
              </div>
            )}

            {/* Products Grid */}
            <ProductGrid
              products={products}
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
              onQuickView={handleQuickView}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
