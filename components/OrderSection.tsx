
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, ShoppingCart } from 'lucide-react';

const OrderSection: React.FC = () => {
  const whatsappUrl = "https://wa.me/1234567890?text=Hello! I'd like to place an order from Taste Town Kitchen.";

  return (
    <section className="py-24 bg-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[50px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 md:p-16 flex flex-col justify-center">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-stone-900 mb-6">
              Ordering is <br />
              <span className="text-red-600">Quick & Simple</span>
            </h2>
            <p className="text-stone-600 text-lg mb-10 leading-relaxed">
              Prefer to order directly? Call us or send a message on WhatsApp. We also partner with leading food delivery apps for your convenience.
            </p>
            
            <div className="space-y-6">
              <a 
                href="tel:+1234567890" 
                className="flex items-center gap-5 p-4 rounded-3xl bg-stone-50 hover:bg-stone-100 transition-colors group"
              >
                <div className="w-14 h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Phone size={28} />
                </div>
                <div>
                  <p className="text-stone-500 font-bold text-xs uppercase tracking-wider">Call to Order</p>
                  <p className="text-xl font-bold text-stone-900">+1 (234) 567-890</p>
                </div>
              </a>

              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-5 p-4 rounded-3xl bg-green-50 hover:bg-green-100 transition-colors group"
              >
                <div className="w-14 h-14 bg-green-500 text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <MessageCircle size={28} />
                </div>
                <div>
                  <p className="text-green-600 font-bold text-xs uppercase tracking-wider">WhatsApp Order</p>
                  <p className="text-xl font-bold text-stone-900">Message Now</p>
                </div>
              </a>
            </div>

            <div className="mt-12 pt-10 border-t border-stone-100">
              <p className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-6">Available On</p>
              <div className="flex flex-wrap gap-8 items-center grayscale opacity-60">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-orange-500 rounded-lg" />
                  <span className="font-bold text-xl">Swiggy</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-red-600 rounded-lg" />
                  <span className="font-bold text-xl">Zomato</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-600 rounded-lg" />
                  <span className="font-bold text-xl">UberEats</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative bg-red-600 overflow-hidden min-h-[400px]">
            <img
              src="https://picsum.photos/seed/order-now/800/1000"
              alt="Food Delivery"
              className="w-full h-full object-cover mix-blend-multiply opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-white">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-24 h-24 bg-white text-red-600 rounded-full flex items-center justify-center mb-8 shadow-2xl"
              >
                <ShoppingCart size={40} />
              </motion.div>
              <h3 className="text-3xl font-display font-bold mb-4">Hungry?</h3>
              <p className="text-red-100 font-medium mb-8">Download our mobile app for exclusive deals and real-time tracking.</p>
              <div className="flex gap-4">
                <button className="bg-white text-stone-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-red-50 transition-colors">
                  App Store
                </button>
                <button className="bg-white text-stone-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-red-50 transition-colors">
                  Play Store
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderSection;
