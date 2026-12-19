import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';
import { OrderService } from '../../core/order.service';
import { unitPrice } from '../../models/catalog.model';

@Component({
  selector: 'app-cart',
  imports: [FormsModule, RouterLink],
  templateUrl: './cart.component.html',
})
export class Cart {
  i18n = inject(I18n);
  links = inject(LinksService);
  /** The generated page stays empty: the cart and the order only exist in the browser. */
  ready = isPlatformBrowser(inject(PLATFORM_ID));
  cart = inject(CartService);
  private orders = inject(OrderService);
  private router = inject(Router);

  form = { name: '', phone: '', city: '', address: '', notes: '' };
  acceptTerms = false;
  unitPrice = unitPrice;
  invalid = signal(false);
  termsMissing = signal(false);
  sending = signal(false);
  failed = signal(false);

  async submit(valid: boolean): Promise<void> {
    this.invalid.set(!valid);
    this.termsMissing.set(!this.acceptTerms);
    if (!valid || !this.acceptTerms || this.sending()) return;
    this.failed.set(false);
    this.sending.set(true);
    try {
      await this.orders.place(this.form);
      this.router.navigateByUrl(this.links.page('order'));
    } catch {
      this.failed.set(true);
    } finally {
      this.sending.set(false);
    }
  }
}
