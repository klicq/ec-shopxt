export type Locale = import('@/lib/languages').Language;
export type Localized = Record<Locale, string>;
export type Category = 'furniture' | 'lighting' | 'accessories';
export interface Variant {
  id: string;
  name: Localized;
  color: string;
  material: Localized;
  available: boolean;
}
export interface Product {
  id: string;
  slug: string;
  name: Localized;
  category: Category;
  subcategory: 'seating' | 'tables' | 'lighting' | 'accessories';
  designer: string;
  price: number;
  originalPrice?: number;
  description: Localized;
  material: Localized;
  dimensions: string;
  weight: number;
  variants: Variant[];
  images: string[];
  featured: boolean;
  isNew: boolean;
  available: boolean;
  delivery: Localized;
  care: Localized;
  relatedIds: string[];
}
export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}
export interface Totals {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}
export interface DemoOrder {
  reference: string;
  items: CartItem[];
  totals: Totals;
  shippingMethod: 'standard' | 'express';
}
export interface Collection {
  slug: string;
  name: Localized;
  subtitle: Localized;
  description: Localized;
  image: string;
  sections: { title: Localized; text: Localized }[];
  productIds: string[];
}
export interface Designer {
  slug: string;
  name: string;
  introduction: Localized;
  philosophy: Localized;
  materials: Localized;
  image: string;
}
export interface Article {
  slug: string;
  title: Localized;
  category: Localized;
  summary: Localized;
  date: string;
  image: string;
  sections: { title: Localized; text: Localized }[];
  productIds: string[];
}
