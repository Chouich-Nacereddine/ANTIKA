import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Lang, SITE_CONFIG } from '../../config/site.config';
import { CartService } from '../../core/cart.service';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, FormsModule],
  template: `
    <header class="site-header">
      <div class="container site-header__inner">
        <button type="button" class="menu-toggle" (click)="menuOpen.set(!menuOpen())" [attr.aria-expanded]="menuOpen()" [attr.aria-label]="i18n.t('nav.menu')">
          <span></span><span></span><span></span>
        </button>

        <nav class="primary-nav" [class.is-open]="menuOpen()">
          <ul class="menu">
            @for (item of menu; track item.key) {
              <li>
                <a [routerLink]="item.link" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: item.link === '/' }" (click)="menuOpen.set(false)">
                  {{ i18n.t('nav.' + item.key) }}
                </a>
              </li>
            }
          </ul>
        </nav>

        <a class="site-logo" routerLink="/">
          @if (brand.logoImage) {
            <img [src]="brand.logoImage" [alt]="brand.name" />
          } @else {
            <span class="site-logo__text">{{ spaced(brand.name) }}</span>
          }
        </a>

        <div class="header-tools">
          <div class="lang-switcher" (click)="$event.stopPropagation()">
            <button type="button" class="lang-switcher__btn" (click)="langOpen.set(!langOpen())" [attr.aria-expanded]="langOpen()">
              {{ currentLabel() }} <span class="caret">▾</span>
            </button>
            @if (langOpen()) {
              <ul class="lang-switcher__list">
                @for (l of i18n.languages; track l.code) {
                  <li><a href="#" (click)="choose($event, l.code)" [attr.aria-current]="l.code === i18n.lang() ? 'true' : null">{{ l.label }}</a></li>
                }
              </ul>
            }
          </div>

          <button type="button" class="icon-btn" (click)="searchOpen.set(!searchOpen())" [attr.aria-label]="i18n.t('nav.search')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
          </button>

          <a class="icon-btn cart-link" routerLink="/cart" [attr.aria-label]="i18n.t('nav.cart')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
            @if (cart.count() > 0) { <span class="cart-count">{{ cart.count() }}</span> }
          </a>
        </div>
      </div>

      @if (searchOpen()) {
        <div class="search-panel">
          <div class="container">
            <form class="search-form" (ngSubmit)="search()">
              <input type="search" name="q" [(ngModel)]="query" [placeholder]="i18n.t('shop.searchPlaceholder')" />
              <button type="submit">{{ i18n.t('nav.search') }}</button>
            </form>
          </div>
        </div>
      }
    </header>
  `,
})
export class Header {
  i18n = inject(I18n);
  cart = inject(CartService);
  private router = inject(Router);

  brand = SITE_CONFIG.brand;
  menu = SITE_CONFIG.menu;
  menuOpen = signal(false);
  langOpen = signal(false);
  searchOpen = signal(false);
  query = '';

  @HostListener('document:click')
  closeMenus(): void {
    this.langOpen.set(false);
  }

  currentLabel(): string {
    return this.i18n.languages.find((l) => l.code === this.i18n.lang())?.label ?? '';
  }

  spaced(name: string): string {
    return Array.from(name.toUpperCase()).join(' ');
  }

  choose(ev: Event, code: Lang): void {
    ev.preventDefault();
    this.i18n.setLang(code);
    this.langOpen.set(false);
  }

  search(): void {
    this.router.navigate(['/shop'], { queryParams: { q: this.query || null } });
    this.searchOpen.set(false);
  }
}
