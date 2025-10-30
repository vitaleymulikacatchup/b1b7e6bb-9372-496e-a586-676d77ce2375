import React from 'react';
import { X } from 'lucide-react';

const CookieModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center modal-overlay">
      <div className="bg-white rounded-2xl p-8 max-w-md mx-4 modal-content relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        
        <div className="text-center">
          <img 
            src="/images/starbucks-logo.png" 
            alt="Starbucks" 
            className="h-12 w-12 mx-auto mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Налаштування файлів cookie
          </h3>
          <p className="text-gray-600 text-sm mb-6">
            Ми використовуємо файли cookie для покращення вашого досвіду користування сайтом, аналізу трафіку та персоналізації контенту. Натискаючи "Прийняти всі", ви погоджуєтесь на використання всіх файлів cookie.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button 
              onClick={onClose}
              className="btn-primary flex-1"
            >
              Прийняти всі
            </button>
            <button 
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Налаштувати
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieModal;