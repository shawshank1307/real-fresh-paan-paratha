/**
 * Core type definitions for the Premium Restaurant Digital Menu
 */

export type Language = 'en' | 'hi';

export type DietaryType = 
  | 'vegetarian' 
  | 'non-vegetarian' 
  | 'vegan' 
  | 'jain' 
  | 'gluten-free';

export type SpiceLevel = 0 | 1 | 2 | 3 | 4 | 5;

export type PortionSize = 'small' | 'medium' | 'large' | 'half' | 'full';

export type AvailabilityStatus = 'available' | 'sold-out' | 'limited' | 'seasonal';

export type SortOption = 'popular' | 'price-low' | 'price-high' | 'name' | 'newest';

export interface RestaurantInfo {
  id: string;
  name: string;
  logo: string;
  tagline: string;
  description: string;
  heroImage: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  googleMapsUrl: string;
  openingHours: OpeningHours;
  socialMedia: SocialMediaLinks;
  theme: RestaurantTheme;
}

export interface OpeningHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  open: string; // "11:00"
  close: string; // "23:00"
  closed: boolean;
}

export interface SocialMediaLinks {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  youtube?: string;
}

export interface RestaurantTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontHeading: string;
  fontBody: string;
}

export interface Advertisement {
  id: string;
  type: 'banner' | 'sponsored' | 'promotion' | 'chef-special';
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
  ctaText?: string;
  startDate: string; // ISO date
  endDate: string; // ISO date
  placement: 'cover' | 'menu-page' | 'category-page' | 'item-detail' | 'cart';
  priority: number;
  isActive: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  image: string;
  icon: string;
  displayOrder: number;
  isActive: boolean;
  parentCategoryId?: string;
  subCategories?: MenuCategory[];
}

export interface FoodItem {
  id: string;
  categoryId: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  shortDescription: string;
  shortDescriptionHi: string;
  price: number;
  originalPrice?: number;
  images: string[];
  portionSize: PortionSize;
  portionSizeHi: string;
  dietary: DietaryType[];
  spiceLevel: SpiceLevel;
  prepTimeMinutes: number;
  allergens: string[];
  allergensHi: string[];
  customizations: CustomizationOption[];
  isBestseller: boolean;
  isChefRecommendation: boolean;
  isAvailable: boolean;
  availabilityStatus: AvailabilityStatus;
  tags: string[];
  displayOrder: number;
  calories?: number;
  nutritionalInfo?: NutritionalInfo;
}

export interface CustomizationOption {
  id: string;
  name: string;
  nameHi: string;
  type: 'single' | 'multiple' | 'quantity';
  required: boolean;
  options: CustomizationChoice[];
}

export interface CustomizationChoice {
  id: string;
  name: string;
  nameHi: string;
  priceAdjustment: number;
  isDefault: boolean;
  isAvailable: boolean;
}

export interface NutritionalInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
}

export interface CartItem {
  id: string;
  foodItem: FoodItem;
  quantity: number;
  selectedCustomizations: Record<string, string[]>; // customizationId -> choiceIds
  specialInstructions?: string;
  addedAt: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  serviceCharge: number;
  discount: number;
  total: number;
  currency: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  cart: Cart;
  customerInfo: CustomerInfo;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  tableNumber?: string;
  specialInstructions?: string;
  createdAt: string;
  estimatedReadyTime?: string;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  email?: string;
}

export interface SearchResult {
  items: FoodItem[];
  categories: MenuCategory[];
  totalCount: number;
  query: string;
  filters: SearchFilters;
}

export interface SearchFilters {
  categories: string[];
  dietary: DietaryType[];
  priceRange: [number, number];
  spiceLevel: SpiceLevel[];
  availability: AvailabilityStatus[];
  sortBy: SortOption;
}

export interface RecentlyViewedItem {
  foodItemId: string;
  viewedAt: string;
}

export interface UserPreferences {
  language: Language;
  currency: string;
  dietaryPreferences: DietaryType[];
  spicePreference: SpiceLevel;
  reducedMotion: boolean;
  highContrast: boolean;
  fontSize: 'small' | 'medium' | 'large';
}

export interface AppState {
  currentView: 'cover' | 'menu' | 'item-detail' | 'cart' | 'checkout' | 'search' | 'info';
  currentCategoryId?: string;
  currentPageIndex: number;
  cart: Cart;
  recentlyViewed: RecentlyViewedItem[];
  preferences: UserPreferences;
  isBookOpen: boolean;
  isAnimating: boolean;
}

export interface SEOData {
  title: string;
  description: string;
  image: string;
  url: string;
  type: 'website' | 'article';
}