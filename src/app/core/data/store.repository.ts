import { Category, Product } from '../../models/catalog.model';
import { Order } from '../../models/order.model';

/**
 * The only door between the store and its data.
 *
 * V1 uses LocalStoreRepository (data files). To move to Supabase or Firebase in V2, write a class
 * that extends this one and swap it in app.config.ts: pages and services do not change.
 */
export abstract class StoreRepository {
  abstract getCategories(): Promise<Category[]>;
  abstract getProducts(): Promise<Product[]>;

  /** Creates the order, or updates it when an order with the same `ref` exists. */
  abstract saveOrder(order: Order): Promise<void>;
}
