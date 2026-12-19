import { Injectable, computed, inject, signal } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { Lang } from '../config/site.config';
import { Category, Product } from '../models/catalog.model';
import { CatalogService } from './catalog.service';
import { I18n } from './i18n.service';
import { FixedPageId, PAGE_SLUGS, PRODUCTS_SLUG, PageId } from './pages';

/** The page on screen, independent of its language. */
export interface CurrentPage {
  page: PageId;
  category?: Category;
  product?: Product;
}

/** Builds every internal address. Templates never write one by hand. */
@Injectable({ providedIn: 'root' })
export class LinksService {
  private i18n = inject(I18n);
  private catalog = inject(CatalogService);
  private router = inject(Router);

  private route = signal<{ page: PageId; slug?: string } | null>(null);

  readonly current = computed<CurrentPage | null>(() => {
    const route = this.route();
    if (!route) return null;
    return {
      page: route.page,
      category: route.page === 'category' ? this.catalog.categoryBySlug(route.slug) : undefined,
      product: route.page === 'product' ? this.catalog.bySlug(route.slug) : undefined,
    };
  });

  constructor() {
    this.router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) this.route.set(this.read());
    });
  }

  page(id: FixedPageId, lang: Lang = this.i18n.lang()): string {
    const slug = PAGE_SLUGS[id][lang];
    return slug ? `/${lang}/${slug}` : `/${lang}`;
  }

  category(c: Category, lang: Lang = this.i18n.lang()): string {
    return `/${lang}/${c.slug[lang]}`;
  }

  product(p: Product, lang: Lang = this.i18n.lang()): string {
    return `/${lang}/${PRODUCTS_SLUG[lang]}/${p.slug}`;
  }

  /** The page on screen in another language (its home page when there is no equivalent). */
  translated(lang: Lang): string {
    const current = this.current();
    if (current?.category) return this.category(current.category, lang);
    if (current?.product) return this.product(current.product, lang);
    const page = current?.page;
    return page && page in PAGE_SLUGS ? this.page(page as FixedPageId, lang) : this.page('home', lang);
  }

  private read(): { page: PageId; slug?: string } {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;
    return { page: route.data['page'] ?? 'not-found', slug: route.params['slug'] };
  }
}
