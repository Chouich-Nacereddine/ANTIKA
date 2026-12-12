import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card.component';
import { I18n } from '../../core/i18n.service';
import { CATEGORIES, PRODUCTS } from '../../data/products.data';

@Component({
  selector: 'app-shop',
  imports: [RouterLink, ProductCard],
  templateUrl: './shop.component.html',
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
