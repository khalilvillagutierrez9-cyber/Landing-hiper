export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface BonusItem {
  title: string;
  value: string;
  description: string;
  image?: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}