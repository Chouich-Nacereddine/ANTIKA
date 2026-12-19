import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, isDevMode } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import { ConsentService } from './consent.service';

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

@Injectable({
  providedIn: 'root'
})
export class MetaPixelService {

  private readonly pixelId = SITE_CONFIG.metaPixelId;
  private doc = inject(DOCUMENT);
  private consent = inject(ConsentService);
  private wasAccepted = this.consent.choice() === 'accepted';

  constructor() {
    if (this.wasAccepted) this.start();
    effect(() => {
      const accepted = this.consent.choice() === 'accepted';
      if (accepted === this.wasAccepted) return;
      this.wasAccepted = accepted;
      if (accepted) {
        this.start();
        this.pageView(); // the page where the visitor accepted
      } else {
        this.stop();
      }
    });
  }

  private get isAvailable(): boolean {
    return !!this.pixelId && this.consent.choice() === 'accepted';
  }

  /** Meta's own loader, run only once the visitor has accepted. */
  private start(): void {
    if (!this.pixelId || isDevMode()) return;
    if (window.fbq) {
      window.fbq('consent', 'grant');
    } else {
      const fbq = ((...args: unknown[]) => {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
      }) as Fbq;
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      fbq.queue = [];
      window.fbq = window._fbq = fbq;

      const script = this.doc.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      this.doc.head.appendChild(script);

      fbq('set', 'autoConfig', false, this.pixelId);
      fbq('init', this.pixelId);
    }
  }

  /** The visitor changed their mind: stop sending and delete Meta's cookies. */
  private stop(): void {
    window.fbq?.('consent', 'revoke');
    const host = this.doc.location.hostname;
    const domains = ['', ...host.split('.').map((_, i, all) => `;domain=.${all.slice(i).join('.')}`)];
    for (const name of ['_fbp', '_fbc'])
      for (const domain of domains) this.doc.cookie = `${name}=;path=/;max-age=0${domain}`;
  }

  // Track standard Meta events
  track(
    event: string,
    params: Record<string, any> = {},
    eventId?: string
  ): void {

    if (!this.isAvailable) return;

    // Local development must not pollute the real Meta statistics.
    if (isDevMode()) {
      console.debug('[Meta Pixel]', event, params);
      return;
    }

    if (eventId) {
      window.fbq!(
        'track',
        event,
        params,
        { eventID: eventId }
      );
    } else {
      window.fbq!('track', event, params);
    }
  }

  // Track custom events
  trackCustom(
    event: string,
    params: Record<string, any> = {}
  ): void {

    if (!this.isAvailable) return;

    if (isDevMode()) {
      console.debug('[Meta Pixel]', event, params);
      return;
    }

    window.fbq!('trackCustom', event, params);
  }

  // Page navigation
  pageView(): void {
    this.track('PageView');
  }

  // Product viewed
  viewContent(
    productId: string,
    price: number,
    currency = 'MAD'
  ): void {

    this.track('ViewContent', {
      content_ids: [productId],
      content_type: 'product',
      value: price,
      currency
    });
  }

  // Product added to cart
  addToCart(
    productId: string,
    price: number,
    quantity = 1,
    currency = 'MAD'
  ): void {

    this.track('AddToCart', {
      content_ids: [productId],
      content_type: 'product',
      contents: [
        {
          id: productId,
          quantity,
          item_price: price
        }
      ],
      value: price * quantity,
      currency
    });
  }

  // Checkout started
  initiateCheckout(
    productIds: string[],
    total: number,
    quantity: number,
    currency = 'MAD'
  ): void {

    this.track('InitiateCheckout', {
      content_ids: productIds,
      content_type: 'product',
      value: total,
      num_items: quantity,
      currency
    });
  }

  // Purchase completed
  purchase(
    orderId: string,
    productIds: string[],
    total: number,
    quantity: number,
    currency = 'MAD'
  ): void {

    this.track(
      'Purchase',
      {
        content_ids: productIds,
        content_type: 'product',
        value: total,
        num_items: quantity,
        currency
      },
      `order_${orderId}`
    );
  }
}
