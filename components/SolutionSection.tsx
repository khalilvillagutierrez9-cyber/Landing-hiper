import React from 'react';
import { BookOpen, Check, Leaf, ShieldCheck, Zap } from 'lucide-react';

export const SolutionSection: React.FC = () => {
  return (
    <section className="py-20 bg-calm-100 relative overflow-hidden" id="solution">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Visual Representation of Product */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute inset-0 bg-brand-200 rounded-full blur-3xl opacity-30 transform scale-90"></div>
            <div className="relative bg-white p-4 rounded-xl shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500 border border-gray-200">
               {/* Placeholder for Ebook Cover - Using a stylized div approach */}
               <div className="aspect-[3/4] bg-gradient-to-br from-brand-600 to-brand-800 rounded-lg flex flex-col items-center justify-center p-8 text-white text-center">
                  <span className="text-brand-200 font-serif tracking-widest text-sm uppercase mb-4">La Guía Definitiva</span>
                  <h3 className="font-serif text-4xl font-bold mb-2">Estabilización y Calma</h3>
                  <p className="text-brand-100 text-sm mb-8">Para Hipertiroidismo</p>
                  <div className="w-16 h-1 bg-white/30 rounded-full mb-8"></div>
                  <BookOpen className="w-16 h-16 text-white/80" />
                  <p className="mt-auto text-xs text-white/60">Edición Digital Premium</p>
               </div>
            </div>
          </div>

          {/* Copy */}
          <div className="w-full lg:w-1/2">
            <span className="text-brand-600 font-bold tracking-wider text-sm uppercase">Presentamos la solución</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
              El Mapa de Ruta para Apagar el Fuego Interno
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              La <em>"Guía de Estabilización y Calma"</em> no es otro libro médico aburrido. Es un manual práctico, diseñado para leerse en una tarde y aplicarse toda la vida. Descubre cómo nutrir tu tiroides y calmar tu sistema nervioso.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "La lista exacta de alimentos que 'apagan' la inflamación.",
                "Técnicas de respiración SOS para detener palpitaciones en minutos.",
                "Cómo dormir profundamente aunque tengas el metabolismo acelerado.",
                "Suplementación segura explicada sin jerga médica compleja.",
                "Rutinas matutinas para empezar el día sin ansiedad."
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mt-1">
                    <Check className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="ml-3 text-gray-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-4 border-t border-gray-200 pt-8">
              <div className="text-center">
                <Leaf className="mx-auto h-8 w-8 text-brand-600 mb-2" />
                <p className="text-sm font-semibold text-gray-900">100% Natural</p>
              </div>
              <div className="text-center">
                <ShieldCheck className="mx-auto h-8 w-8 text-brand-600 mb-2" />
                <p className="text-sm font-semibold text-gray-900">Basado en Ciencia</p>
              </div>
              <div className="text-center">
                <Zap className="mx-auto h-8 w-8 text-brand-600 mb-2" />
                <p className="text-sm font-semibold text-gray-900">Acción Rápida</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};