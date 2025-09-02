import React, { useState } from 'react';
import { Calendar, User, Mail, Phone, MessageSquare, CheckCircle, Shield } from 'lucide-react';
import type { ConsultationFormData } from '../types';

const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    name: '',
    email: '',
    phone: '',
    preferredService: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    'Investments & Retirement Planning',
    'Wills & Estate Planning',
    'Short-Term Insurance',
    'Risk Products (Life, Disability, Severe Illness)',
    'Employee Benefits',
    'General Financial Advice'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        preferredService: '',
        message: ''
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (isSubmitted) {
    return (
      <section id="consultation" className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 p-12 text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-emerald-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h3>
            <p className="text-xl text-gray-600 mb-6">
              Your consultation request has been received. We'll contact you within 24 hours to schedule your free consultation.
            </p>
            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
              <p className="text-emerald-800 font-medium">
                In the meantime, feel free to call us directly at <span className="font-bold">042 293 1234</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="consultation" className="py-24 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 rounded-full px-6 py-3 mb-6">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-semibold">Book Consultation</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Book Your Free Consultation
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Take the first step towards securing your financial future. Our expert advisors are ready to help.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/30 p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name and Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="name" className="block text-base font-semibold text-gray-700 mb-3">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span>Full Name</span>
                  </div>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 text-lg"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-base font-semibold text-gray-700 mb-3">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-5 h-5" />
                    <span>Email Address</span>
                  </div>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 text-lg"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            {/* Phone and Service Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="phone" className="block text-base font-semibold text-gray-700 mb-3">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-5 h-5" />
                    <span>Phone Number</span>
                  </div>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 text-lg"
                  placeholder="082 123 4567"
                />
              </div>
              
              <div>
                <label htmlFor="preferredService" className="block text-base font-semibold text-gray-700 mb-3">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Preferred Service</span>
                  </div>
                </label>
                <select
                  id="preferredService"
                  name="preferredService"
                  value={formData.preferredService}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 text-lg"
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-base font-semibold text-gray-700 mb-3">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5" />
                  <span>Additional Message (Optional)</span>
                </div>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 text-lg"
                placeholder="Tell us about your financial goals or any specific questions you have..."
              />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                className="group bg-emerald-600 hover:bg-emerald-700 text-white px-16 py-5 rounded-full text-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center space-x-3 mx-auto"
              >
                <span>Book Your Free Consultation</span>
                <Calendar className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </button>
              
              <p className="text-base text-gray-500 mt-6 font-medium">
                We'll contact you within 24 hours to schedule your consultation
              </p>
            </div>
          </form>
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/30 shadow-lg">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-6 h-6 text-emerald-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-3 text-xl">Free Consultation</h4>
            <p className="text-gray-600">No obligation, 45-minute session to discuss your financial goals</p>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/30 shadow-lg">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <User className="w-6 h-6 text-emerald-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-3 text-xl">Expert Advisors</h4>
            <p className="text-gray-600">Qualified professionals with 25+ years of combined experience</p>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/30 shadow-lg">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-6 h-6 text-emerald-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-3 text-xl">Tailored Solutions</h4>
            <p className="text-gray-600">Personalized financial strategies designed for your unique situation</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationForm;