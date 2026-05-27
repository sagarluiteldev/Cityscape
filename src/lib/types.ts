export interface NavItem {
  label: string;
  href: string;
  subtitle?: string;
}

export interface ReviewData {
  id: string;
  name: string;
  rating: number;
  avatar: string;
  reviewText: string;
  date?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  title?: string;
  description?: string;
}

export interface PricingTier {
  id: string;
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaUrl: string;
  isPopular?: boolean;
}

export interface FeatureBlock {
  id: string;
  title: string;
  description: string;
  icon?: string; // Icon SVG path or name
}
