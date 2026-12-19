import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Lang, SITE_CONFIG } from '../../config/site.config';
import { ConsentService } from '../../core/consent.service';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.htm',
})
export class Footer {
  i18n = inject(I18n);
  links = inject(LinksService);
  private router = inject(Router);
  consent = inject(ConsentService);
  hasPixel = !!SITE_CONFIG.metaPixelId;
  social = SITE_CONFIG.social;
  payments = SITE_CONFIG.payments;
  brand = SITE_CONFIG.brand.name;
  year = new Date().getFullYear();

  onLang(code: string): void {
    this.router.navigateByUrl(this.links.translated(code as Lang));
  }
}
