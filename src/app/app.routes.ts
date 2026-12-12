import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  { path: 'shop', loadComponent: () => import('./pages/shop/shop').then((m) => m.Shop) },
  { path: 'products/:slug', loadComponent: () => import('./pages/product/product').then((m) => m.ProductPage) },
  { path: 'cart', loadComponent: () => import('./pages/cart/cart').then((m) => m.Cart) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact) },
  { path: '**', redirectTo: '' },
];
