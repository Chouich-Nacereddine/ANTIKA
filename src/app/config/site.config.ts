import { FixedPageId } from '../core/pages';
import { PaymentMethod } from '../models/order.model';

export type Lang = 'fr' | 'en' | 'ar';

export interface LanguageDef {
  code: Lang;
  label: string;
  dir: 'ltr' | 'rtl';
}

export interface SiteConfig {
  /**
   * Address of the online site, e.g. 'https://www.antika.ma'. Empty = not launched yet: search engines
   * are asked not to list the site, and there is no sitemap.
   */
  siteUrl: string;
  brand: { name: string; logoImage: string | null };
  languages: LanguageDef[];
  defaultLang: Lang;
  currency: { code: string; symbol: string; position: 'before' | 'after' };
  theme: {
    text: string;
    background: string;
    accent: string;
    button: string;
    saleBadge: string;
    line: string;
    fontLatin: string;
    fontArabic: string;
    fontsUrl: string;
  };

  layout: { productsPerRow: number; suggestionsCount: number };
  announcements: string[];
  /** `fragment` scrolls to the section with that id on the target page. */
  menu: { key: string; page: FixedPageId; fragment?: string }[];
  social: { facebook?: string; instagram?: string; tiktok?: string };
  /** Accepted payment methods; the first one is the default. */
  payments: [PaymentMethod, ...PaymentMethod[]];
  /** Delivery price in the store currency. 0 = free delivery. */
  shipping: {
    cost: number;
    /** Shown on the legal pages, e.g. "2 à 5 jours ouvrables". Empty = shown as "to complete". */
    delay: Record<Lang, string>;
  };
  /** Star ratings and review counts. Keep false until the reviews in products.data.ts are real. */
  showReviews: boolean;
  checkout: {
    mode: 'whatsapp' | 'email' | 'api';
    whatsappNumber: string;
    email: string;
    apiUrl: string;
  };
  contact: { email: string; phone: string; address: Record<Lang, string> };
  /** Company details for the legal pages. An empty value is highlighted there as "to complete". */
  legal: {
    company: string;
    form: string;
    capital: string;
    /** Full street address: also used for returns. */
    address: string;
    rc: string;
    ice: string;
    taxId: string;
    /** Receipt number of the declaration to the CNDP. */
    cndp: string;
    /** Name, address and phone of the website host. */
    host: string;
    /** Last change of the legal texts (ISO date). */
    updated: string;
  };
  /** Meta (Facebook) Pixel. Loaded only after the visitor accepts cookies. Empty = no pixel, no banner. */
  metaPixelId: string;
}

export const SITE_CONFIG: SiteConfig = {
  siteUrl: '',
  brand: { name: 'ANTIKA', logoImage: null },

  languages: [
    { code: 'fr', label: 'Français', dir: 'ltr' },
    { code: 'en', label: 'English', dir: 'ltr' },
    { code: 'ar', label: 'العربية', dir: 'rtl' },
  ],
  defaultLang: 'fr',

  currency: { code: 'MAD', symbol: 'dh', position: 'after' },

  theme: {
    text: '#3B2418',
    background: '#F2E8DA',
    accent: '#3B2418',
    button: '#3B2418',
    saleBadge: '#f1ede6',
    line: '#e7e2d9',
    fontLatin: "'Libre Baskerville', Georgia, serif",
    fontArabic: "'Noto Naskh Arabic', Georgia, serif",
    fontsUrl:
      'https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Noto+Naskh+Arabic:wght@400;600;700&display=swap',
  },

  layout: { productsPerRow: 5, suggestionsCount: 8 },

  announcements: ['announce.delivery', 'announce.cod', 'announce.handmade'],

  menu: [
    { key: 'home', page: 'home' },
    { key: 'categories', page: 'home', fragment: 'categories' },
    { key: 'shop', page: 'shop' },
    { key: 'about', page: 'about' },
    { key: 'contact', page: 'contact' },
  ],

  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
  },

  payments: ['cod'],

  shipping: { cost: 0, delay: { fr: '', en: '', ar: '' } },

  showReviews: false,

  checkout: {
    mode: 'whatsapp',
    whatsappNumber: '212600000000',
    email: 'hello@example.com',
    apiUrl: '',
  },

  contact: {
    email: 'hello@example.com',
    phone: '+212 600 000 000',
    address: {
      fr: 'Fès, Maroc',
      en: 'Fez, Morocco',
      ar: 'فاس، المغرب',
    },
  },

  // TO COMPLETE before launch.
  legal: {
    company: '',
    form: '',
    capital: '',
    address: '',
    rc: '',
    ice: '',
    taxId: '',
    cndp: '',
    host: '',
    updated: '2026-12-19',
  },

  metaPixelId: '1407266441123786',
};
