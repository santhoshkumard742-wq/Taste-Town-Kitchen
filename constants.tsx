
import React from 'react';
import { ChefHat, Truck, ShieldCheck, Soup } from 'lucide-react';
import { MenuItem, Testimonial, Offer, Feature } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Mushroom Pizza',
    description: 'Fresh mushrooms, truffle oil, and mozzarella on sourdough crust.',
    price: 18.99,
    image: 'https://picsum.photos/seed/pizza1/600/400',
    category: 'Pizza',
    badge: 'Best Seller'
  },
  {
    id: '2',
    name: 'Wagyu Beef Burger',
    description: 'Juicy wagyu patty with caramelised onions and secret sauce.',
    price: 16.50,
    image: 'https://picsum.photos/seed/burger1/600/400',
    category: 'Burgers'
  },
  {
    id: '3',
    name: 'Garden Fresh Salad',
    description: 'Organic greens, cherry tomatoes, and honey mustard dressing.',
    price: 12.99,
    image: 'https://picsum.photos/seed/salad1/600/400',
    category: 'Healthy',
    badge: 'Vegan'
  },
  {
    id: '4',
    name: 'Spicy Ramen Bowl',
    description: 'Rich broth, handmade noodles, and spicy marinated pork.',
    price: 14.50,
    image: 'https://picsum.photos/seed/ramen1/600/400',
    category: 'Asian'
  },
  {
    id: '5',
    name: 'Grilled Salmon',
    description: 'Wild-caught salmon with asparagus and lemon butter sauce.',
    price: 22.00,
    image: 'https://picsum.photos/seed/fish1/600/400',
    category: 'Main'
  },
  {
    id: '6',
    name: 'Double Choco Brownie',
    description: 'Warm, gooey brownie topped with vanilla bean ice cream.',
    price: 8.99,
    image: 'https://picsum.photos/seed/dessert1/600/400',
    category: 'Desserts'
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'Fresh Ingredients',
    description: 'We source our produce daily from local organic farmers to ensure peak flavor.',
    icon: 'ChefHat'
  },
  {
    title: 'Authentic Taste',
    description: 'Traditional recipes passed down through generations with a modern twist.',
    icon: 'Soup'
  },
  {
    title: 'Hygienic Kitchen',
    description: 'Safety first. We maintain 5-star hygiene standards in all our cooking processes.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Fast Delivery',
    description: 'Your food arrives hot and fresh within 30 minutes. Guaranteed.',
    icon: 'Truck'
  }
];

export const OFFERS: Offer[] = [
  {
    id: 'o1',
    title: 'Midweek Madness',
    discount: '30% OFF',
    code: 'TASTE30',
    expiry: 'Expires Wed, 11PM',
    image: 'https://picsum.photos/seed/offer1/400/300'
  },
  {
    id: 'o2',
    title: 'Family Combo Pack',
    discount: 'Flat $15 OFF',
    code: 'FAMILYFUN',
    expiry: 'Weekend Special',
    image: 'https://picsum.photos/seed/offer2/400/300'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Johnson',
    role: 'Food Blogger',
    content: 'The Truffle Pizza is to die for! Easily the best delivery experience I have had this year.',
    avatar: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: 't2',
    name: 'Michael Chen',
    role: 'Local Resident',
    content: 'Consistency is key for me, and Taste Town Kitchen delivers every single time. 10/10.',
    avatar: 'https://picsum.photos/seed/user2/100/100'
  }
];
