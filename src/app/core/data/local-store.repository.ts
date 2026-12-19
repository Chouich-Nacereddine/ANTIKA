import { Injectable } from '@angular/core';
import { CATEGORIES, PRODUCTS } from '../../data/products.data';
import { Category, Product } from '../../models/catalog.model';
import { Order } from '../../models/order.model';
import { StoreRepository } from './store.repository';

/** V1: the catalogue comes from the files in src/app/data. */
@Injectable()
export class LocalStoreRepository extends StoreRepository {
  async getCategories(): Promise<Category[]> {
    return CATEGORIES;
  }

  async getProducts(): Promise<Product[]> {
    return PRODUCTS;
  }

  /** Nothing to store without a database: in V1 the shop receives the order by WhatsApp or e-mail. */
  async saveOrder(_order: Order): Promise<void> {}
}
