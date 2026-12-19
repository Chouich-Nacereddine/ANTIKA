/**
 * ============================================================
 *  PRODUCTS DATA  – add / remove / edit products here.
 *  Every text field is localised: L('français', 'english', 'العربية')
 *  Images live in /public/img (reference them as '/img/xxx.svg').
 * ============================================================
 */
import { Lang } from '../config/site.config';

export type L10n = Record<Lang, string>;
export const L = (fr: string, en: string, ar: string): L10n => ({ fr, en, ar });

export interface DetailSection {
  title: L10n;
  items: L10n[];
}

export interface Product {
  id: number;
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
  details: DetailSection[];
}

export interface Category {
  id: string;
  name: L10n;
  image: string;
}

export const CATEGORIES: Category[] = [
  { id: 'teapots', name: L('Théières', 'Teapots', 'أباريق الشاي'), image: '/img/default.jpg' },
  { id: 'trays', name: L('Plateaux', 'Trays', 'صواني'), image: '/img/default.jpg' },
  { id: 'cups', name: L('Tasses', 'Cups', 'أكواب'), image: '/img/default.jpg' },
  { id: 'decoration', name: L('Décorations', 'Decorations', 'ديكور'), image: '/img/default.jpg' },
];

const COMMON_DETAILS: DetailSection[] = [
  {
    title: L('Description générale', 'General description', 'وصف عام'),
    items: [
      L(
        'Matériau : laiton, finition raffinée.',
        'Material: brass with a refined finish.',
        'الخامة: نحاس بلمسة نهائية راقية.',
      ),
      L(
        'Réalisé à la main par des artisans qualifiés.',
        'Handmade by skilled artisans.',
        'صناعة يدوية على أيدي حرفيين مهرة.',
      ),
      L(
        'Idéal pour le service du thé comme pour la décoration.',
        'Ideal for serving tea or as décor.',
        'مثالي لتقديم الشاي وللزينة.',
      ),
    ],
  },
  {
    title: L('Caractéristiques', 'Features', 'المميزات'),
    items: [
      L(
        'Gravures traditionnelles, chaque pièce est unique.',
        'Traditional engravings, each piece is unique.',
        'نقوش تقليدية، وكل قطعة فريدة.',
      ),
      L(
        'Prise en main confortable et service précis.',
        'Comfortable grip and precise pouring.',
        'مقبض مريح وصب دقيق.',
      ),
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: 'ambre',
    categoryId: 'teapots',
    name: L('Ambre', 'Amber', 'عنبر'),
    short: L(
      'Théière artisanale dorée, une pièce décorative et fonctionnelle.',
      'Golden handcrafted teapot, both decorative and functional.',
      'إبريق شاي ذهبي مصنوع يدويا، قطعة جميلة وعملية.',
    ),
    price: 1399,
    salePrice: 999,
    rating: 4.6,
    reviews: 22,
    images: ['/img/default.jpg', '/img/default.jpg', '/img/default.jpg', '/img/default.jpg'],
    sizes: ['M', 'L'],
    details: COMMON_DETAILS,
  },
  {
    id: 2,
    slug: 'cedre',
    categoryId: 'teapots',
    name: L('Cèdre', 'Cedar', 'أرز'),
    short: L(
      'Théière gravée à la main, finition argentée.',
      'Hand-engraved teapot with a silver finish.',
      'إبريق منقوش يدويا بلمسة فضية.',
    ),
    price: 599,
    salePrice: 439,
    rating: 4.5,
    reviews: 14,
    images: ['/img/default.jpg', '/img/default.jpg'],
    sizes: ['M', 'L'],
    details: COMMON_DETAILS,
  },
  {
    id: 3,
    slug: 'orient',
    categoryId: 'trays',
    name: L('Orient', 'Orient', 'الشرق'),
    short: L(
      'Plateau décoratif en laiton ciselé.',
      'Decorative chiselled brass tray.',
      'صينية زخرفية من النحاس المنقوش.',
    ),
    price: 599,
    salePrice: 420,
    rating: 4.8,
    reviews: 31,
    images: ['/img/default.jpg', '/img/default.jpg'],
    details: COMMON_DETAILS,
  },
  {
    id: 4,
    slug: 'nacre',
    categoryId: 'teapots',
    name: L('Nacre', 'Pearl', 'صدف'),
    short: L(
      'Théière à côtes argentée, élégante et intemporelle.',
      'Ribbed silver teapot, elegant and timeless.',
      'إبريق فضي بتضاريس أنيقة وخالد.',
    ),
    price: 599,
    salePrice: 419,
    rating: 4.4,
    reviews: 9,
    images: ['/img/default.jpg', '/img/default.jpg'],
    sizes: ['M', 'L'],
    details: COMMON_DETAILS,
  },
  {
    id: 5,
    slug: 'grenade',
    categoryId: 'teapots',
    name: L('Grenade', 'Pomegranate', 'رمان'),
    short: L(
      'Théière aux motifs traditionnels sur fond bordeaux.',
      'Teapot with traditional motifs on a burgundy backdrop.',
      'إبريق بنقوش تقليدية على خلفية بوردو.',
    ),
    price: 449,
    rating: 4.7,
    reviews: 18,
    images: ['/img/default.jpg', '/img/default.jpg'],
    details: COMMON_DETAILS,
  },
  {
    id: 6,
    slug: 'safran',
    categoryId: 'trays',
    name: L('Safran', 'Saffron', 'زعفران'),
    short: L(
      'Grand plateau rond doré pour vos moments de partage.',
      'Large round golden tray for sharing moments.',
      'صينية دائرية كبيرة ذهبية للحظات المشاركة.',
    ),
    price: 899,
    rating: 4.9,
    reviews: 27,
    images: ['/img/default.jpg', '/img/default.jpg'],
    details: COMMON_DETAILS,
  },
  {
    id: 7,
    slug: 'dune',
    categoryId: 'teapots',
    name: L('Dune', 'Dune', 'كثيب'),
    short: L(
      'Théière dorée au long bec, service précis.',
      'Golden long-spout teapot for precise pouring.',
      'إبريق ذهبي بفوهة طويلة لصب دقيق.',
    ),
    price: 549,
    rating: 4.3,
    reviews: 11,
    images: ['/img/default.jpg', '/img/default.jpg'],
    sizes: ['M', 'L'],
    details: COMMON_DETAILS,
  },
  {
    id: 8,
    slug: 'rubis',
    categoryId: 'teapots',
    name: L('Rubis', 'Ruby', 'ياقوت'),
    short: L(
      'Petite théière argentée, parfaite pour deux.',
      'Small silver teapot, perfect for two.',
      'إبريق فضي صغير، مثالي لشخصين.',
    ),
    price: 599,
    salePrice: 429,
    rating: 4.5,
    reviews: 16,
    images: ['/img/default.jpg', '/img/default.jpg'],
    details: COMMON_DETAILS,
  },
];
