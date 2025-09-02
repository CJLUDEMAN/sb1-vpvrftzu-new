import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">Get In Touch</h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
              Visit our Jeffreys Bay branch or contact us today to start your financial journey.
            </p>
            
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-xl">Branch Location</h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Shop 15, Jeffreys Bay Mall<br />
                    Corner of Diaz Road & Circular Drive<br />
                    Jeffreys Bay, 6330
                  </p>
                </div>
              </div>
              
              {/* Phone */}
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-xl">Phone</h3>
                  <a href="tel:0422931234" className="text-gray-300 hover:text-emerald-400 transition-colors text-lg">
                    042 293 1234
                  </a>
                </div>
              </div>
              
              {/* WhatsApp */}
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-xl">WhatsApp</h3>
                  <a 
                    href="https://wa.me/27829311234" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-emerald-400 transition-colors text-lg"
                  >
                    082 931 1234
                  </a>
                </div>
              </div>
              
              {/* Email */}
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-xl">Email</h3>
                  <a href="mailto:jeffreysbay@oldmutual.co.za" className="text-gray-300 hover:text-emerald-400 transition-colors text-lg">
                    jeffreysbay@oldmutual.co.za
                  </a>
                </div>
              </div>
              
              {/* Hours */}
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-xl">Business Hours</h3>
                  <div className="text-gray-300 space-y-1 text-lg">
                    <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
                    <p>Saturday: 9:00 AM - 1:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Map and Quick Actions */}
          <div className="space-y-10">
            {/* Map Placeholder */}
            <div className="bg-gray-800 rounded-3xl p-10 text-center border border-gray-700 shadow-xl">
              <MapPin className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Find Us</h3>
              <p className="text-gray-300 mb-6 text-lg">
                Located in the heart of Jeffreys Bay, easily accessible with ample parking.
              </p>
              <a
                href="https://maps.google.com/?q=Jeffreys+Bay+Mall+South+Africa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-200 transform hover:scale-105 shadow-lg text-lg"
              >
                <span>Get Directions</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            
            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <button
                onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-8 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Book Consultation
              </button>
              <button
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gray-800 hover:bg-gray-700 text-white p-8 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 border border-gray-700 shadow-xl"
              >
                Meet Our Advisors
              </button>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="mt-20 pt-12 border-t border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">OM</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">Old Mutual</h3>
                  <p className="text-emerald-400 font-medium">Jeffreys Bay Branch</p>
                </div>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed">
                Your trusted financial partner in the Eastern Cape, serving the community with integrity and expertise.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="font-bold mb-6 text-xl">Quick Links</h3>
              <div className="space-y-3">
                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-gray-400 hover:text-emerald-400 transition-colors font-medium text-lg"
                >
                  Our Services
                </button>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-gray-400 hover:text-emerald-400 transition-colors font-medium text-lg"
                >
                  Meet Our Team
                </button>
                <button
                  onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-gray-400 hover:text-emerald-400 transition-colors font-medium text-lg"
                >
                  Book Consultation
                </button>
                <button
                  onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-gray-400 hover:text-emerald-400 transition-colors font-medium text-lg"
                >
                  Client Stories
                </button>
              </div>
            </div>
            
            {/* Contact */}
            <div>
              <h3 className="font-bold mb-6 text-xl">Contact Info</h3>
              <div className="space-y-3 text-gray-400 text-lg">
                <p className="font-medium">042 293 1234</p>
                <p className="font-medium">jeffreysbay@oldmutual.co.za</p>
                <p className="font-medium">Jeffreys Bay Mall</p>
                <p className="font-medium">Mon-Fri: 8AM-5PM</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p className="text-lg">&copy; 2025 Old Mutual. All rights reserved. Jeffreys Bay Branch.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;