import React from 'react';
import { Mail, Phone, Award, Users } from 'lucide-react';
import type { Advisor } from '../types';

const About: React.FC = () => {
  const advisors: Advisor[] = [
    {
      id: '1',
      name: 'Sarah Thompson',
      title: 'Senior Financial Advisor',
      photo: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
      email: 'sarah.thompson@oldmutual.co.za',
      phone: '042 293 1235',
      specialties: ['Retirement Planning', 'Investment Strategies', 'Estate Planning']
    },
    {
      id: '2',
      name: 'Michael van der Merwe',
      title: 'Branch Manager & Investment Specialist',
      photo: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
      email: 'michael.vandermerwe@oldmutual.co.za',
      phone: '042 293 1236',
      specialties: ['Business Insurance', 'Employee Benefits', 'Risk Management']
    },
    {
      id: '3',
      name: 'Priya Patel',
      title: 'Personal Financial Advisor',
      photo: 'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
      email: 'priya.patel@oldmutual.co.za',
      phone: '042 293 1237',
      specialties: ['Life Insurance', 'Short-term Insurance', 'Financial Planning']
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 rounded-full px-6 py-3 mb-6">
            <Users className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-semibold">Our Team</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Meet Your Financial Advisors
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Our experienced team of financial professionals is dedicated to helping you achieve your financial goals 
            with personalized advice and proven strategies.
          </p>
        </div>

        {/* Advisors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {advisors.map((advisor) => (
            <div
              key={advisor.id}
              className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 overflow-hidden"
            >
              {/* Photo */}
              <div className="aspect-w-4 aspect-h-3 overflow-hidden">
                <img
                  src={advisor.photo}
                  alt={advisor.name}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Content */}
              <div className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{advisor.name}</h3>
                  <p className="text-emerald-600 font-semibold text-lg">{advisor.title}</p>
                </div>
                
                {/* Specialties */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Award className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Specialties</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {advisor.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="text-sm bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Contact */}
                <div className="space-y-3">
                  <a
                    href={`mailto:${advisor.email}`}
                    className="flex items-center space-x-3 text-gray-600 hover:text-emerald-600 transition-colors duration-200 group/email"
                  >
                    <Mail className="w-5 h-5 group-hover/email:scale-110 transition-transform" />
                    <span className="font-medium">{advisor.email}</span>
                  </a>
                  <a
                    href={`tel:${advisor.phone}`}
                    className="flex items-center space-x-3 text-gray-600 hover:text-emerald-600 transition-colors duration-200 group/phone"
                  >
                    <Phone className="w-5 h-5 group-hover/phone:scale-110 transition-transform" />
                    <span className="font-medium">{advisor.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl">
            <div className="text-4xl md:text-5xl font-bold text-emerald-600 mb-3">25+</div>
            <div className="text-gray-700 font-medium">Years Combined Experience</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl">
            <div className="text-4xl md:text-5xl font-bold text-emerald-600 mb-3">1000+</div>
            <div className="text-gray-700 font-medium">Satisfied Clients</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl">
            <div className="text-4xl md:text-5xl font-bold text-emerald-600 mb-3">R500M+</div>
            <div className="text-gray-700 font-medium">Assets Under Management</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl">
            <div className="text-4xl md:text-5xl font-bold text-emerald-600 mb-3">100%</div>
            <div className="text-gray-700 font-medium">Compliance Record</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;