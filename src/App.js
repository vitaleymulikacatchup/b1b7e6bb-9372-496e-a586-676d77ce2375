import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import CoffeeSection from './components/CoffeeSection';
import Footer from './components/Footer';
import CookieModal from './components/CookieModal';

function App() {
  const [showCookieModal, setShowCookieModal] = useState(true);

  return (
    <div className="App">
      <Header />
      <Hero />
      <ProductShowcase />
      <CoffeeSection />
      <Footer />
      {showCookieModal && (
        <CookieModal onClose={() => setShowCookieModal(false)} />
      )}
    </div>
  );
}

export default App;