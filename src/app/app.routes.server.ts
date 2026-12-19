import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { SITE_CONFIG } from './config/site.config';
import { StoreRepository } from './core/data/store.repository';
import { PRODUCTS_SLUG } from './core/pages';

/** Every page is written as full HTML during the build, one file per address. */
export const serverRoutes: ServerRoute[] = [
  ...SITE_CONFIG.languages.flatMap(({ code }): ServerRoute[] => [
    { path: code, renderMode: RenderMode.Prerender },
    {
      path: `${code}/${PRODUCTS_SLUG[code]}/:slug`,
      renderMode: RenderMode.Prerender,
      getPrerenderParams: async () =>
        (await inject(StoreRepository).getProducts()).map((p) => ({ slug: p.slug })),
    },
    {
      path: `${code}/:slug`,
      renderMode: RenderMode.Prerender,
      getPrerenderParams: async () =>
        (await inject(StoreRepository).getCategories()).map((c) => ({ slug: c.slug[code] })),
    },
    { path: `${code}/**`, renderMode: RenderMode.Client },
  ]),
  { path: '**', renderMode: RenderMode.Prerender },
];
