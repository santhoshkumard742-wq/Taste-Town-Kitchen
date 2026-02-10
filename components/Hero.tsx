
import React from 'react';
import { motion } from 'framer-motion';
// Fixed: Added Truck and ChefHat to the lucide-react imports
import { ArrowRight, Star, Truck, ChefHat } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-stone-50 pt-20">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-red-50 hidden lg:block rounded-l-[100px] z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-bold mb-6">
              <Star size={16} fill="currentColor" />
              Top Rated in Town
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-extrabold text-stone-900 leading-tight mb-6">
              Delicious Food, <br />
              <span className="text-red-600">Delivered Fresh</span>
            </h1>
            <p className="text-lg text-stone-600 mb-10 max-w-lg leading-relaxed">
              Experience the perfect blend of local fresh ingredients and world-class culinary skills. From our kitchen to your doorstep in 30 minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-red-600/30 flex items-center justify-center gap-2"
              >
                Order Now <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-stone-900 border-2 border-stone-200 px-8 py-4 rounded-full font-bold text-lg hover:border-red-600 transition-colors"
              >
                View Menu
              </motion.button>
            </div>
            
            <div className="mt-12 flex items-center gap-8">
              <div>
                <span className="block text-2xl font-bold text-stone-900">12k+</span>
                <span className="text-stone-500 text-sm">Happy Customers</span>
              </div>
              <div className="h-10 w-px bg-stone-200" />
              <div>
                <span className="block text-2xl font-bold text-stone-900">4.9/5</span>
                <span className="text-stone-500 text-sm">Customer Rating</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-[12px] border-white transform hover:rotate-2 transition-transform duration-500">
              <img
                src="https://picsum.photos/seed/hero-food/800/800"
                alt="Signature Dish"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating UI elements */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -top-10 -left-10 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 hidden sm:flex"
            >
              <div className="bg-green-100 p-2 rounded-full text-green-600">
                <Truck size={24} />
              </div>
              <div>
                <p className="text-xs text-stone-500 font-bold uppercase">Fast Delivery</p>
                <p className="text-sm font-bold text-stone-900">Within 30 Mins</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 hidden sm:flex"
            >
              <div className="bg-amber-100 p-2 rounded-full text-amber-600">
                <ChefHat size={24} />
              </div>
              <div>
                <p className="text-xs text-stone-500 font-bold uppercase">Expert Chefs</p>
                <p className="text-sm font-bold text-stone-900">Top Culinary Skills</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
