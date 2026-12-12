import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Lang, SITE_CONFIG } from '../../config/site.config';
import { CartService } from '../../core/cart.service';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './header.component.html',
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
