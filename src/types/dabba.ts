export type PageRoute = 'home' | 'menu' | 'plans' | 'story' | 'contact' | 'cart';

export type FoodCategory =
  | 'All'
  | 'North Indian Meals'
  | 'South Indian Meals'
  | 'Gujarati Thalis'
  | 'Maharashtrian Meals'
  | 'Healthy Meals'
  | 'Special Combos';

export type IllustrationVariant = 'rajma' | 'millet' | 'combo' | 'paneer';

export interface DishItem {
  id: string;
  name: string;
  category: Exclude<FoodCategory, 'All'>;
  description: string;
  price: number;
  isVeg: boolean;
  isDailySpecial?: boolean;
  isJainAvailable?: boolean;
  isHighProtein?: boolean;
  portionInfo: string;
  calories: string;
  ingredients: string[];
  image?: string;
  illustrationVariant?: IllustrationVariant;
  featuredOnHome?: boolean;
}

export interface SubscriptionPlanConfig {
  id: 'daily' | 'weekly' | 'monthly';
  title: string;
  tagline: string;
  badgeNote: string;
  basePricePerMeal: number;
  dayOptions: number[];
  defaultDays: number;
  features: string[];
}

export interface CartItem {
  id: string;
  type: 'dish' | 'subscription';
  name: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  illustrationVariant?: IllustrationVariant;
  meta?: {
    planId?: 'daily' | 'weekly' | 'monthly';
    days?: number;
    mealTime?: string;
    dietary?: string;
    startDate?: string;
    address?: string;
  };
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  favoriteDish: string;
  initials: string;
  accentColor: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  savedAddress: string;
}
