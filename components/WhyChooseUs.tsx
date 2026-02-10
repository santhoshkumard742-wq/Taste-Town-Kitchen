
import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Truck, ShieldCheck, Soup } from 'lucide-react';
import { FEATURES } from '../constants';

const ICON_MAP: Record<string, any> = {
  ChefHat,
  Truck,
  ShieldCheck,
  Soup
};

const WhyChooseUs: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-red-600 text-white overflow-hidden relative">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-red-200 font-bold tracking-widest uppercase text-sm"
            >
              Our Philosophy
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-display text-4xl md:text-5xl font-extrabold mt-2 mb-8"
            >
              Why Taste Town Kitchen is the Choice of Foodies
            </motion.h2>
            <p className="text-red-100 text-lg mb-12 leading-relaxed opacity-90">
              We believe food should do more than just satisfy hunger. It should be an experience that nourishes your soul and delights your senses.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {FEATURES.map((feature, idx) => {
                const Icon = ICON_MAP[feature.icon];
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex flex-col gap-4"
                  >
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                      <Icon size={32} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-red-100 text-sm leading-relaxed opacity-80">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-white/20 rounded-[60px]" />
              <img
                src="https://picsum.photos/seed/chef-work/600/800"
                alt="Our Kitchen"
                className="w-full h-auto rounded-[40px] shadow-2xl"
              />
              <div className="absolute bottom-8 -left-8 bg-white text-stone-900 p-8 rounded-3xl shadow-2xl max-w-xs">
                <p className="font-display text-4xl font-extrabold text-red-600 mb-1">100%</p>
                <p className="font-bold text-lg mb-2">Natural & Fresh</p>
                <p className="text-stone-500 text-sm">We strictly avoid artificial colors or preservatives in our recipes.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
