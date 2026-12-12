import { Component, inject } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.htm',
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
