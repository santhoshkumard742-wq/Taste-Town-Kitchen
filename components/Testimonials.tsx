
import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-red-600 font-bold tracking-widest uppercase text-sm"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-extrabold text-stone-900 mt-2"
          >
            What Our Foodies Say
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-stone-50 p-10 rounded-[40px] relative border border-stone-100"
            >
              <Quote className="absolute top-8 right-8 text-stone-200" size={48} />
              
              <p className="text-lg text-stone-600 italic leading-relaxed mb-8 relative z-10">
                "{t.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-14 h-14 rounded-full border-2 border-white shadow-md object-cover"
                />
                <div>
                  <h4 className="font-bold text-stone-900">{t.name}</h4>
                  <p className="text-stone-500 text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center items-center gap-6">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map(i => (
              <img key={i} src={`https://picsum.photos/seed/${i + 20}/64/64`} className="w-12 h-12 rounded-full border-2 border-white object-cover shadow-sm" alt="Avatar" />
            ))}
            <div className="w-12 h-12 rounded-full border-2 border-white bg-red-600 flex items-center justify-center text-white font-bold text-xs shadow-sm">
              +5k
            </div>
          </div>
          <p className="text-stone-500 font-medium">Joined by 5,000+ happy customers</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
