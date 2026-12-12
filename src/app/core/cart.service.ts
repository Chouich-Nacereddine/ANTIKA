import { Injectable, computed, signal } from '@angular/core';
import { PRODUCTS, Product } from '../data/products.data';

export interface CartLine {
  productId: number;
  size?: string;
  qty: number;
}

const KEY = 'saffra_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly lines = signal<CartLine[]>(this.restore());

  readonly detailed = computed(() =>
    this.lines()
      .map((l) => ({ ...l, product: PRODUCTS.find((p) => p.id === l.productId) as Product }))
      .filter((l) => !!l.product),
  );
  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly total = computed(() =>
    this.detailed().reduce((sum, l) => sum + (l.product.salePrice ?? l.product.price) * l.qty, 0),
  );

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
