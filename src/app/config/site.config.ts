export type Lang = 'fr' | 'en' | 'ar';

export interface LanguageDef {
  code: Lang;
  label: string;
  dir: 'ltr' | 'rtl';
}

export interface SiteConfig {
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
    /** Google Fonts stylesheet URL (set to '' to disable). */
    fontsUrl: string;
  };
  layout: { productsPerRow: number; suggestionsCount: number };
  announcements: string[]; // i18n keys
  menu: { key: string; link: string }[]; // key → i18n "nav.<key>"
  social: { facebook?: string; instagram?: string; tiktok?: string };
  payments: string[];
  checkout: {
    /** 'whatsapp' = order sent to WhatsApp, 'email' = mailto, 'api' = POST to apiUrl */
    mode: 'whatsapp' | 'email' | 'api';
    whatsappNumber: string; // international format without +
    email: string;
    apiUrl: string;
  };
  contact: { email: string; phone: string; address: Record<Lang, string> };
}

export const SITE_CONFIG: SiteConfig = {
  brand: { name: 'ANTIKA', logoImage: null }, // logoImage: '/img/logo.svg' to use an image

  languages: [
    { code: 'fr', label: 'Français', dir: 'ltr' },
    { code: 'en', label: 'English', dir: 'ltr' },
    { code: 'ar', label: 'العربية', dir: 'rtl' },
  ],
  defaultLang: 'fr',

  currency: { code: 'MAD', symbol: 'dh', position: 'after' },

  theme: {
    text: '#1f1f1f',
    background: '#ffffff',
    accent: '#b08d57',
    button: '#000000',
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
    { key: 'home', link: '/' },
    { key: 'categories', link: '/shop' },
    { key: 'contact', link: '/contact' },
    { key: 'all', link: '/shop' },
  ],

  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
  },

  payments: ['visa', 'mastercard', 'cod'],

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
      fr: 'Casablanca, Maroc',
      en: 'Casablanca, Morocco',
      ar: 'الدار البيضاء، المغرب',
    },
  },
};
