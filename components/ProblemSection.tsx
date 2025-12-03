import React from 'react';
import { Activity, AlertCircle, BatteryWarning, Brain, ThermometerSun } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const symptoms = [
    { icon: Activity, label: "Palpitaciones y Taquicardia", text: "Tu corazón late como si hubieras corrido una maratón, incluso estando sentada en el sofá." },
    { icon: Brain, label: "Niebla Mental y Ansiedad", text: "Sientes un 'motor interno' que no se apaga, impidiéndote descansar o pensar con claridad." },
    { icon: ThermometerSun, label: "Intolerancia al Calor", text: "Sudas excesivamente y sientes bochornos cuando los demás están cómodos." },
    { icon: BatteryWarning, label: "Agotamiento Extremo", text: "Estás cansada pero no puedes dormir. Un ciclo vicioso que te consume la energía." },
  ];

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl mb-6">
            ¿Te sientes atrapada en tu propio cuerpo?
          </h2>
          <p className="text-lg text-gray-600">
            No, no estás loca. Y no, no es "solo estrés". Lo que sientes es real, y miles de personas con hipertiroidismo viven este caos silencioso todos los días.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12 max-w-5xl mx-auto">
          {symptoms.map((item, idx) => (
            <div key={idx} className="flex items-start p-6 rounded-2xl bg-gray-50 border border-gray-100 transition-all hover:shadow-md">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <item.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="ml-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.label}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 mx-auto max-w-3xl bg-brand-50 rounded-2xl p-8 border border-brand-100 text-center">
          <div className="inline-flex items-center justify-center p-2 bg-brand-100 rounded-full mb-4">
            <AlertCircle className="h-6 w-6 text-brand-700" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            La medicación sola no es suficiente
          </h3>
          <p className="text-gray-700">
            Las pastillas ayudan a regular los niveles en sangre, pero rara vez abordan el <strong>estilo de vida inflamatorio</strong> que mantiene tu sistema nervioso en alerta máxima. Necesitas un enfoque integral.
          </p>
        </div>
      </div>
    </section>
  );
};