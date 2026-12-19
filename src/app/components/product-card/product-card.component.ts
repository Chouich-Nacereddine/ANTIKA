import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';
import { Product } from '../../models/catalog.model';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
})
export class ProductCard {
  i18n = inject(I18n);
  links = inject(LinksService);
  product = input.required<Product>();
}
