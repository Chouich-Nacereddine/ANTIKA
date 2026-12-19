import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card.component';
import { CatalogService } from '../../core/catalog.service';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';
import { Reveal } from '../../core/reveal.directive';

@Component({
  selector: 'app-shop',
  imports: [RouterLink, ProductCard, Reveal],
  templateUrl: './shop.component.html',
})
export class Shop {
  i18n = inject(I18n);
  links = inject(LinksService);
  private catalog = inject(CatalogService);
  categories = this.catalog.categories;
  private route = inject(ActivatedRoute);
  private params = toSignal(this.route.paramMap);
  private query = toSignal(this.route.queryParamMap);

  /** Undefined on the page with all products. */
  category = computed(() => this.catalog.categoryBySlug(this.params()?.get('slug')));
  q = computed(() => (this.query()?.get('q') ?? '').trim());
  heading = computed(() => {
    const category = this.category();
    if (category) return this.i18n.tr(category.seoTitle);
    return this.q() ? this.i18n.t('shop.results', { q: this.q() }) : this.i18n.t('shop.title');
  });

  items = computed(() => this.catalog.search(this.category()?.id ?? '', this.q()));
}
