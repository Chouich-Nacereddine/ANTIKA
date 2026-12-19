import { inject } from '@angular/core';
import { CanMatchFn, Route, Routes } from '@angular/router';
import { Lang, SITE_CONFIG } from './config/site.config';
import { CatalogService } from './core/catalog.service';
import { I18n } from './core/i18n.service';
import { FixedPageId, PAGE_SLUGS, PRODUCTS_SLUG } from './core/pages';

const legal = () => import('./pages/legal/legal.component').then((m) => m.LegalPage);
const shop = () => import('./pages/shop/shop.component').then((m) => m.Shop);

const COMPONENTS: Record<FixedPageId, Route['loadComponent']> = {
  home: () => import('./pages/home/home.component').then((m) => m.Home),
  shop,
  about: () => import('./pages/about/about.component').then((m) => m.About),
  contact: () => import('./pages/contact/contact.component').then((m) => m.Contact),
  cart: () => import('./pages/cart/cart.component').then((m) => m.Cart),
  order: () => import('./pages/order/order.component').then((m) => m.OrderPage),
  terms: legal,
  'delivery-returns': legal,
  privacy: legal,
  'legal-notice': legal,
};

const notFound = (path: string): Route => ({
  path,
  data: { page: 'not-found' },
  loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFound),
});

/** An unknown product or category falls through to the "page not found" page. */
const productExists: CanMatchFn = (_route, segments) =>
  !!inject(CatalogService).bySlug(segments[1]?.path);
const categoryExists = (lang: Lang): CanMatchFn => (_route, segments) =>
  inject(CatalogService).categories().some((c) => c.slug[lang] === segments[0]?.path);

/** One full set of pages per language: /fr/…, /en/…, /ar/… */
const languageRoutes = (lang: Lang): Route => ({
  path: lang,
  canActivate: [() => inject(I18n).use(lang)],
  children: [
    ...(Object.keys(PAGE_SLUGS) as FixedPageId[]).map(
      (page): Route => ({
        path: PAGE_SLUGS[page][lang],
        pathMatch: 'full',
        data: { page },
        loadComponent: COMPONENTS[page],
      }),
    ),
    {
      path: `${PRODUCTS_SLUG[lang]}/:slug`,
      data: { page: 'product' },
      canMatch: [productExists],
      loadComponent: () => import('./pages/product/product.component').then((m) => m.ProductPage),
    },
    { path: ':slug', data: { page: 'category' }, canMatch: [categoryExists(lang)], loadComponent: shop },
    notFound('**'),
  ],
});

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: () => `/${inject(I18n).lang()}` },
  ...SITE_CONFIG.languages.map((l) => languageRoutes(l.code)),
  notFound('404'), // becomes 404.html, see scripts/postbuild.mjs
  notFound('**'),
];
