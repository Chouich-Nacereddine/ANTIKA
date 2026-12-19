import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandVideo } from '../../components/brand-video/brand-video.component';
import { Craft } from '../../components/craft/craft.component';
import { ProductCard } from '../../components/product-card/product-card.component';
import { SITE_CONFIG } from '../../config/site.config';
import { CatalogService } from '../../core/catalog.service';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';
import { Reveal } from '../../core/reveal.directive';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard, BrandVideo, Craft, Reveal],
  templateUrl: './home.component.html',
})
export class Home {
  i18n = inject(I18n);
  links = inject(LinksService);
  private catalog = inject(CatalogService);
  categories = this.catalog.categories;
  products = computed(() => this.catalog.products().slice(0, 10));
  /** Keys of the texts story.promise… in public/i18n. Free delivery only shows while it is free. */
  promises = ['Hand', 'Fes', ...(SITE_CONFIG.shipping.cost ? [] : ['Delivery']), 'Cod', 'Returns'];
  inspiration = ['decoration-b', 'cups-c', 'decoration-c', 'leather-b', 'cups-b'].map(
    (name) => `/img/story/${name}.webp`,
  );
}
