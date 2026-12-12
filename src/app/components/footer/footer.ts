import { Component, inject } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="social">
          @if (social.facebook) {
            <a [href]="social.facebook" target="_blank" rel="noopener" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.5-3.2h-3.2V8.7c0-.9.4-1.7 1.8-1.7h1.5V4.2S15.5 4 14.3 4C11.8 4 10.2 5.5 10.2 8.2v2.6H7.5V14h2.7v8z"/></svg>
            </a>
          }
          @if (social.instagram) {
            <a [href]="social.instagram" target="_blank" rel="noopener" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/></svg>
            </a>
          }
          @if (social.tiktok) {
            <a [href]="social.tiktok" target="_blank" rel="noopener" aria-label="TikTok">TikTok</a>
          }
        </div>

        <div class="site-footer__bar">
          <div class="footer-selects">
            <label>
              <span>{{ i18n.t('common.language') }}</span>
              <select (change)="onLang($any($event.target).value)">
                @for (l of i18n.languages; track l.code) {
                  <option [value]="l.code" [selected]="l.code === i18n.lang()">{{ l.label }}</option>
                }
              </select>
            </label>
          </div>
          <ul class="payments">
            @for (p of payments; track p) { <li class="payments__chip payments__chip--{{ p }}">{{ p === 'cod' ? 'COD' : p.toUpperCase() }}</li> }
          </ul>
        </div>

        <p class="copyright">© {{ year }} {{ brand }}. {{ i18n.t('footer.rights') }}</p>
      </div>
    </footer>
  `,
})
export class Footer {
  i18n = inject(I18n);
  social = SITE_CONFIG.social;
  payments = SITE_CONFIG.payments;
  brand = SITE_CONFIG.brand.name;
  year = new Date().getFullYear();

  onLang(code: string): void {
    this.i18n.setLang(code as never);
  }
}
