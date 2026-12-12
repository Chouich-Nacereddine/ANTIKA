import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { Product } from '../../data/products.data';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  template: `
    <a class="product-card__link" [routerLink]="['/products', product().slug]">
      <span class="product-card__media arch">
        @if (product().salePrice) { <span class="onsale">{{ i18n.t('common.sale') }}</span> }
        <img [src]="product().images[0]" [alt]="i18n.tr(product().name)" loading="lazy" />
      </span>
      <span class="product-card__title">{{ i18n.tr(product().name) }}</span>
      <span class="product-card__price">
        @if (product().salePrice) {
          <del>{{ i18n.money(product().price) }}</del>
          <ins>{{ i18n.t('common.from') }} {{ i18n.money(product().salePrice!) }}</ins>
        } @else {
          {{ i18n.t('common.from') }} {{ i18n.money(product().price) }}
        }
      </span>
    </a>
  `,
})
export class ProductCard {
  i18n = inject(I18n);
  product = input.required<Product>();
}
