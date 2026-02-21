'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { Heart, Star, Share2, Truck, RotateCcw, Shield } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

const isImageUrl = (src: string) =>
  typeof src === 'string' && (src.startsWith('http://') || src.startsWith('https://'));

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { addItem } = useCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
  
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const product = {
    id,
    name: 'Elegant Silk Saree with Zari Work',
    price: 2999,
    originalPrice: 3999,
    images: [
      'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=800&q=80',
      'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=800&q=80&fit=crop',
    ],
    rating: 4.8,
    reviews: 124,
    description: 'A stunning silk saree with intricate zari work, perfect for special occasions. Made with premium quality fabric and traditional craftsmanship.',
    features: [
      '100% Pure Silk',
      'Handwoven Zari Work',
      'Pre-stitched Pleats',
      'Matching Blouse Included'
    ],
    colors: [
      { name: 'Pink', value: 'pink', available: true },
      { name: 'Blue', value: 'blue', available: true },
      { name: 'Green', value: 'green', available: true },
      { name: 'Red', value: 'red', available: false }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isOnSale: true,
    inStock: true,
    sku: 'SS-001',
    brand: 'FashionHub',
    category: 'Sarees'
  };

  const reviews = [
    {
      id: 1,
      name: 'Priya Sharma',
      rating: 5,
      date: '2024-01-15',
      comment: 'Absolutely beautiful! The quality is excellent and the fit is perfect.',
      verified: true
    },
    {
      id: 2,
      name: 'Anita Patel',
      rating: 4,
      date: '2024-01-10',
      comment: 'Great saree, love the zari work. Delivery was fast.',
      verified: true
    }
  ];

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      color: selectedColor
    });
  };

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0],
        rating: product.rating,
        reviews: product.reviews,
        isNew: product.isNew,
        isOnSale: product.isOnSale,
        colors: product.colors.map(c => c.name),
        sizes: product.sizes,
        href: `/products/${product.id}`
      });
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-6">
        <span>Home</span> / <span>Women</span> / <span>Sarees</span> / <span>{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square bg-muted rounded-2xl overflow-hidden">
            {isImageUrl(product.images[activeImage]) ? (
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <span className="flex items-center justify-center w-full h-full text-8xl">
                {product.images[activeImage]}
              </span>
            )}
          </div>
          
          {/* Thumbnail Images */}
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`relative aspect-square rounded-lg overflow-hidden transition-all ${
                  activeImage === index ? 'ring-2 ring-primary' : 'hover:scale-105'
                }`}
              >
                {isImageUrl(image) ? (
                  <Image
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                ) : (
                  <span className="flex items-center justify-center w-full h-full text-2xl bg-muted">
                    {image}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Badges */}
          <div className="flex gap-2">
            {product.isNew && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                New
              </span>
            )}
            {product.isOnSale && (
              <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full">
                Sale
              </span>
            )}
          </div>

          {/* Title & Rating */}
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="text-muted-foreground">({product.reviews} reviews)</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-foreground">{formatPrice(product.price)}</span>
            {product.originalPrice > product.price && (
              <span className="text-xl text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {product.isOnSale && (
              <span className="text-sm text-accent font-medium">
                Save {formatPrice(product.originalPrice - product.price)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Features */}
          <div>
            <h3 className="font-semibold text-foreground mb-2">Key Features:</h3>
            <ul className="space-y-1">
              {product.features.map((feature, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-center">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Color Selection */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Color: {selectedColor || 'Select Color'}</h3>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setSelectedColor(color.name)}
                  disabled={!color.available}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor === color.name
                      ? 'border-primary ring-2 ring-primary/20'
                      : 'border-border hover:border-primary'
                  } ${!color.available ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Size: {selectedSize || 'Select Size'}</h3>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border rounded-lg transition-all ${
                    selectedSize === size
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Quantity:</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-muted"
                >
                  -
                </button>
                <span className="px-4 py-2">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-muted"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              onClick={handleAddToCart}
              disabled={!selectedSize || !selectedColor || !product.inStock}
              className="flex-1"
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>
            <Button
              variant="outline"
              onClick={handleWishlistToggle}
              className="px-4"
            >
              <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? 'fill-current text-primary' : ''}`} />
            </Button>
            <Button variant="outline" className="px-4">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Product Info */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">SKU:</span> {product.sku}
            </div>
            <div>
              <span className="text-muted-foreground">Brand:</span> {product.brand}
            </div>
            <div>
              <span className="text-muted-foreground">Category:</span> {product.category}
            </div>
            <div>
              <span className="text-muted-foreground">Availability:</span> {product.inStock ? 'In Stock' : 'Out of Stock'}
            </div>
          </div>

          {/* Shipping Info */}
          <div className="bg-muted/30 rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Truck className="h-4 w-4 text-primary" />
              <span>Free shipping on orders above ₹999</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <RotateCcw className="h-4 w-4 text-primary" />
              <span>Easy returns within 7 days</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-primary" />
              <span>Secure payment guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-foreground mb-6">Customer Reviews</h2>
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{review.name}</span>
                  {review.verified && (
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                      Verified
                    </span>
                  )}
                </div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? 'text-yellow-400 fill-current'
                          : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-2">{review.comment}</p>
              <p className="text-xs text-muted-foreground">{review.date}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
