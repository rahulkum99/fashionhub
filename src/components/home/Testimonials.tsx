'use client';

import React from 'react';
import Image from 'next/image';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: '1',
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      text: 'Absolutely love the quality and fit! The saree I ordered was exactly as shown in the pictures. The delivery was super fast and the packaging was beautiful.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80',
      verified: true
    },
    {
      id: '2',
      name: 'Anita Patel',
      location: 'Delhi',
      rating: 5,
      text: 'Great collection for girls\' clothing. My daughter loves her new dress and it\'s perfect for school events. Will definitely order again!',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80',
      verified: true
    },
    {
      id: '3',
      name: 'Rekha Singh',
      location: 'Bangalore',
      rating: 5,
      text: 'The kurti sets are so comfortable and stylish. Perfect for office wear. The size guide was very helpful and the fit was exactly right.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&q=80',
      verified: true
    },
    {
      id: '4',
      name: 'Meera Joshi',
      location: 'Pune',
      rating: 5,
      text: 'Excellent customer service! Had an issue with my order and they resolved it immediately. The lehenga I got for my sister\'s wedding was stunning.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&q=80',
      verified: true
    },
    {
      id: '5',
      name: 'Sunita Reddy',
      location: 'Hyderabad',
      rating: 5,
      text: 'Love the variety of western wear. The dresses are trendy and well-made. The return process was also very smooth when I needed to exchange a size.',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&q=80',
      verified: true
    },
    {
      id: '6',
      name: 'Kavya Nair',
      location: 'Chennai',
      rating: 5,
      text: 'Perfect for festive occasions! The ethnic wear collection is amazing. Great quality fabrics and beautiful designs. Highly recommended!',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&h=150&fit=crop&q=80',
      verified: true
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            What Our Customers Say
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Join thousands of satisfied customers who love shopping with us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-background rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              {/* Quote Icon */}
              <div className="mb-3 sm:mb-4">
                <Quote className="h-6 w-6 sm:h-8 sm:w-8 text-primary/20" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-3 sm:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-yellow-400 fill-current"
                  />
                ))}
                <span className="ml-2 text-xs sm:text-sm text-muted-foreground">
                  {testimonial.rating}/5
                </span>
              </div>

              {/* Testimonial Text */}
              <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed line-clamp-4 sm:line-clamp-none">
                &quot;{testimonial.text}&quot;
              </p>

              {/* Customer Info */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 bg-muted">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-foreground text-sm sm:text-base truncate">
                      {testimonial.name}
                    </h4>
                    {testimonial.verified && (
                      <span className="text-[10px] sm:text-xs bg-primary/10 text-primary px-2 py-0.5 sm:py-1 rounded-full shrink-0">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
          <div className="space-y-1 sm:space-y-2">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
              50K+
            </div>
            <div className="text-sm sm:text-base text-muted-foreground">
              Happy Customers
            </div>
          </div>
          <div className="space-y-1 sm:space-y-2">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
              4.8/5
            </div>
            <div className="text-sm sm:text-base text-muted-foreground">
              Average Rating
            </div>
          </div>
          <div className="space-y-1 sm:space-y-2">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
              99%
            </div>
            <div className="text-sm sm:text-base text-muted-foreground">
              Customer Satisfaction
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
