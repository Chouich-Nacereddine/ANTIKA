import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card';
import { I18n } from '../../core/i18n.service';
import { CATEGORIES, PRODUCTS } from '../../data/products.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  template: `
    <main class="site-main home">
      <section class="hero">
        <div class="container hero__inner">
          <div class="hero__text">
            <h1>{{ i18n.t('home.heroTitle') }}</h1>
            <p>{{ i18n.t('home.heroText') }}</p>
            <a class="button button--dark" routerLink="/shop">{{ i18n.t('home.heroButton') }}</a>
          </div>
          <div class="hero__media arch"><img src="img/p1.svg" alt="" /></div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2 class="section__title">{{ i18n.t('home.categories') }}</h2>
          <ul class="cat-grid">
            @for (c of categories; track c.id) {
              <li>
                <a class="cat-card" routerLink="/shop" [queryParams]="{ cat: c.id }">
                  <span class="arch"><img [src]="c.image" alt="" loading="lazy" /></span>
                  <span class="cat-card__name">{{ i18n.tr(c.name) }}</span>
                </a>
              </li>
            }
          </ul>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2 class="section__title">{{ i18n.t('home.products') }}</h2>
          <ul class="products">
            @for (p of products; track p.id) { <li class="product-card"><app-product-card [product]="p" /></li> }
          </ul>
          <p class="center"><a class="button" routerLink="/shop">{{ i18n.t('nav.all') }}</a></p>
        </div>
      </section>
    </main>
  `,
})
export class Home {
  i18n = inject(I18n);
  categories = CATEGORIES;
  products = PRODUCTS.slice(0, 10);
}
