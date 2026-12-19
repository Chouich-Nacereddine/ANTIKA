import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_CONFIG } from '../config/site.config';
import { Category, Product, unitPrice } from '../models/catalog.model';
import { CatalogService } from './catalog.service';
import { I18n } from './i18n.service';
import { CurrentPage, LinksService } from './links.service';

const DEFAULT_IMAGE = '/img/default.jpg';
const PRIVATE_PAGES = ['cart', 'order', 'not-found'];
const OG_LOCALES = { fr: 'fr_MA', en: 'en_US', ar: 'ar_MA' };

/**
 * Title, description, link preview and Google data of the page on screen.
 * While SITE_CONFIG.siteUrl is empty, the whole site asks search engines not to list it.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private doc = inject(DOCUMENT);
  private meta = inject(Meta);
  private title = inject(Title);
  private i18n = inject(I18n);
  private links = inject(LinksService);
  private catalog = inject(CatalogService);

  private site = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  private brand = SITE_CONFIG.brand.name;

  constructor() {
    effect(() => {
      const current = this.links.current();
      if (current) this.update(current);
    });
  }

  private update(current: CurrentPage): void {
    const { category, product } = current;
    const { title, description } = this.texts(current);
    const image = product?.images[0] ?? category?.shareImage ?? DEFAULT_IMAGE;
    const lang = this.i18n.lang();

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:site_name', content: this.brand });
    this.meta.updateTag({ property: 'og:type', content: product ? 'product' : 'website' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:locale', content: OG_LOCALES[lang] });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    const listed = !!this.site && this.canBeListed(current);
    if (listed) this.meta.removeTag('name="robots"');
    else this.meta.updateTag({ name: 'robots', content: 'noindex' });

    if (!this.site) return;
    const url = this.absolute(this.links.translated(lang));
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: this.absolute(image) });
    this.setLinks(listed ? url : null);
    this.setData(listed ? this.data(current, description) : []);
  }

  private texts({ page, category, product }: CurrentPage): { title: string; description: string } {
    const t = (key: string) => this.i18n.t(`seo.${key}`);
    if (product) {
      return {
        title: `${this.i18n.tr(product.name)} | ${this.brand}`,
        description: `${this.i18n.tr(product.short)} ${t('productEnd')}`,
      };
    }
    if (category) {
      return {
        title: `${this.i18n.tr(category.seoTitle)} | ${this.brand}`,
        description: this.i18n.tr(category.description),
      };
    }
    return { title: t(`${page}.title`), description: t(`${page}.description`) };
  }

  /** An empty category has nothing to show yet, so it waits for its first product. */
  private canBeListed({ page, category }: CurrentPage): boolean {
    if (PRIVATE_PAGES.includes(page)) return false;
    return !category || this.catalog.search(category.id, '').length > 0;
  }

  /** The address of this page, and of the same page in the other languages. */
  private setLinks(url: string | null): void {
    this.doc.head.querySelectorAll('link[rel=canonical], link[hreflang]').forEach((l) => l.remove());
    if (!url) return;
    this.addLink({ rel: 'canonical', href: url });
    for (const { code } of SITE_CONFIG.languages)
      this.addLink({ rel: 'alternate', hreflang: code, href: this.absolute(this.links.translated(code)) });
    const fallback = this.links.translated(SITE_CONFIG.defaultLang);
    this.addLink({ rel: 'alternate', hreflang: 'x-default', href: this.absolute(fallback) });
  }

  private addLink(attributes: Record<string, string>): void {
    const link = this.doc.createElement('link');
    for (const [name, value] of Object.entries(attributes)) link.setAttribute(name, value);
    this.doc.head.appendChild(link);
  }

  private setData(data: object[]): void {
    this.doc.getElementById('seo-data')?.remove();
    if (!data.length) return;
    const script = this.doc.createElement('script');
    script.id = 'seo-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }

  private data({ page, category, product }: CurrentPage, description: string): object[] {
    if (product) {
      const parent = this.catalog.categories().find((c) => c.id === product.categoryId);
      return [this.productData(product, description), this.breadcrumbs(parent, product)];
    }
    if (category) return [this.breadcrumbs(category)];
    if (page === 'home') {
      const url = this.absolute(this.links.page('home'));
      return [
        { '@context': 'https://schema.org', '@type': 'OnlineStore', name: this.brand, url, description },
        { '@context': 'https://schema.org', '@type': 'WebSite', name: this.brand, url },
      ];
    }
    return [];
  }

  private productData(p: Product, description: string): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: this.i18n.tr(p.name),
      description,
      sku: String(p.id),
      image: p.images.map((src) => this.absolute(src)),
      brand: { '@type': 'Brand', name: this.brand },
      offers: {
        '@type': 'Offer',
        url: this.absolute(this.links.product(p)),
        price: unitPrice(p),
        priceCurrency: SITE_CONFIG.currency.code,
        itemCondition: 'https://schema.org/NewCondition',
        availability: `https://schema.org/${p.soldOut ? 'OutOfStock' : 'InStock'}`,
      },
    };
  }

  private breadcrumbs(category?: Category, product?: Product): object {
    const steps = [
      { name: this.i18n.t('nav.shop'), path: this.links.page('shop') },
      ...(category ? [{ name: this.i18n.tr(category.name), path: this.links.category(category) }] : []),
      ...(product ? [{ name: this.i18n.tr(product.name), path: this.links.product(product) }] : []),
    ];
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: steps.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s.name,
        item: this.absolute(s.path),
      })),
    };
  }

  private absolute(path: string): string {
    return this.site + path;
  }
}
