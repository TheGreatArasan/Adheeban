
import { Category, Product, Project, Service, LoyaltyTier } from './types';

export const BUSINESS_INFO = {
  name: "ADHEEBAN INFO TECH",
  founder: "Mr. Arasan",
  location: "Tiruppur, Tamil Nadu",
  tagline: "Your Trusted Partner for Mobile & Laptop Solutions",
  contact: {
    phone: "+91 98765 43210", // Placeholder
    email: "contact@adheeban.tech",
    address: "123 Tech Park, Tiruppur, TN, India"
  },
  stats: [
    { label: "Happy Customers", value: "1000+" },
    { label: "Devices Repaired", value: "5000+" },
    { label: "Years Experience", value: "8+" },
  ]
};

export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    name: "Silver",
    minPoints: 0,
    maxPoints: 999,
    benefits: ["Earn 1 Point per ₹100", "Access to Basic Support"],
    color: "bg-slate-200 text-slate-700",
    iconName: "Shield"
  },
  {
    name: "Gold",
    minPoints: 1000,
    maxPoints: 4999,
    benefits: ["Earn 2 Points per ₹100", "5% Off on Services", "Priority Repair Queue"],
    color: "bg-yellow-100 text-yellow-700",
    iconName: "Award"
  },
  {
    name: "Platinum",
    minPoints: 5000,
    benefits: ["Earn 3 Points per ₹100", "10% Off on Services", "Free Pickup & Drop", "Dedicated Support Manager"],
    color: "bg-indigo-100 text-indigo-700",
    iconName: "Crown"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'iPhone 13 (Refurbished)',
    category: Category.MOBILES,
    price: 45000,
    description: 'Certified refurbished with 6 month warranty.',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p2',
    name: 'Dell XPS 13 Screen Guard',
    category: Category.ACCESSORIES,
    price: 499,
    description: 'Matte finish anti-glare screen protector.',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785667771b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p3',
    name: 'MacBook Air M1',
    category: Category.LAPTOPS,
    price: 82900,
    description: 'Supercharged by M1. Power. It’s in the Air.',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p4',
    name: 'USB-C Fast Charger 20W',
    category: Category.ACCESSORIES,
    price: 1200,
    description: 'Compatible with iPhone and Android devices.',
    image: 'https://images.unsplash.com/photo-1620783770629-122b78e8c1ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p5',
    name: 'Gaming Mouse',
    category: Category.GADGETS,
    price: 999,
    description: 'RGB lighting with adjustable DPI.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p6',
    name: 'Samsung 500GB SSD',
    category: Category.SPARES,
    price: 4500,
    description: 'High speed storage upgrade for laptops.',
    image: 'https://images.unsplash.com/photo-1597872252721-24642f56f47b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Mobile Screen Replacement',
    description: 'Original quality displays for iPhone, Samsung, OnePlus.',
    iconName: 'Smartphone',
    priceRange: '₹1500 - ₹12000'
  },
  {
    id: 's2',
    title: 'Laptop Chip-Level Service',
    description: 'Motherboard repair, IC replacement, Water damage fix.',
    iconName: 'Cpu',
    priceRange: '₹800 - ₹5000'
  },
  {
    id: 's3',
    title: 'OS & Software Installation',
    description: 'Windows, MacOS, Linux installation and data recovery.',
    iconName: 'Save',
    priceRange: '₹500+'
  },
  {
    id: 's4',
    title: 'Battery Replacement',
    description: 'High capacity batteries for all mobile and laptop models.',
    iconName: 'BatteryCharging',
    priceRange: '₹800 - ₹4000'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'pr1',
    title: 'Advanced Chip Repair Lab',
    category: 'Infrastructure',
    description: 'State-of-the-art facility for micro-soldering.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a783?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pr2',
    title: 'Corporate IT Maintenance',
    category: 'Service Contract',
    description: 'Annual maintenance for a 50+ system corporate office.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pr3',
    title: 'Data Recovery Success',
    category: 'Technical',
    description: 'Recovered 1TB critical data from a crashed server.',
    image: 'https://images.unsplash.com/photo-1558494949-efc535b5c47c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  }
];
