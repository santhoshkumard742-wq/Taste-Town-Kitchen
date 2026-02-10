
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MENU_ITEMS } from '../constants';
import { Plus } from 'lucide-react';

const MenuHighlights: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Pizza', 'Burgers', 'Main', 'Healthy', 'Asian', 'Desserts'];

  const filteredItems = filter === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-red-600 font-bold tracking-widest uppercase text-sm"
          >
            Popular Menu
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-extrabold text-stone-900 mt-2 mb-6"
          >
            Our Most Loved Dishes
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === cat 
                  ? 'bg-red-600 text-white shadow-lg' 
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemAnim}
              whileHover={{ y: -10 }}
              className="group bg-stone-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {item.badge && (
                  <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {item.badge}
                  </span>
                )}
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-stone-900 font-bold px-3 py-1 rounded-lg">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-stone-900 mb-2">
                  {item.name}
                </h3>
                <p className="text-stone-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={14} className="text-amber-400" fill="currentColor" />
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-red-600 text-white rounded-2xl shadow-lg shadow-red-600/20"
                  >
                    <Plus size={20} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-16 text-center">
          <button className="text-red-600 font-bold border-b-2 border-red-600 pb-1 hover:text-red-700 hover:border-red-700 transition-colors">
            Explore Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

// Internal Helper for Menu (Star Icon)
// Fixed: Explicitly typed as React.FC to allow 'key' prop when mapped
const Star: React.FC<{ size: number, className?: string, fill?: string }> = ({ size, className, fill }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill={fill || "none"} 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export default MenuHighlights;
