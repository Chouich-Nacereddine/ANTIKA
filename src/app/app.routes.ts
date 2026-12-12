import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then((m) => m.Home) },
  { path: 'shop', loadComponent: () => import('./pages/shop/shop.component').then((m) => m.Shop) },
  {
    path: 'products/:slug',
    loadComponent: () => import('./pages/product/product.component').then((m) => m.ProductPage),
  },
  { path: 'cart', loadComponent: () => import('./pages/cart/cart.component').then((m) => m.Cart) },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.Contact),
  },
  { path: '**', redirectTo: '' },
];
