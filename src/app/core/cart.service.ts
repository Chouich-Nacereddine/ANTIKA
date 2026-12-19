import { Injectable, computed, inject, signal } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import { Product, unitPrice } from '../models/catalog.model';
import { CatalogService } from './catalog.service';

export interface CartLine {
  productId: number;
  size?: string;
  qty: number;
}

const KEY = 'saffra_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private catalog = inject(CatalogService);

  readonly lines = signal<CartLine[]>(this.restore());

  readonly detailed = computed(() =>
    this.lines()
      .map((l) => ({ ...l, product: this.catalog.byId(l.productId) as Product }))
      .filter((l) => !!l.product),
  );
  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly subtotal = computed(() =>
    this.detailed().reduce((sum, l) => sum + unitPrice(l.product) * l.qty, 0),
  );

  readonly shipping = SITE_CONFIG.shipping.cost;
  /** Amount the customer pays on delivery. */
  readonly total = computed(() => this.subtotal() + this.shipping);

  add(productId: number, qty = 1, size?: string): void {
    const lines = [...this.lines()];
    const i = lines.findIndex((l) => l.productId === productId && l.size === size);
    if (i >= 0) lines[i] = { ...lines[i], qty: lines[i].qty + qty };
    else lines.push({ productId, qty, size });
    this.set(lines);
  }

  setQty(index: number, qty: number): void {
    const lines = [...this.lines()];
    if (qty <= 0) lines.splice(index, 1);
    else lines[index] = { ...lines[index], qty };
    this.set(lines);
  }

  remove(index: number): void {
    this.setQty(index, 0);
  }

  clear(): void {
    this.set([]);
  }

  private set(lines: CartLine[]): void {
    this.lines.set(lines);
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* ignore */ }
  }

  private restore(): CartLine[] {
    try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { return []; }
  }
}
