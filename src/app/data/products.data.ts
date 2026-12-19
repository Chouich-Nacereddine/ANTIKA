/**
 * ============================================================
 *  PRODUCTS DATA  – add / remove / edit products here.
 *  Every text field is localised: L('français', 'english', 'العربية')
 *  Pages never import this file: they ask CatalogService (core/catalog.service.ts).
 *  Images live in /public/img (reference them as '/img/xxx.svg').
 * ============================================================
 */
import { Category, DetailSection, L10n, Product } from '../models/catalog.model';

const L = (fr: string, en: string, ar: string): L10n => ({ fr, en, ar });

export const CATEGORIES: Category[] = [
  {
    id: 'teapots',
    slug: L('theieres', 'teapots', 'teapots'),
    name: L('Théières', 'Teapots', 'أباريق الشاي'),
    seoTitle: L('Théières marocaines artisanales', 'Handmade Moroccan teapots', 'أباريق شاي مغربية تقليدية'),
    description: L(
      'Théières marocaines neuves, gravées et façonnées à la main, pour le thé à la menthe et pour la décoration.',
      'New Moroccan teapots, engraved and shaped by hand, for mint tea and for decoration.',
      'أباريق شاي مغربية جديدة، منقوشة ومصنوعة يدويا، لتقديم الشاي بالنعناع وللزينة.',
    ),
    image: '/img/categories/teapots.webp',
    shareImage: '/img/categories/teapots.jpg',
  },
  {
    id: 'trays',
    slug: L('plateaux', 'trays', 'trays'),
    name: L('Plateaux', 'Trays', 'صواني'),
    seoTitle: L('Plateaux marocains ciselés à la main', 'Hand-chiselled Moroccan trays', 'صواني مغربية منقوشة يدويا'),
    description: L(
      'Plateaux marocains travaillés à la main, pour servir le thé, recevoir ou habiller un mur.',
      'Moroccan trays worked by hand, for serving tea, hosting or dressing a wall.',
      'صواني مغربية مصنوعة يدويا، لتقديم الشاي واستقبال الضيوف أو تزيين الجدران.',
    ),
    image: '/img/categories/trays.webp',
    shareImage: '/img/categories/trays.jpg',
  },
  {
    id: 'cups',
    slug: L('tasses', 'cups', 'cups'),
    name: L('Tasses', 'Cups', 'أكواب'),
    seoTitle: L('Tasses et verres à thé marocains', 'Moroccan tea cups and glasses', 'أكواب وكؤوس شاي مغربية'),
    description: L(
      'Tasses et verres décorés pour partager le thé à la marocaine.',
      'Decorated cups and glasses for sharing tea the Moroccan way.',
      'أكواب وكؤوس مزخرفة لمشاركة الشاي على الطريقة المغربية.',
    ),
    image: '/img/categories/cups.webp',
    shareImage: '/img/categories/cups.jpg',
  },
  {
    id: 'decoration',
    slug: L('decorations', 'decorations', 'decorations'),
    name: L('Décorations', 'Decorations', 'ديكور'),
    seoTitle: L('Décoration marocaine artisanale', 'Handmade Moroccan decor', 'ديكور مغربي تقليدي'),
    description: L(
      'Objets de décoration marocains faits à la main, pour une lumière et une ambiance chaleureuses.',
      'Handmade Moroccan decor pieces, for warm light and a warm mood.',
      'قطع ديكور مغربية مصنوعة يدويا، لإضاءة وأجواء دافئة.',
    ),
    image: '/img/categories/decoration.webp',
    shareImage: '/img/categories/decoration.jpg',
  },
  {
    id: 'leather',
    slug: L('cuir', 'leather', 'leather'),
    name: L('Cuir', 'Leather', 'منتجات جلدية'),
    seoTitle: L('Cuir artisanal de Fès', 'Handmade leather from Fez', 'جلد تقليدي من فاس'),
    description: L(
      "Pièces en cuir faites à la main, venues de l'ancienne médina de Fès.",
      'Handmade leather pieces from the old medina of Fez.',
      'قطع جلدية مصنوعة يدويا من المدينة العتيقة بفاس.',
    ),
    image: '/img/categories/leather.webp',
    shareImage: '/img/categories/leather.jpg',
  },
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

// The photos in /img/demo do not show the real pieces: replace them before launch (see /img/CREDITS.md).
export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: 'theiere-doree-ambre',
    categoryId: 'teapots',
    name: L('Théière dorée Ambre', 'Amber golden teapot', 'إبريق شاي ذهبي «عنبر»'),
    short: L(
      'Théière artisanale dorée, une pièce décorative et fonctionnelle.',
      'Golden handcrafted teapot, both decorative and functional.',
      'إبريق شاي ذهبي مصنوع يدويا، قطعة جميلة وعملية.',
    ),
    price: 1399,
    salePrice: 999,
    rating: 4.6,
    reviews: 22,
    images: ['/img/default.jpg'],
    sizes: ['M', 'L'],
    details: COMMON_DETAILS,
  },
  {
    id: 2,
    slug: 'theiere-gravee-cedre',
    categoryId: 'teapots',
    name: L('Théière gravée Cèdre', 'Cedar engraved teapot', 'إبريق شاي منقوش «أرز»'),
    short: L(
      'Théière gravée à la main, finition argentée.',
      'Hand-engraved teapot with a silver finish.',
      'إبريق منقوش يدويا بلمسة فضية.',
    ),
    price: 599,
    salePrice: 439,
    rating: 4.5,
    reviews: 14,
    images: ['/img/demo/cedre.webp'],
    sizes: ['M', 'L'],
    details: COMMON_DETAILS,
  },
  {
    id: 3,
    slug: 'plateau-laiton-cisele-orient',
    categoryId: 'trays',
    name: L('Plateau en laiton ciselé Orient', 'Orient chiselled brass tray', 'صينية نحاسية منقوشة «الشرق»'),
    short: L(
      'Plateau décoratif en laiton ciselé.',
      'Decorative chiselled brass tray.',
      'صينية زخرفية من النحاس المنقوش.',
    ),
    price: 599,
    salePrice: 420,
    rating: 4.8,
    reviews: 31,
    images: ['/img/demo/orient.webp'],
    details: COMMON_DETAILS,
  },
  {
    id: 4,
    slug: 'theiere-a-cotes-nacre',
    categoryId: 'teapots',
    name: L('Théière à côtes Nacre', 'Pearl ribbed teapot', 'إبريق شاي مضلع «صدف»'),
    short: L(
      'Théière à côtes argentée, élégante et intemporelle.',
      'Ribbed silver teapot, elegant and timeless.',
      'إبريق فضي بتضاريس أنيقة وخالد.',
    ),
    price: 599,
    salePrice: 419,
    rating: 4.4,
    reviews: 9,
    images: ['/img/categories/teapots.webp'],
    sizes: ['M', 'L'],
    details: COMMON_DETAILS,
  },
  {
    id: 5,
    slug: 'theiere-motifs-traditionnels-grenade',
    categoryId: 'teapots',
    name: L('Théière à motifs traditionnels Grenade', 'Pomegranate patterned teapot', 'إبريق شاي مزخرف «رمان»'),
    short: L(
      'Théière aux motifs traditionnels sur fond bordeaux.',
      'Teapot with traditional motifs on a burgundy backdrop.',
      'إبريق بنقوش تقليدية على خلفية بوردو.',
    ),
    price: 449,
    rating: 4.7,
    reviews: 18,
    images: ['/img/demo/grenade.webp'],
    details: COMMON_DETAILS,
  },
  {
    id: 6,
    slug: 'grand-plateau-rond-safran',
    categoryId: 'trays',
    name: L('Grand plateau rond Safran', 'Saffron large round tray', 'صينية دائرية كبيرة «زعفران»'),
    short: L(
      'Grand plateau rond doré pour vos moments de partage.',
      'Large round golden tray for sharing moments.',
      'صينية دائرية كبيرة ذهبية للحظات المشاركة.',
    ),
    price: 899,
    rating: 4.9,
    reviews: 27,
    images: ['/img/demo/safran.webp'],
    details: COMMON_DETAILS,
  },
  {
    id: 7,
    slug: 'theiere-long-bec-dune',
    categoryId: 'teapots',
    name: L('Théière à long bec Dune', 'Dune long-spout teapot', 'إبريق شاي بفوهة طويلة «كثيب»'),
    short: L(
      'Théière dorée au long bec, service précis.',
      'Golden long-spout teapot for precise pouring.',
      'إبريق ذهبي بفوهة طويلة لصب دقيق.',
    ),
    price: 549,
    rating: 4.3,
    reviews: 11,
    images: ['/img/demo/dune.webp'],
    sizes: ['M', 'L'],
    details: COMMON_DETAILS,
  },
  {
    id: 8,
    slug: 'petite-theiere-rubis',
    categoryId: 'teapots',
    name: L('Petite théière Rubis', 'Ruby small teapot', 'إبريق شاي صغير «ياقوت»'),
    short: L(
      'Petite théière argentée, parfaite pour deux.',
      'Small silver teapot, perfect for two.',
      'إبريق فضي صغير، مثالي لشخصين.',
    ),
    price: 599,
    salePrice: 429,
    rating: 4.5,
    reviews: 16,
    images: ['/img/demo/rubis.webp'],
    details: COMMON_DETAILS,
  },
];
