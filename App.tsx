
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuHighlights from './components/MenuHighlights';
import WhyChooseUs from './components/WhyChooseUs';
import SpecialOffers from './components/SpecialOffers';
import Testimonials from './components/Testimonials';
import OrderSection from './components/OrderSection';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <MenuHighlights />
        <WhyChooseUs />
        <SpecialOffers />
        <Testimonials />
        <OrderSection />
        <LocationContact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
