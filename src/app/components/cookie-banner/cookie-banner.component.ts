import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsentService } from '../../core/consent.service';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';

/** Accept and refuse look the same on purpose: refusing must be as easy as accepting. */
@Component({
  selector: 'app-cookie-banner',
  imports: [RouterLink],
  template: `
    @if (consent.bannerOpen()) {
      <section class="cookie-banner" role="region" [attr.aria-label]="i18n.t('cookies.title')">
        <p>
          <strong>{{ i18n.t('cookies.title') }}</strong>
          {{ i18n.t('cookies.text') }}
          <a [routerLink]="links.page('privacy')">{{ i18n.t('cookies.more') }}</a>
        </p>
        <div class="cookie-banner__actions">
          <button type="button" class="button" (click)="consent.choose('refused')">
            {{ i18n.t('cookies.refuse') }}
          </button>
          <button type="button" class="button" (click)="consent.choose('accepted')">
            {{ i18n.t('cookies.accept') }}
          </button>
        </div>
      </section>
    }
  `,
})
export class CookieBanner {
  i18n = inject(I18n);
  links = inject(LinksService);
  consent = inject(ConsentService);
}
