import { Injectable, inject, signal } from '@angular/core';
import { Category, Product } from '../models/catalog.model';
import { StoreRepository } from './data/store.repository';

/** Lower-case and strip accents, so "theiere" also finds "Théière". */
const normalize = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** Products and categories for every page. */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private repo = inject(StoreRepository);

  readonly categories = signal<Category[]>([]);
  readonly products = signal<Product[]>([]);

  /** Called once at startup (see app.config.ts). */
  async load(): Promise<void> {
    const [categories, products] = await Promise.all([
      this.repo.getCategories(),
      this.repo.getProducts(),
    ]);
    this.categories.set(categories);
    this.products.set(products);
  }

  byId(id: number): Product | undefined {
    return this.products().find((p) => p.id === id);
  }

  bySlug(slug: string | null | undefined): Product | undefined {
    return this.products().find((p) => p.slug === slug);
  }

  /** Finds a category by its address in any language. */
  categoryBySlug(slug: string | null | undefined): Category | undefined {
    return this.categories().find((c) => Object.values(c.slug).includes(slug ?? ''));
  }

  /** Products of a category (all when empty) that contain every word of the query. */
  search(categoryId: string, query: string): Product[] {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    return this.products()
      .filter((p) => !categoryId || p.categoryId === categoryId)
      .filter((p) => {
        if (!words.length) return true;
        const text = this.searchText(p);
        return words.every((w) => text.includes(w));
      });
  }

  /** Everything a customer may type for a product, in every language. */
  private searchText(p: Product): string {
    const category = this.categories().find((c) => c.id === p.categoryId);
    return normalize(
      [p.name, p.short, category?.name].flatMap((text) => Object.values(text ?? {})).join(' '),
    );
  }
}
