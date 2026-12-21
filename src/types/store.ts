export type Language = 'en' | 'hi';

export type CategoryId = 'all' | 'ramayan' | 'geeta' | 'mantra-bell' | 'gift-combo';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface Category {
  id: Exclude<CategoryId, 'all'>;
  name: LocalizedText;
  subtitle: LocalizedText;
  itemCountLabel: LocalizedText;
  imageUrl: string;
  imageAlt: string;
}

export interface AudioSampleMeta {
  title: LocalizedText;
  durationSec: number;
  baseFreqHz: number;
  scaleOffsets: number[];
  bellIntervalMs: number;
}

export interface Product {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  name: LocalizedText;
  shortDesc: LocalizedText;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  features: {
    en: string[];
    hi: string[];
  };
  tag?: LocalizedText;
  imageUrl?: string;
  customArtwork?: 'deluxe-bell-console';
  imageAlt: string;
  audioSample: AudioSampleMeta;
}

export interface CartItem {
  productId: string;
  name: LocalizedText;
  price: number;
  quantity: number;
  imageUrl?: string;
  customArtwork?: 'deluxe-bell-console';
}

export interface CustomerCheckoutInfo {
  fullName: string;
  city: string;
  address?: string;
}

export interface BulkEnquiryForm {
  name: string;
  city: string;
  productInterest: string;
  quantity: string;
  occasion: string;
}
