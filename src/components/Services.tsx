import React from 'react';
import { TrendingUp, FileText, Shield, Heart, Users, ChevronRight } from 'lucide-react';
import type { Service } from '../types';

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: '1',
      title: 'Investments & Retirement Planning',
      description: 'Build wealth for your future with expertly managed investment portfolios and comprehensive retirement strategies.',
      icon: 'TrendingUp',
      features: ['Unit Trust Investments', 'Retirement Annuities', 'Tax-Free Savings', 'Pension Fund Management']
    },
    {
      id: '2',
      title: 'Wills & Estate Planning',
      description: 'Protect your legacy and ensure your assets are distributed according to your wishes with professional estate planning.',
      icon: 'FileText',
      features: ['Will Drafting', 'Estate Administration', 'Trust Structures', 'Executor Services']
    },
    {
      id: '3',
      title: 'Short-Term Insurance',
      description: 'Comprehensive coverage for your valuable assets including home, car, and personal belongings.',
      icon: 'Shield',
      features: ['Motor Vehicle Insurance', 'Household Insurance', 'Personal Liability', 'Travel Insurance']
    },
    {
      id: '4',
      title: 'Risk Products',
      description: 'Protect yourself and your family against unforeseen circumstances with our comprehensive risk solutions.',
      icon: 'Heart',
      features: ['Life Cover', 'Disability Insurance', 'Severe Illness Cover', 'Income Protection']
    },
    {
      id: '5',
      title: 'Employee Benefits',
      description: 'Comprehensive benefit solutions for businesses to attract and retain top talent while ensuring compliance.',
      icon: 'Users',
      features: ['Group Life Cover', 'Medical Aid', 'Provident Funds', 'Wellness Programs']
    }
  ];

  const getIcon = (iconName: string) => {
    const icons = {
      TrendingUp: TrendingUp,
      FileText: FileText,
      Shield: Shield,
      Heart: Heart,
      Users: Users
    };
    const IconComponent = icons[iconName as keyof typeof icons];
    return IconComponent ? <IconComponent className="w-8 h-8" /> : null;
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-gray-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 rounded-full px-6 py-3 mb-6">
            <Shield className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-semibold">Our Services</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Comprehensive Financial Solutions
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            From investment planning to risk management, we offer a complete range of financial services 
            to protect and grow your wealth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-white/30"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl mb-8 group-hover:from-emerald-200 group-hover:to-emerald-300 transition-all duration-300 shadow-lg">
                <div className="text-emerald-600 group-hover:scale-110 transition-transform duration-300">
                  {getIcon(service.icon)}
                </div>
              </div>
              
              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">{service.title}</h3>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">{service.description}</p>
              
              {/* Features */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3 text-gray-600">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0"></div>
                    <span className="font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              
              {/* Learn More Button */}
              <button
                onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
                className="group/btn flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-semibold transition-colors duration-200 text-lg"
              >
                <span>Learn More</span>
                <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-white/30">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Not sure which service is right for you?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Our experienced advisors will assess your unique situation and recommend the best solutions for your needs.
            </p>
            <button
              onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-12 py-5 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              Get Personalized Advice
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;