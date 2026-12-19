import { Lang } from '../config/site.config';

/** A text in every language of the store. */
export type L10n = Record<Lang, string>;

export interface Category {
  id: string;
  /** Address of the category: /fr/theieres. Must differ from the addresses in core/pages.ts. */
  slug: L10n;
  name: L10n;
  /** Title and description shown by Google. The description also opens the category page. */
  seoTitle: L10n;
  description: L10n;
  image: string;
  /** JPG copy of the photo for link previews on WhatsApp and Facebook. */
  shareImage: string;
}

export interface DetailSection {
  title: L10n;
  items: L10n[];
}

export interface Product {
  id: number;
  /** Address of the product: /fr/produits/<slug>. Do not change it once the product is online. */
  slug: string;
  categoryId: string;
  name: L10n;
  short: L10n;
  price: number; // regular price
  salePrice?: number; // set → shows "Promotion"
  rating: number; // 0-5
  reviews: number;
  images: string[];
  sizes?: string[];
  /** true = shown as sold out, cannot be ordered. */
  soldOut?: boolean;
  details: DetailSection[];
}

/** The price the customer really pays for one piece. */
export const unitPrice = (p: Product): number => p.salePrice ?? p.price;
