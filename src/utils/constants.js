// src/utils/constants.js
export const APP_NAME = 'SkinGlow';
export const APP_DESCRIPTION = 'Beauté naturelle & soins premium';

export const CURRENCIES = {
  EUR: { symbol: '€', name: 'Euro' },
  USD: { symbol: '$', name: 'US Dollar' },
  GBP: { symbol: '£', name: 'British Pound' },
  MAD: { symbol: 'د.م.', name: 'Moroccan Dirham' }
};

export const LANGUAGES = [
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'ar', name: 'العربية', flag: '🇲🇦' }
];

export const CATEGORIES = [
  { id: 1, name: 'Soins Visage', slug: 'visage', icon: '🌸' },
  { id: 2, name: 'Soins Corps', slug: 'corps', icon: '🛁' },
  { id: 3, name: 'Soins Homme', slug: 'homme', icon: '🧔' },
  { id: 4, name: 'Maquillage', slug: 'maquillage', icon: '💄' },
  { id: 5, name: 'Parfums', slug: 'parfums', icon: '✨' },
  { id: 6, name: 'Accessoires', slug: 'accessoires', icon: '🎀' }
];

export const PRODUCT_TAGS = {
  NEW: { label: 'Nouveau', color: 'bg-green-500' },
  SALE: { label: 'Promo', color: 'bg-red-500' },
  BEST: { label: 'Best Seller', color: 'bg-yellow-500' },
  ECO: { label: 'Éco-friendly', color: 'bg-emerald-500' }
};

export const SHIPPING_METHODS = [
  { id: 'standard', name: 'Livraison Standard', price: 4.99, days: '3-5 jours' },
  { id: 'express', name: 'Livraison Express', price: 9.99, days: '1-2 jours' },
  { id: 'priority', name: 'Livraison Prioritaire', price: 19.99, days: '24h' }
];

export const PAYMENT_METHODS = [
  { id: 'card', name: 'Carte bancaire', icon: '💳' },
  { id: 'paypal', name: 'PayPal', icon: '🔵' },
  { id: 'apple', name: 'Apple Pay', icon: '' },
  { id: 'google', name: 'Google Pay', icon: 'G' }
];

export const SORT_OPTIONS = [
  { value: 'featured', label: 'En vedette' },
  { value: 'newest', label: 'Plus récents' },
  { value: 'price-low', label: 'Prix croissant' },
  { value: 'price-high', label: 'Prix décroissant' },
  { value: 'rating', label: 'Meilleures notes' },
  { value: 'popular', label: 'Plus populaires' }
];

export const FILTER_PRICE_RANGES = [
  { label: 'Moins de 20€', min: 0, max: 20 },
  { label: '20€ - 50€', min: 20, max: 50 },
  { label: '50€ - 100€', min: 50, max: 100 },
  { label: 'Plus de 100€', min: 100, max: 1000 }
];

export const SKIN_TYPES = [
  { id: 'normal', label: 'Normale' },
  { id: 'dry', label: 'Sèche' },
  { id: 'oily', label: 'Grasse' },
  { id: 'combination', label: 'Mixte' },
  { id: 'sensitive', label: 'Sensible' }
];

export const COLORS = {
  primary: '#DC2626',
  secondary: '#B91C1C',
  accent: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6'
};