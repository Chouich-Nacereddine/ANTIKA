import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card';
import { SITE_CONFIG } from '../../config/site.config';
import { CartService } from '../../core/cart.service';
import { I18n } from '../../core/i18n.service';
import { PRODUCTS } from '../../data/products.data';

@Component({
  selector: 'app-product',
  imports: [RouterLink, ProductCard],
  template: `
    <main class="site-main">
      <div class="container">
        @if (product(); as p) {
          <div class="product-page">
            <div class="gallery">
              <div class="gallery__main">
                <img [src]="p.images[active()]" [alt]="i18n.tr(p.name)" />
              </div>
              <div class="gallery__thumbs">
                @for (img of p.images; track img; let i = $index) {
                  <button type="button" [class.active]="i === active()" (click)="active.set(i)">
                    <img [src]="img" alt="" />
                  </button>
                }
              </div>
            </div>

            <div class="summary">
              <p class="product-brand">{{ brand }}</p>
              <h1 class="product_title">{{ i18n.tr(p.name) }}</h1>

              <p class="price">
                @if (p.salePrice) {
                  <del>{{ i18n.money(p.price) }}</del>
                  <ins>{{ i18n.money(p.salePrice) }}</ins>
                  <span class="onsale">{{ i18n.t('common.sale') }}</span>
                } @else {
                  {{ i18n.money(p.price) }}
                }
              </p>
              <p class="shipping-note">{{ i18n.t('product.shipping') }}</p>

              <p class="rating">
                <span class="stars" [style.--rating]="p.rating">★★★★★</span>
                {{ p.reviews }} {{ i18n.t('common.reviews') }}
              </p>

              @if (p.sizes?.length) {
                <div class="field">
                  <span class="field__label">{{ i18n.t('common.size') }}</span>
                  <div class="pills">
                    @for (s of p.sizes; track s) {
                      <button type="button" class="pill" [class.active]="size() === s" (click)="size.set(s)">{{ s }}</button>
                    }
                  </div>
                </div>
              }

              <div class="field">
                <span class="field__label">{{ i18n.t('common.quantity') }}</span>
                <div class="qty">
                  <button type="button" (click)="qty.set(Math.max(1, qty() - 1))" aria-label="-">−</button>
                  <span>{{ qty() }}</span>
                  <button type="button" (click)="qty.set(qty() + 1)" aria-label="+">+</button>
                </div>
              </div>

              <div class="actions">
                <button type="button" class="button add" (click)="add()">
                  {{ added() ? i18n.t('product.added') : i18n.t('product.addToCart') }}
                </button>
                <button type="button" class="button button--dark buy-now" (click)="buyNow()">
                  <span>{{ i18n.t('product.checkout') }}</span>
                  <span class="buy-now__sub">{{ i18n.t('product.cod') }}</span>
                </button>
              </div>

              <p class="lead">{{ i18n.tr(p.short) }}</p>

              <div class="product-description">
                @for (sec of p.details; track $index) {
                  <h3>{{ i18n.tr(sec.title) }}</h3>
                  <ul>
                    @for (it of sec.items; track $index) { <li>{{ i18n.tr(it) }}</li> }
                  </ul>
                }
              </div>
            </div>
          </div>

          <section class="section related">
            <h2 class="section__title">{{ i18n.t('product.suggestions') }}</h2>
            <ul class="products">
              @for (r of related(); track r.id) { <li class="product-card"><app-product-card [product]="r" /></li> }
            </ul>
          </section>
        } @else {
          <h1 class="page-title">{{ i18n.t('product.notFound') }}</h1>
          <a class="button" routerLink="/shop">{{ i18n.t('cart.continue') }}</a>
        }
      </div>
    </main>
  `,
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
    PRODUCTS.filter((p) => p.id !== this.product()?.id).slice(0, SITE_CONFIG.layout.suggestionsCount),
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
