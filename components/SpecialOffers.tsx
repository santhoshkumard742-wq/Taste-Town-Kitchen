
import React from 'react';
import { motion } from 'framer-motion';
import { Tag, Clock, ChevronRight } from 'lucide-react';
import { OFFERS } from '../constants';

const SpecialOffers: React.FC = () => {
  return (
    <section id="offers" className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-red-600 font-bold tracking-widest uppercase text-sm"
            >
              Today's Special
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-display text-4xl md:text-5xl font-extrabold text-stone-900 mt-2"
            >
              Don't Miss Our Incredible Offers
            </motion.h2>
          </div>
          <button className="flex items-center gap-2 text-red-600 font-bold group">
            View All Deals
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {OFFERS.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[40px] p-8 flex flex-col md:flex-row gap-8 items-center border border-stone-100 shadow-sm relative overflow-hidden group"
            >
              {/* Image Circle Background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-500" />
              
              <div className="w-full md:w-48 h-48 flex-shrink-0 rounded-3xl overflow-hidden shadow-lg border-4 border-white">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-600 rounded-full text-xs font-bold mb-4">
                  <Tag size={12} />
                  SPECIAL DEAL
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-2">{offer.title}</h3>
                <div className="text-4xl font-extrabold text-red-600 mb-4">{offer.discount}</div>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="bg-stone-100 border border-dashed border-stone-300 px-4 py-2 rounded-xl">
                    <span className="text-stone-500 text-xs font-bold block uppercase tracking-wider">Use Code</span>
                    <span className="text-stone-900 font-bold font-mono text-lg">{offer.code}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-stone-400 text-sm">
                    <Clock size={16} />
                    {offer.expiry}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
