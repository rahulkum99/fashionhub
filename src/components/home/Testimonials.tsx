'use client';

import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: '1',
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      text: 'Absolutely love the quality and fit! The saree I ordered was exactly as shown in the pictures. The delivery was super fast and the packaging was beautiful.',
      image: '👩‍💼',
      verified: true
    },
    {
      id: '2',
      name: 'Anita Patel',
      location: 'Delhi',
      rating: 5,
      text: 'Great collection for girls\' clothing. My daughter loves her new dress and it\'s perfect for school events. Will definitely order again!',
      image: '👩‍👧',
      verified: true
    },
    {
      id: '3',
      name: 'Rekha Singh',
      location: 'Bangalore',
      rating: 5,
      text: 'The kurti sets are so comfortable and stylish. Perfect for office wear. The size guide was very helpful and the fit was exactly right.',
      image: '👩‍💻',
      verified: true
    },
    {
      id: '4',
      name: 'Meera Joshi',
      location: 'Pune',
      rating: 5,
      text: 'Excellent customer service! Had an issue with my order and they resolved it immediately. The lehenga I got for my sister\'s wedding was stunning.',
      image: '👰',
      verified: true
    },
    {
      id: '5',
      name: 'Sunita Reddy',
      location: 'Hyderabad',
      rating: 5,
      text: 'Love the variety of western wear. The dresses are trendy and well-made. The return process was also very smooth when I needed to exchange a size.',
      image: '👗',
      verified: true
    },
    {
      id: '6',
      name: 'Kavya Nair',
      location: 'Chennai',
      rating: 5,
      text: 'Perfect for festive occasions! The ethnic wear collection is amazing. Great quality fabrics and beautiful designs. Highly recommended!',
      image: '🎉',
      verified: true
    }
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who love shopping with us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-background rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="h-8 w-8 text-primary/20" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-yellow-400 fill-current"
                  />
                ))}
                <span className="ml-2 text-sm text-muted-foreground">
                  {testimonial.rating}/5
                </span>
              </div>

              {/* Testimonial Text */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Customer Info */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl">{testimonial.image}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    {testimonial.verified && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl lg:text-4xl font-bold text-primary">
              50K+
            </div>
            <div className="text-muted-foreground">
              Happy Customers
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl lg:text-4xl font-bold text-primary">
              4.8/5
            </div>
            <div className="text-muted-foreground">
              Average Rating
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl lg:text-4xl font-bold text-primary">
              99%
            </div>
            <div className="text-muted-foreground">
              Customer Satisfaction
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
