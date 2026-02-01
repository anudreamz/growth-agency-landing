
export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: string;
  trend: string;
}

export interface PricingTier {
  name: string;
  description: string;
  bestFor: string;
  price: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  stars: number;
}

export interface GrowthAnalysis {
  headline: string;
  strategy: string;
  recommendedBudget: string;
  expectedRoas: string;
}
