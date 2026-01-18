
export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  span: 'normal' | 'large' | 'tall' | 'wide';
  tech: string[];
  client?: string;
  outcome?: string;
  link?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  platform: string;
  text: string;
  rating: number;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  tags: string[];
  tech: string[];
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface ServiceCategory {
  id: string;
  label: string;
  icon: any;
  title: string;
  description: string;
  skills: string[];
  highlights?: string[];
}

export interface Marketplace {
  name: string;
  url: string;
  color: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: any;
  color: string;
}
