import { Injectable, computed, inject, signal } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import { unitPrice } from '../models/catalog.model';
import { Customer, Order, OrderItem, PaymentMethod } from '../models/order.model';
import { CartService } from './cart.service';
import { StoreRepository } from './data/store.repository';
import { I18n } from './i18n.service';
import { LinksService } from './links.service';
import { MetaPixelService } from './meta-pixel.service';

const KEY = 'antika_order';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private repo = inject(StoreRepository);
  private cart = inject(CartService);
  private i18n = inject(I18n);
  private links = inject(LinksService);
  private pixel = inject(MetaPixelService);

  readonly channel = SITE_CONFIG.checkout.mode;

  /** Kept for the browser session: phones often reload the page after a trip to WhatsApp. */
  readonly current = signal<Order | null>(this.restore());

  /** Opens the ready-made WhatsApp or e-mail message (empty in API mode). */
  readonly messageLink = computed(() => {
    const order = this.current();
    return order ? this.buildLink(order) : '';
  });

  /** Only call it once the customer has accepted the terms. Prepares the order and opens the message. The cart is only cleared by complete(). */
  async place(
    customer: Customer,
    method: PaymentMethod = SITE_CONFIG.payments[0],
  ): Promise<void> {
    const order: Order = {
      ref: this.newRef(),
      createdAt: new Date().toISOString(),
      status: 'draft',
      lang: this.i18n.lang(),
      customer: { ...customer },
      items: this.cart.detailed().map((l) => ({
        productId: l.product.id,
        name: l.product.name,
        size: l.size,
        unitPrice: unitPrice(l.product),
        quantity: l.qty,
      })),
      subtotal: this.cart.subtotal(),
      shipping: this.cart.shipping,
      total: this.cart.total(),
      currency: SITE_CONFIG.currency.code,
      payment: { method, status: 'pending' },
      termsAcceptedAt: new Date().toISOString(),
    };

    this.pixel.initiateCheckout(this.productIds(order), order.total, this.quantity(order));

    if (this.channel === 'api') {
      const res = await fetch(SITE_CONFIG.checkout.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });
      if (!res.ok) throw new Error(`Order API answered ${res.status}`);
      this.setCurrent(order);
      await this.complete();
      return;
    }

    // Open the message before waiting for anything: browsers block windows opened later.
    this.setCurrent(order);
    const link = this.messageLink();
    if (this.channel === 'whatsapp') window.open(link, '_blank', 'noopener');
    else window.location.href = link;
    await this.repo.saveOrder(order);
  }

  /** The order has been sent: empty the cart and record the purchase once. */
  async complete(): Promise<void> {
    const draft = this.current();
    if (!draft || draft.status !== 'draft') return;
    const order: Order = { ...draft, status: 'placed' };
    this.setCurrent(order);
    this.cart.clear();
    this.pixel.purchase(order.ref, this.productIds(order), order.total, this.quantity(order));
    await this.repo.saveOrder(order);
  }

  /** e.g. "Ambre (M) x1", in the current language. */
  itemLabel(item: OrderItem): string {
    return `${this.i18n.tr(item.name)}${item.size ? ` (${item.size})` : ''} x${item.quantity}`;
  }

  private productIds(order: Order): string[] {
    return order.items.map((i) => String(i.productId));
  }

  private quantity(order: Order): number {
    return order.items.reduce((n, i) => n + i.quantity, 0);
  }

  private buildLink(order: Order): string {
    const c = SITE_CONFIG.checkout;
    const message = encodeURIComponent(this.message(order));
    if (this.channel === 'whatsapp') return `https://wa.me/${c.whatsappNumber}?text=${message}`;
    if (this.channel === 'email') {
      const subject = encodeURIComponent(`${this.i18n.t('cart.orderIntro')} ${order.ref}`);
      return `mailto:${c.email}?subject=${subject}&body=${message}`;
    }
    return '';
  }

  private message(order: Order): string {
    const t = (key: string) => this.i18n.t(key);
    const { customer } = order;
    const shipping = order.shipping ? this.i18n.money(order.shipping) : t('cart.free');
    return [
      `${t('cart.orderIntro')} ${order.ref}`,
      '',
      ...order.items.map(
        (i) => `• ${this.itemLabel(i)} : ${this.i18n.money(i.unitPrice * i.quantity)}`,
      ),
      '',
      `${t('cart.delivery')} : ${shipping}`,
      `${t('common.total')} : ${this.i18n.money(order.total)}`,
      '',
      `${t('cart.fullName')} : ${customer.name}`,
      `${t('cart.phone')} : ${customer.phone}`,
      `${t('cart.city')} : ${customer.city}`,
      `${t('cart.address')} : ${customer.address}`,
      ...(customer.notes ? [customer.notes] : []),
      '',
      `${t('order.termsAccepted')} ${window.location.origin}${this.links.page('terms')}`,
    ].join('\n');
  }

  /** Short reference to quote on the phone, e.g. ANT-261219-K7QF. */
  private newRef(): string {
    const day = new Date().toISOString().slice(2, 10).replaceAll('-', '');
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = crypto.getRandomValues(new Uint8Array(4));
    return `ANT-${day}-${Array.from(bytes, (b) => chars[b % chars.length]).join('')}`;
  }

  private setCurrent(order: Order): void {
    this.current.set(order);
    try { sessionStorage.setItem(KEY, JSON.stringify(order)); } catch { /* ignore */ }
  }

  private restore(): Order | null {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
      return saved?.items ? saved : null; // ignore the format used before orders had items
    } catch { return null; }
  }
}
