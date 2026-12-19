import { Component, ElementRef, HostListener, effect, inject, signal, viewChild } from '@angular/core';
import { IsActiveMatchOptions, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SITE_CONFIG } from '../../config/site.config';
import { CartService } from '../../core/cart.service';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './header.component.html',
})
export class Header {
  i18n = inject(I18n);
  links = inject(LinksService);
  cart = inject(CartService);
  private router = inject(Router);

  brand = SITE_CONFIG.brand;
  menu = SITE_CONFIG.menu;
  /** The fragment must match too, so "Home" and "Categories" are never highlighted together. */
  activeOptions: IsActiveMatchOptions = {
    paths: 'exact',
    queryParams: 'ignored',
    matrixParams: 'ignored',
    fragment: 'exact',
  };
  menuOpen = signal(false);
  langOpen = signal(false);
  searchOpen = signal(false);
  query = '';

  private cartLink = viewChild.required<ElementRef<HTMLElement>>('cartLink');
  private lastCount = this.cart.count();

  constructor() {
    // The cart swings like a basket when a product is added.
    effect(() => {
      const count = this.cart.count();
      const added = count > this.lastCount;
      this.lastCount = count;
      if (!added || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.cartLink().nativeElement.animate(
        { transform: ['rotate(0)', 'rotate(-14deg)', 'rotate(11deg)', 'rotate(-6deg)', 'rotate(0)'] },
        { duration: 650, easing: 'ease-in-out' },
      );
    });
  }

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

  search(): void {
    this.router.navigate([this.links.page('shop')], { queryParams: { q: this.query || null } });
    this.searchOpen.set(false);
  }
}
