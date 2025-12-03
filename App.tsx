import React from 'react';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { BonusesSection } from './components/BonusesSection';
import { PricingCTA } from './components/PricingCTA';
import { Footer } from './components/Footer';

function App() {
  const scrollToPricing = () => {
    const pricingSection = document.getElementById('offer');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        // Fallback if ID is missing, just scroll to bottom area
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Hero onCtaClick={scrollToPricing} />
      <ProblemSection />
      <SolutionSection />
      <BonusesSection />
      <div id="offer">
        <PricingCTA onBuy={() => alert('Integración con plataforma de pago (Stripe/Hotmart/PayPal)')} />
      </div>
      <Footer />
    </div>
  );
}

export default App;