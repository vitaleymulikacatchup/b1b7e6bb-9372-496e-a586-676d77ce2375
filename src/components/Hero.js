import React from 'react';

const Hero = () => {
  return (
    <section className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-background.jpg" 
          alt="Starbucks Coffee Products" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Starbucks<br />at Home
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
          Насолоджуйтесь улюбленою кавою Starbucks® у зручності власного дому
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary text-lg px-8 py-4">
            Дізнатися більше
          </button>
          <button className="btn-secondary text-lg px-8 py-4 bg-white bg-opacity-20 border-white text-white hover:bg-white hover:text-starbucks-green">
            Переглянути продукти
          </button>
        </div>
      </div>

      {/* Product Images Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-5">
        <div className="flex justify-center items-end space-x-4 pb-8">
          <img 
            src="/images/product-1.png" 
            alt="Starbucks Pike Place" 
            className="h-32 md:h-48 object-contain product-shadow"
          />
          <img 
            src="/images/product-2.png" 
            alt="Starbucks Veranda" 
            className="h-36 md:h-52 object-contain product-shadow"
          />
          <img 
            src="/images/product-3.png" 
            alt="Starbucks Breakfast" 
            className="h-32 md:h-48 object-contain product-shadow"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;