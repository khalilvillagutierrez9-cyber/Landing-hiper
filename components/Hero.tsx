import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 to-white pb-16 pt-20 lg:pb-32 lg:pt-32">
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-sm">
            <span className="mr-2 h-2 w-2 rounded-full bg-brand-600 animate-pulse"></span>
            Método 100% Natural y Complementario
          </div>
          
          <h1 className="mb-6 font-serif text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl leading-tight">
            Silencia el <span className="text-brand-600 italic">Ruido Interno</span> de tu Hipertiroidismo y Recupera tu Vida
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-600 leading-relaxed">
            La guía paso a paso para estabilizar tus hormonas, reducir la ansiedad, frenar las palpitaciones y volver a sentirte tú misma, sin depender exclusivamente de la medicación.
          </p>
          
          <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <button 
              onClick={onCtaClick}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-orange-500 px-8 py-4 text-lg font-bold text-white shadow-xl transition-all hover:bg-orange-600 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300"
            >
              <span>Quiero Estabilizar mi Tiroides</span>
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center space-y-2 text-sm text-gray-500 sm:flex-row sm:space-x-6 sm:space-y-0">
            <div className="flex items-center">
              <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
              <span>Acceso Inmediato</span>
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
              <span>Garantía de 30 Días</span>
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
              <span>Compra Segura</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none opacity-40">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-teal-100 blur-3xl"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full bg-blue-100 blur-3xl"></div>
      </div>
    </section>
  );
};