export type PageRoute = 'home' | 'menu-and-order' | 'special-combos' | 'about-us' | 'reviews' | 'cart-checkout';

export interface MenuItem {
  id: string;
  name: string;
  category: 'smash' | 'combos' | 'sides' | 'shakes' | 'dips';
  categoryLabel?: string;
  price: number;
  originalPrice?: number;
  description: string;
  imageUrl: string;
  badge?: string;
  badgeType?: 'primary' | 'secondary' | 'tertiary' | 'error';
  prepTime?: string;
  calories: number;
  rating: number;
  reviewCount: number;
  heatLevel: 'mild' | 'spicy' | 'inferno' | 'none';
  isHalal: boolean;
  isCheeseHeavy: boolean;
  ingredients: string[];
}

export interface CustomizationOptions {
  patty: 'single' | 'double' | 'triple' | 'quadruple';
  bun: 'brioche' | 'charcoal' | 'lettuce';
  cheeses: string[];
  sauces: string[];
  addIns: string[];
  specialInstructions: string;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  basePrice: number;
  totalPrice: number;
  quantity: number;
  imageUrl: string;
  categoryTag?: string;
  optionsSummary?: string;
  customization?: Partial<CustomizationOptions>;
  specialInstructions?: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  tag: string;
  tagColor?: string;
  city: 'jakarta' | 'bali';
  address: string;
  hours: string;
  seats: string;
  imageUrl: string;
  mapQuery: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  location: string;
  date: string;
  rating: number;
  comment: string;
  avatarLetter?: string;
  avatarBg?: string;
  verified: boolean;
}
