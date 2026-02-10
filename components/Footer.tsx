
import React from 'react';
import { Instagram, Facebook, Twitter, Youtube, Send } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <span className="font-display text-2xl font-extrabold text-white tracking-tight block mb-6">
              TASTE<span className="text-red-500">TOWN</span>
            </span>
            <p className="text-stone-400 mb-8 leading-relaxed">
              Bringing gourmet flavors straight to your table. Quality, taste, and happiness in every single bite.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-red-500 transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-red-500 transition-colors">Our Menu</a></li>
              <li><a href="#about" className="hover:text-red-500 transition-colors">Our Story</a></li>
              <li><a href="#offers" className="hover:text-red-500 transition-colors">Special Offers</a></li>
              <li><a href="#contact" className="hover:text-red-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Popular Dishes</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-red-500 transition-colors">Truffle Pizza</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Wagyu Burgers</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Sushi Platter</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Spicy Ramen</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Vegan Salads</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-stone-400 mb-6 text-sm">Join our mailing list for weekly deals and new menu alerts.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-stone-600 focus:outline-none focus:border-red-600 transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
          <p>© {currentYear} Taste Town Kitchen. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
