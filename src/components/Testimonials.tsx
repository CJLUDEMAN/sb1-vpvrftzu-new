import React from 'react';
import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '../types';

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'David & Maria Santos',
      photo: 'https://images.pexels.com/photos/3394662/pexels-photo-3394662.jpeg?auto=compress&cs=tinysrgb&w=400',
      content: 'Sarah helped us plan our retirement and now we feel confident about our financial future. Her expertise in investment strategies has been invaluable.',
      rating: 5,
      service: 'Retirement Planning'
    },
    {
      id: '2',
      name: 'Jennifer Williams',
      photo: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=400',
      content: 'After my husband passed away, Michael helped me navigate the estate planning process with such compassion and professionalism. I cannot thank him enough.',
      rating: 5,
      service: 'Estate Planning'
    },
    {
      id: '3',
      name: 'Robert Johnson',
      photo: 'https://images.pexels.com/photos/3775087/pexels-photo-3775087.jpeg?auto=compress&cs=tinysrgb&w=400',
      content: 'Priya found us the perfect insurance coverage for our family at a great price. Her attention to detail and customer service is outstanding.',
      rating: 5,
      service: 'Insurance Planning'
    },
    {
      id: '4',
      name: 'Ahmed & Fatima Hassan',
      photo: 'https://images.pexels.com/photos/3768160/pexels-photo-3768160.jpeg?auto=compress&cs=tinysrgb&w=400',
      content: 'The team helped us set up employee benefits for our small business. The process was smooth and our employees are very happy with the coverage.',
      rating: 5,
      service: 'Employee Benefits'
    },
    {
      id: '5',
      name: 'Susan van Niekerk',
      photo: 'https://images.pexels.com/photos/3823494/pexels-photo-3823494.jpeg?auto=compress&cs=tinysrgb&w=400',
      content: 'I was overwhelmed by financial planning, but the Old Mutual team made everything clear and easy to understand. Now I have a solid plan for my future.',
      rating: 5,
      service: 'Financial Planning'
    },
    {
      id: '6',
      name: 'Mark Thompson',
      photo: 'https://images.pexels.com/photos/3823493/pexels-photo-3823493.jpeg?auto=compress&cs=tinysrgb&w=400',
      content: 'Professional, knowledgeable, and trustworthy. They helped me optimize my investments and I\'ve seen significant growth in my portfolio.',
      rating: 5,
      service: 'Investment Management'
    }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 rounded-full px-6 py-3 mb-6">
            <Quote className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-semibold">Client Success Stories</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our satisfied clients have to say about their experience with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6">
                {renderStars(testimonial.rating)}
              </div>
              
              {/* Quote */}
              <blockquote className="text-gray-700 leading-relaxed mb-8 text-lg">
                "{testimonial.content}"
              </blockquote>
              
              {/* Client Info */}
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={testimonial.photo}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover shadow-lg"
                />
                <div>
                  <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                  <div className="text-emerald-600 font-medium">{testimonial.service}</div>
                </div>
              </div>
              
              {/* Service Badge */}
              <div>
                <span className="inline-block bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full">
                  {testimonial.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-gray-600 mb-6">
              Let us help you achieve your financial goals with personalized advice and proven strategies.
            </p>
            <button
              onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Your Financial Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;