import React from 'react';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-starbucks-light-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <img 
              src="/images/starbucks-logo-white.png" 
              alt="Starbucks" 
              className="h-12 w-12 mb-6"
            />
            <p className="text-gray-300 mb-6 max-w-md">
              Starbucks at Home приносить вам улюблені смаки та якість Starbucks у зручності власного дому.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Швидкі посилання</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Про нас</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Наші продукти</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Рецепти</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Де купити</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Підтримка</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Зв'язатися з нами</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Доставка</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Повернення</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-wrap gap-6 mb-4 md:mb-0">
              <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Політика конфіденційності</a>
              <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Умови використання</a>
              <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Файли cookie</a>
              <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Доступність</a>
            </div>
            <p className="text-gray-400 text-sm">
              © 2024 Starbucks Corporation. Всі права захищені.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;