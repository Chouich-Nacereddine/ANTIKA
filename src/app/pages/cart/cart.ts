import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../config/site.config';
import { CartService } from '../../core/cart.service';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-cart',
  imports: [FormsModule, RouterLink],
  template: `
    <main class="site-main">
      <div class="container container--narrow">
        <h1 class="page-title">{{ i18n.t('cart.title') }}</h1>

        @if (cart.detailed().length === 0) {
          <p>{{ i18n.t('cart.empty') }}</p>
          <a class="button" routerLink="/shop">{{ i18n.t('cart.continue') }}</a>
        } @else {
          <ul class="cart-lines">
            @for (l of cart.detailed(); track $index; let i = $index) {
              <li class="cart-line">
                <img [src]="l.product.images[0]" alt="" />
                <div class="cart-line__info">
                  <a [routerLink]="['/products', l.product.slug]">{{ i18n.tr(l.product.name) }}</a>
                  @if (l.size) { <small>{{ i18n.t('common.size') }}: {{ l.size }}</small> }
                  <button type="button" class="link" (click)="cart.remove(i)">{{ i18n.t('common.remove') }}</button>
                </div>
                <div class="qty">
                  <button type="button" (click)="cart.setQty(i, l.qty - 1)">−</button>
                  <span>{{ l.qty }}</span>
                  <button type="button" (click)="cart.setQty(i, l.qty + 1)">+</button>
                </div>
                <strong>{{ i18n.money((l.product.salePrice ?? l.product.price) * l.qty) }}</strong>
              </li>
            }
          </ul>

          <p class="cart-total">{{ i18n.t('common.total') }}: <strong>{{ i18n.money(cart.total()) }}</strong></p>

          <h2 class="section__title">{{ i18n.t('cart.checkoutTitle') }}</h2>
          <form class="form" #f="ngForm" (ngSubmit)="submit(f.valid ?? false)">
            <label>{{ i18n.t('cart.fullName') }}
              <input name="name" [(ngModel)]="form.name" required />
            </label>
            <label>{{ i18n.t('cart.phone') }}
              <input name="phone" type="tel" [(ngModel)]="form.phone" required />
            </label>
            <label>{{ i18n.t('cart.city') }}
              <input name="city" [(ngModel)]="form.city" required />
            </label>
            <label>{{ i18n.t('cart.address') }}
              <input name="address" [(ngModel)]="form.address" required />
            </label>
            <label>{{ i18n.t('cart.notes') }}
              <textarea name="notes" rows="3" [(ngModel)]="form.notes"></textarea>
            </label>
            @if (invalid()) { <p class="error">{{ i18n.t('cart.required') }}</p> }
            <p class="cod-note">{{ i18n.t('cart.codNote') }}</p>
            <button type="submit" class="button button--dark">{{ i18n.t('cart.placeOrder') }}</button>
          </form>
        }
      </div>
    </main>
  `,
})
export class Cart {
  i18n = inject(I18n);
  cart = inject(CartService);

  form = { name: '', phone: '', city: '', address: '', notes: '' };
  invalid = signal(false);

  submit(valid: boolean): void {
    this.invalid.set(!valid);
    if (!valid) return;

    const lines = this.cart
      .detailed()
      .map((l) => `• ${l.product.name.fr}${l.size ? ' (' + l.size + ')' : ''} x${l.qty} — ${this.i18n.money((l.product.salePrice ?? l.product.price) * l.qty)}`)
      .join('\n');
    const msg =
      `${this.i18n.t('cart.orderIntro')}\n\n${lines}\n\n${this.i18n.t('common.total')}: ${this.i18n.money(this.cart.total())}\n\n` +
      `${this.form.name}\n${this.form.phone}\n${this.form.city}\n${this.form.address}\n${this.form.notes}`;

    const c = SITE_CONFIG.checkout;
    if (c.mode === 'whatsapp') {
      window.open(`https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    } else if (c.mode === 'email') {
      window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(this.i18n.t('cart.orderIntro'))}&body=${encodeURIComponent(msg)}`;
    } else if (c.mode === 'api' && c.apiUrl) {
      fetch(c.apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ customer: this.form, lines: this.cart.lines(), total: this.cart.total() }) });
    }
    this.cart.clear();
  }
}
