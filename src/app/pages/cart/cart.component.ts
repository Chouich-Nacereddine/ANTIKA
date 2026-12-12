import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../config/site.config';
import { CartService } from '../../core/cart.service';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-cart',
  imports: [FormsModule, RouterLink],
  templateUrl: './cart.component.html',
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
      .map(
        (l) =>
          `• ${l.product.name.fr}${l.size ? ' (' + l.size + ')' : ''} x${l.qty} — ${this.i18n.money((l.product.salePrice ?? l.product.price) * l.qty)}`,
      )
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
      fetch(c.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: this.form,
          lines: this.cart.lines(),
          total: this.cart.total(),
        }),
      });
    }
    this.cart.clear();
  }
}
