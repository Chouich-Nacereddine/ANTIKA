import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card.component';
import { SITE_CONFIG } from '../../config/site.config';
import { CartService } from '../../core/cart.service';
import { I18n } from '../../core/i18n.service';
import { PRODUCTS } from '../../data/products.data';

@Component({
  selector: 'app-product',
  imports: [RouterLink, ProductCard],
  templateUrl: './product.component.html',
})
export class ProductPage {
  i18n = inject(I18n);
  private cart = inject(CartService);
  private router = inject(Router);
  private params = toSignal(inject(ActivatedRoute).paramMap);

  Math = Math;
  brand = SITE_CONFIG.brand.name;

  product = computed(() => PRODUCTS.find((p) => p.slug === this.params()?.get('slug')));
  related = computed(() =>
    PRODUCTS.filter((p) => p.id !== this.product()?.id).slice(
      0,
      SITE_CONFIG.layout.suggestionsCount,
    ),
  );

  active = signal(0);
  qty = signal(1);
  size = signal<string | undefined>(undefined);
  added = signal(false);

  constructor() {
    // Reset the selection whenever the displayed product changes.
    effect(() => {
      const p = this.product();
      untracked(() => {
        this.active.set(0);
        this.qty.set(1);
        this.size.set(p?.sizes?.[0]);
      });
    });
  }

  add(): void {
    const p = this.product();
    if (!p) return;
    this.cart.add(p.id, this.qty(), this.size());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1800);
  }

  buyNow(): void {
    this.add();
    this.router.navigateByUrl('/cart');
  }
}
