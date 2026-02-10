
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Mail, ExternalLink } from 'lucide-react';

const LocationContact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <span className="text-red-600 font-bold tracking-widest uppercase text-sm">Find Us</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-stone-900 mt-2 mb-8">
              Visit Our Kitchen
            </h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-red-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-stone-900 mb-1">Our Address</h4>
                  <p className="text-stone-600 leading-relaxed">
                    123 Culinary Lane, Food District<br />
                    Downtown, Taste City 54321
                  </p>
                  <button className="mt-2 text-red-600 font-bold flex items-center gap-1 text-sm hover:underline">
                    Get Directions <ExternalLink size={14} />
                  </button>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-red-600">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-stone-900 mb-1">Opening Hours</h4>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-stone-600">
                    <p>Mon - Thu:</p>
                    <p className="font-semibold text-stone-900">11:00 AM - 10:00 PM</p>
                    <p>Fri - Sat:</p>
                    <p className="font-semibold text-stone-900">11:00 AM - 11:30 PM</p>
                    <p>Sunday:</p>
                    <p className="font-semibold text-stone-900">12:00 PM - 10:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-red-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-stone-900 mb-1">Email Us</h4>
                  <p className="text-stone-600">hello@tastetownkitchen.com</p>
                  <p className="text-stone-600">events@tastetownkitchen.com</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="h-[500px] rounded-[40px] overflow-hidden shadow-xl relative border-8 border-stone-50"
          >
            {/* Google Maps Placeholder */}
            <div className="w-full h-full bg-stone-200 relative">
               <div className="absolute inset-0 flex items-center justify-center flex-col p-8 text-center">
                 <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-red-600 mb-4 shadow-lg animate-bounce">
                    <MapPin size={32} />
                 </div>
                 <p className="text-stone-800 font-bold text-lg mb-2">Google Map Embed Location</p>
                 <p className="text-stone-500 text-sm max-w-xs">Map will be rendered here. Centered at Taste Town Kitchen HQ.</p>
               </div>
               <img 
                 src="https://picsum.photos/seed/map/800/600" 
                 className="w-full h-full object-cover opacity-30 pointer-events-none" 
                 alt="Map" 
               />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationContact;
