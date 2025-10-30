import React from 'react';

const CoffeeSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <div className="flex space-x-8">
              <button className="text-starbucks-green font-semibold text-lg border-b-2 border-starbucks-green pb-2">
                Кава
              </button>
              <button className="text-gray-500 font-semibold text-lg hover:text-starbucks-green transition-colors pb-2">
                Рецепти
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-16">
          <div className="w-32 h-32 bg-starbucks-green rounded-full flex items-center justify-center">
            <img 
              src="/images/coffee-bean-icon.png" 
              alt="Coffee Bean" 
              className="w-16 h-16"
            />
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Досконалість у кожній чашці
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Більше 50 років ми обираємо найкращі кавові зерна з усього світу та обсмажуємо їх з особливою увагою до деталей. Тепер ви можете насолоджуватися цим неперевершеним смаком вдома.
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            Дізнатися про наш процес
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoffeeSection;