import { L10n } from '../models/catalog.model';
import { LegalPageId } from '../models/legal.model';

export type PageId =
  | 'home'
  | 'shop'
  | 'category'
  | 'product'
  | 'about'
  | 'contact'
  | 'cart'
  | 'order'
  | 'not-found'
  | LegalPageId;

/** Pages with a fixed address. `home` is /fr, `category` and `product` depend on the catalogue. */
export type FixedPageId = Exclude<PageId, 'category' | 'product' | 'not-found'>;

const slug = (fr: string, en: string): L10n => ({ fr, en, ar: en });

/** Address of each page after the language: /fr/panier, /en/cart. Changing one breaks shared links. */
export const PAGE_SLUGS: Record<FixedPageId, L10n> = {
  home: slug('', ''),
  shop: slug('boutique', 'shop'),
  about: slug('notre-histoire', 'our-story'),
  contact: slug('contact', 'contact'),
  cart: slug('panier', 'cart'),
  order: slug('commande', 'order'),
  terms: slug('cgv', 'terms-of-sale'),
  'delivery-returns': slug('livraison-retours', 'delivery-returns'),
  privacy: slug('confidentialite', 'privacy'),
  'legal-notice': slug('mentions-legales', 'legal-notice'),
};

/** /fr/produits/<product slug> */
export const PRODUCTS_SLUG: L10n = slug('produits', 'products');
