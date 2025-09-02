import React, { useState, useEffect } from 'react';
import { Quote as QuoteIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Quote } from '../types';

const Quotes: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState(0);

  const quotes: Quote[] = [
    {
      id: '1',
      text: "The best time to plant a tree was 20 years ago. The second best time is now.",
      author: "Chinese Proverb"
    },
    {
      id: '2',
      text: "It's not how much money you make, but how much money you keep, how hard it works for you, and how many generations you keep it for.",
      author: "Robert Kiyosaki"
    },
    {
      id: '3',
      text: "An investment in knowledge pays the best interest.",
      author: "Benjamin Franklin"
    },
    {
      id: '4',
      text: "The real measure of your wealth is how much you'd be worth if you lost all your money.",
      author: "Warren Buffett"
    },
    {
      id: '5',
      text: "Don't save what is left after spending; spend what is left after saving.",
      author: "Warren Buffett"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [quotes.length]);

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % quotes.length);
  };

  const prevQuote = () => {
    setCurrentQuote((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  return (
    <section className="py-24 bg-gradient-to-r from-emerald-600 to-teal-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className={`absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]`}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center">
          {/* Quote Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-full mb-12 shadow-xl">
            <QuoteIcon className="w-10 h-10 text-white" />
          </div>
          
          {/* Quote Content */}
          <div className="relative bg-white/15 backdrop-blur-md rounded-3xl p-12 md:p-16 border border-white/30 shadow-2xl">
            <blockquote className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-relaxed mb-8">
              "{quotes[currentQuote].text}"
            </blockquote>
            <cite className="text-xl md:text-2xl text-emerald-100 font-semibold">
              — {quotes[currentQuote].author}
            </cite>
            
            {/* Navigation */}
            <div className="flex items-center justify-between mt-12">
              <button
                onClick={prevQuote}
                className="p-4 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all duration-200 hover:scale-110 shadow-lg"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              
              {/* Dots Indicator */}
              <div className="flex space-x-3">
                {quotes.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuote(index)}
                    className={`w-4 h-4 rounded-full transition-all duration-200 ${
                      index === currentQuote 
                        ? 'bg-white scale-125' 
                        : 'bg-white/50 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextQuote}
                className="p-4 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all duration-200 hover:scale-110 shadow-lg"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quotes;