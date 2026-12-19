
import { Injectable } from '@angular/core';

declare global {
  interface Window {
    fbq?: (
      command: string,
      event: string,
      params?: Record<string, any>,
      options?: Record<string, any>
    ) => void;
  }
}

@Injectable({
  providedIn: 'root'
})
export class MetaPixelService {

  private readonly pixelId = '1407266441123786';

  private get isAvailable(): boolean {
    return typeof window !== 'undefined'
      && typeof window.fbq === 'function';
  }

  // Track standard Meta events
  track(
    event: string,
    params: Record<string, any> = {},
    eventId?: string
  ): void {

    if (!this.isAvailable) return;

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
