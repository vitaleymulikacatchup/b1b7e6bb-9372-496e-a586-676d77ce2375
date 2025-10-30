import React from 'react';
import { ArrowRight } from 'lucide-react';

const ProductShowcase = () => {
  const products = [
    {
      id: 1,
      name: "Pike Place® Roast",
      description: "Наша фірмова суміш з багатим, гладким смаком",
      image: "/images/pike-place.png",
      category: "Medium Roast"
    },
    {
      id: 2,
      name: "Veranda Blend®",
      description: "М'яке та збалансоване обсмаження для щоденного насолоди",
      image: "/images/veranda-blend.png",
      category: "Blonde Roast"
    },
    {
      id: 3,
      name: "Breakfast Blend",
      description: "Яскравий та живий смак для ідеального ранку",
      image: "/images/breakfast-blend.png",
      category: "Medium Roast"
    }
  ];

  return (
    <section className="py-20 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Відкрийте наші найпопулярніші сорти
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Від м'якого до насиченого - знайдіть свій ідеальний смак серед наших ретельно відібраних сумішей
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-center">
                <div className="mb-6">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="h-48 w-auto mx-auto object-contain"
                  />
                </div>
                <div className="mb-2">
                  <span className="inline-block bg-starbucks-green text-white text-xs font-medium px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-6">
                  {product.description}
                </p>
                <button className="inline-flex items-center text-starbucks-green font-medium hover:text-starbucks-dark-green transition-colors">
                  Дізнатися більше
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;