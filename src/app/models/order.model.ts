import { Lang } from '../config/site.config';
import { L10n } from './catalog.model';

export interface Customer {
  name: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
}

/** Name and price are copied, so an old order never changes when a product does. */
export interface OrderItem {
  productId: number;
  name: L10n;
  size?: string;
  unitPrice: number;
  quantity: number;
}

/** V1 uses `draft` (message not sent yet) and `placed`. The others are for the V2 dashboard. */
export type OrderStatus = 'draft' | 'placed' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

/** `cod` = cash on delivery. `card` is reserved for the future payment gateway. */
export type PaymentMethod = 'cod' | 'card';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface Payment {
  method: PaymentMethod;
  status: PaymentStatus;
  /** Transaction number given by the payment gateway. */
  transactionId?: string;
}

export interface Order {
  /** Reference shown to the customer, e.g. ANT-261219-K7QF. */
  ref: string;
  createdAt: string; // ISO date
  status: OrderStatus;
  lang: Lang;
  customer: Customer;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  currency: string;
  payment: Payment;
  /** When the customer accepted the terms of sale (ISO date). The seller must be able to prove it. */
  termsAcceptedAt: string;
}
