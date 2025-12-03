import React from 'react';
import { ChefHat, ListTodo, FileWarning } from 'lucide-react';
import { BonusItem } from '../types';

export const BonusesSection: React.FC = () => {
  const bonuses: BonusItem[] = [
    {
      title: "Bonus #1: Menú Calmante de 7 Días",
      value: "Valor: $27",
      description: "Olvídate de pensar qué comer. Un plan semanal diseñado específicamente para reducir la carga tiroidea y mejorar tu digestión.",
      image: "https://picsum.photos/400/300?grayscale&blur=2"
    },
    {
      title: "Bonus #2: Lista de Compras Inteligente",
      value: "Valor: $15",
      description: "Una checklist para llevar al supermercado. Sabrás exactamente qué pasillos evitar y cuáles son tus aliados de sanación.",
      image: "https://picsum.photos/401/300?grayscale&blur=2"
    },
    {
      title: "Bonus #3: Guía de Crisis (SOS)",
      value: "Valor: $35",
      description: "¿Ataque de ansiedad repentino? ¿Taquicardia? Protocolo de emergencia paso a paso para recuperar el control en 5 minutos.",
      image: "https://picsum.photos/402/300?grayscale&blur=2"
    }
  ];

  const getIcon = (index: number) => {
    switch(index) {
        case 0: return ChefHat;
        case 1: return ListTodo;
        default: return FileWarning;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-600 font-bold uppercase tracking-wider text-sm">Regalos Exclusivos</span>
          <h2 className="mt-2 text-3xl font-serif font-bold text-gray-900 sm:text-4xl">
            Acelera tus resultados con estos Bonus Gratuitos
          </h2>
          <p className="mt-4 text-gray-600">
            Diseñados para complementar tu lectura y darte herramientas prácticas de uso inmediato.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {bonuses.map((bonus, idx) => {
            const Icon = getIcon(idx);
            return (
              <div key={idx} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
                <div className="bg-brand-50 p-6 flex items-center justify-center h-48 relative">
                   {/* Abstract pattern bg */}
                   <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-400 to-transparent"></div>
                   <Icon className="w-20 h-20 text-brand-600 relative z-10" strokeWidth={1.5} />
                   <div className="absolute top-4 right-4 bg-brand-600 text-white text-xs font-bold px-2 py-1 rounded">
                     GRATIS
                   </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{bonus.title}</h3>
                  <p className="text-sm font-semibold text-brand-600 mb-4 line-through opacity-60">{bonus.value}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                    {bonus.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};