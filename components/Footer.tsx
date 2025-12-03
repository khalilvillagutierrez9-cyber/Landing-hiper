import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 py-12 border-t border-gray-200">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm mb-4">
          © {new Date().getFullYear()} Guía de Estabilización y Calma. Todos los derechos reservados.
        </p>
        <p className="text-gray-400 text-xs max-w-2xl mx-auto leading-relaxed">
          Descargo de responsabilidad: Este producto no sustituye el consejo médico profesional. 
          Siempre consulta a tu endocrinólogo antes de realizar cambios drásticos en tu dieta o estilo de vida. 
          Los resultados pueden variar de una persona a otra.
        </p>
        <div className="mt-6 flex justify-center space-x-6">
          <a href="#" className="text-gray-400 hover:text-gray-600 text-xs underline">Política de Privacidad</a>
          <a href="#" className="text-gray-400 hover:text-gray-600 text-xs underline">Términos y Condiciones</a>
          <a href="#" className="text-gray-400 hover:text-gray-600 text-xs underline">Contacto</a>
        </div>
      </div>
    </footer>
  );
};