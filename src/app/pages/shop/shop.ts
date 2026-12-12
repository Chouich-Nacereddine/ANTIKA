import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card';
import { I18n } from '../../core/i18n.service';
import { CATEGORIES, PRODUCTS } from '../../data/products.data';

@Component({
  selector: 'app-shop',
  imports: [RouterLink, ProductCard],
  template: `
    <main class="site-main">
      <div class="container">
        <h1 class="page-title">{{ i18n.t('shop.title') }}</h1>

        <div class="filters">
          <a routerLink="/shop" [class.active]="!cat()">{{ i18n.t('shop.filterAll') }}</a>
          @for (c of categories; track c.id) {
            <a routerLink="/shop" [queryParams]="{ cat: c.id }" [class.active]="cat() === c.id">{{ i18n.tr(c.name) }}</a>
          }
        </div>

        @if (items().length) {
          <ul class="products">
            @for (p of items(); track p.id) { <li class="product-card"><app-product-card [product]="p" /></li> }
          </ul>
        } @else {
          <p>{{ i18n.t('shop.empty') }}</p>
        }
      </div>
    </main>
  `,
})
export class Shop {
  i18n = inject(I18n);
  categories = CATEGORIES;
  private params = toSignal(inject(ActivatedRoute).queryParamMap);

  cat = computed(() => this.params()?.get('cat') ?? '');
  q = computed(() => (this.params()?.get('q') ?? '').toLowerCase().trim());

  items = computed(() =>
    PRODUCTS.filter((p) => !this.cat() || p.categoryId === this.cat()).filter((p) => {
      const q = this.q();
      if (!q) return true;
      return Object.values(p.name).some((n) => n.toLowerCase().includes(q));
    }),
  );
}
