import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <main class="site-main">
      <div class="container container--narrow">
        <h1 class="page-title">{{ i18n.t('notFound.title') }}</h1>
        <p>{{ i18n.t('notFound.text') }}</p>
        <div class="order-actions">
          <a class="button button--dark" [routerLink]="links.page('shop')">{{ i18n.t('nav.all') }}</a>
          <a class="button" [routerLink]="links.page('home')">{{ i18n.t('nav.home') }}</a>
        </div>
      </div>
    </main>
  `,
})
export class NotFound {
  i18n = inject(I18n);
  links = inject(LinksService);
}
