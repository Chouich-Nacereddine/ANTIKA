import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SITE_CONFIG } from './config/site.config';
import { Announcement } from './components/announcement/announcement';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Announcement],
  template: `
    <app-announcement />
    <app-header />
    <router-outlet />
    <app-footer />
  `,
})
export class App {
  private doc = inject(DOCUMENT);

  constructor() {
    this.applyTheme();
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
    if (t.fontsUrl) {
      const link = this.doc.createElement('link');
      link.rel = 'stylesheet';
      link.href = t.fontsUrl;
      this.doc.head.appendChild(link);
    }
    this.doc.title = SITE_CONFIG.brand.name;
  }
}
