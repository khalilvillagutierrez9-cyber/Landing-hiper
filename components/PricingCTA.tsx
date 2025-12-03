import React from 'react';
import { ArrowRight, Lock, Star } from 'lucide-react';

interface PricingProps {
  onBuy: () => void;
}

export const PricingCTA: React.FC<PricingProps> = ({ onBuy }) => {
  return (
    <section className="py-20 bg-brand-900 text-white relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-800 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-teal-900 opacity-50 blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Todo lo que necesitas para recuperar tu calma</h2>
            <p className="text-brand-100 text-lg">Oferta por tiempo limitado.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Stack */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span>Ebook: Guía de Estabilización</span>
                <span className="font-semibold text-brand-200 line-through">$47.00</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span>Bonus 1: Menú 7 Días</span>
                <span className="font-semibold text-brand-200 line-through">$27.00</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span>Bonus 2: Lista de Compras</span>
                <span className="font-semibold text-brand-200 line-through">$15.00</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span>Bonus 3: Guía de Crisis SOS</span>
                <span className="font-semibold text-brand-200 line-through">$35.00</span>
              </div>
              
              <div className="pt-4 flex justify-between items-center text-xl">
                <span className="font-bold">Valor Total Real</span>
                <span className="font-bold text-brand-200 line-through">$124.00</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-white text-gray-900 rounded-2xl p-8 text-center shadow-xl transform scale-105 border-4 border-orange-200">
              <span className="text-sm uppercase font-bold text-gray-500 tracking-wider">Precio de oferta hoy</span>
              <div className="flex items-center justify-center my-4">
                <span className="text-6xl font-bold text-brand-900">$27</span>
                <span className="text-xl text-gray-500 font-medium self-end mb-2 ml-1">USD</span>
              </div>
              
              <button 
                onClick={onBuy}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-full text-lg shadow-lg transition-all hover:scale-105 flex items-center justify-center mb-4"
              >
                <span>Descargar Ahora</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              
              <div className="flex items-center justify-center text-xs text-gray-500 space-x-1">
                <Lock className="w-3 h-3" />
                <span>Pago 100% Seguro y Encriptado</span>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                 <div className="flex justify-center mb-2">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                 </div>
                 <p className="text-xs text-gray-500">
                    "Gracias a esta guía entendí mi cuerpo por primera vez." <br/> - <strong>María G.</strong>
                 </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};