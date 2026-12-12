import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card.component';
import { I18n } from '../../core/i18n.service';
import { CATEGORIES, PRODUCTS } from '../../data/products.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  templateUrl: './home.component.html',
})
export class Home {
  i18n = inject(I18n);
  categories = CATEGORIES;
  products = PRODUCTS.slice(0, 10);
}
