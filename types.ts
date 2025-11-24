
export enum Category {
  MOBILES = 'Mobiles',
  LAPTOPS = 'Laptops',
  ACCESSORIES = 'Accessories',
  GADGETS = 'Gadgets',
  SPARES = 'Spares'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Mapping to Lucide icons
  priceRange: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface LoyaltyTier {
  name: string;
  minPoints: number;
  maxPoints?: number;
  benefits: string[];
  color: string;
  iconName: string;
}
