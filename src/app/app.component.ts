import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { SITE_CONFIG } from './config/site.config';
import { Announcement } from './components/announcement/announcement.component';
import { CookieBanner } from './components/cookie-banner/cookie-banner.component';
import { Footer } from './components/footer/footer.component';
import { Header } from './components/header/header.component';
import { MetaPixelService } from './core/meta-pixel.service';
import { SeoService } from './core/seo.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Announcement, CookieBanner],
  templateUrl: './app.component.html',
})
export class App {
  /** Never part of the generated pages: the choice is only known in the browser. */
  showCookieBanner = !!SITE_CONFIG.metaPixelId && isPlatformBrowser(inject(PLATFORM_ID));
  private doc = inject(DOCUMENT);
  private router = inject(Router);
  private pixel = inject(MetaPixelService);

  constructor() {
    inject(SeoService);
    this.applyTheme();
    this.trackPageViews();
  }

  /** One PageView per address; scrolling to a section of the same page is not a new view. */
  private trackPageViews(): void {
    let last = '';
    this.router.events.subscribe((e) => {
      if (!(e instanceof NavigationEnd)) return;
      const url = e.urlAfterRedirects.split('#')[0];
      if (url === last) return;
      last = url;
      this.pixel.pageView();
    });
  }

  /** Pushes SITE_CONFIG.theme into CSS variables and loads the web fonts. */
  private applyTheme(): void {
    const t = SITE_CONFIG.theme;
    const root = this.doc.documentElement.style;
    root.setProperty('--c-text', t.text);
    root.setProperty('--c-bg', t.background);
    root.setProperty('--c-accent', t.accent);
    root.setProperty('--c-button', t.button);
    root.setProperty('--c-sale', t.saleBadge);
    root.setProperty('--c-line', t.line);
    root.setProperty('--font-latin', t.fontLatin);
    root.setProperty('--font-arabic', t.fontArabic);
    root.setProperty('--cols', String(SITE_CONFIG.layout.productsPerRow));
    // The fonts may already be in a page generated during the build.
    if (t.fontsUrl && !this.doc.getElementById('fonts')) {
      const link = this.doc.createElement('link');
      link.id = 'fonts';
      link.rel = 'stylesheet';
      link.href = t.fontsUrl;
      this.doc.head.appendChild(link);
    }
  }
}
