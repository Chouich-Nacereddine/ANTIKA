import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card.component';
import { SITE_CONFIG } from '../../config/site.config';
import { CartService } from '../../core/cart.service';
import { CatalogService } from '../../core/catalog.service';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';
import { MetaPixelService } from '../../core/meta-pixel.service';
import { Reveal } from '../../core/reveal.directive';
import { unitPrice } from '../../models/catalog.model';

@Component({
  selector: 'app-product',
  imports: [RouterLink, ProductCard, Reveal],
  templateUrl: './product.component.html',
})
export class ProductPage {
  i18n = inject(I18n);
  links = inject(LinksService);
  private catalog = inject(CatalogService);
  private cart = inject(CartService);
  private router = inject(Router);
  private pixel = inject(MetaPixelService);
  private params = toSignal(inject(ActivatedRoute).paramMap);

  Math = Math;
  brand = SITE_CONFIG.brand.name;
  shipping = SITE_CONFIG.shipping.cost;
  showReviews = SITE_CONFIG.showReviews;

  product = computed(() => this.catalog.bySlug(this.params()?.get('slug')));
  category = computed(() =>
    this.catalog.categories().find((c) => c.id === this.product()?.categoryId),
  );
  related = computed(() =>
    this.catalog
      .products()
      .filter((p) => p.id !== this.product()?.id)
      .slice(0, SITE_CONFIG.layout.suggestionsCount),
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
        if (p) this.pixel.viewContent(String(p.id), unitPrice(p));
      });
    });
  }

  add(): void {
    const p = this.product();
    if (!p || p.soldOut) return;
    this.cart.add(p.id, this.qty(), this.size());
    this.pixel.addToCart(String(p.id), unitPrice(p), this.qty());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1800);
  }

  buyNow(): void {
    this.add();
    this.router.navigateByUrl(this.links.page('cart'));
  }
}
