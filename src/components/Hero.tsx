import React from 'react';
import { ArrowRight, Shield, TrendingUp, Users } from 'lucide-react';

const Hero: React.FC = () => {
  const handleConsultationClick = () => {
    document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Happy family"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 via-emerald-800/70 to-teal-900/80"></div>
      </div>
      
      {/* Enhanced glassmorphism overlay */}
      <div className="absolute inset-0 backdrop-blur-sm bg-white/10"></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-white/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-40 h-40 bg-emerald-300/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-teal-300/25 rounded-full blur-lg animate-pulse delay-500"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <div className="space-y-12">
          {/* Branch Name */}
          <div className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-md rounded-full px-8 py-4 shadow-xl border border-white/30">
            <Shield className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-bold text-lg">Old Mutual Jeffreys Bay</span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight">
            Securing your
            <span className="block text-emerald-300 drop-shadow-lg">financial future,</span>
            <span className="block drop-shadow-lg">today</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl lg:text-3xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-md font-light">
            Expert financial advice tailored to your unique goals. Building wealth, protecting families, 
            and creating legacies for the Jeffreys Bay community.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-8 pt-4">
            <button
              onClick={handleConsultationClick}
              className="group bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-5 rounded-full text-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-emerald-500/25 flex items-center space-x-3"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="group border-2 border-white/80 text-white hover:bg-white hover:text-emerald-700 px-10 py-5 rounded-full text-xl font-bold transition-all duration-300 backdrop-blur-md flex items-center space-x-3 shadow-xl"
            >
              <span>Our Services</span>
              <TrendingUp className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
          </div>
          
          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-12">
            <div className="flex items-center space-x-3 text-white/90 bg-white/10 backdrop-blur-md rounded-full px-6 py-3">
              <Users className="w-5 h-5 text-emerald-600" />
              <span className="font-semibold">1000+ Happy Clients</span>
            </div>
            <div className="flex items-center space-x-3 text-white/90 bg-white/10 backdrop-blur-md rounded-full px-6 py-3">
              <Shield className="w-5 h-5 text-emerald-600" />
              <span className="font-semibold">25+ Years Experience</span>
            </div>
            <div className="flex items-center space-x-3 text-white/90 bg-white/10 backdrop-blur-md rounded-full px-6 py-3">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <span className="font-semibold">R500M+ Managed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;