import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    loadComponent: async () => {
      const mod = await import('./home/home');
      return mod.Home;
    },
  },
  {
    path: 'products',
    pathMatch: 'full',
    loadComponent: async () => {
      const mod = await import('./products/products');
      return mod.Products;
    },
  },
  {
    path: 'cart',
    pathMatch: 'full',
    loadComponent: async () => {
      const mod = await import('./cart/cart');
      return mod.Cart;
    },
  },
  {
    path: 'checkout',
    pathMatch: 'full',
    loadComponent: async () => {
      const mod = await import('./checkout/checkout');
      return mod.Checkout;
    },
  },
  {
    path: 'checkout/cancel',
    pathMatch: 'full',
    loadComponent: async () => {
      const mod = await import('./checkout/checkout-failure/checkout-failure');
      return mod.CheckoutFailure;
    },
  },
  {
    path: 'checkout/success',
    pathMatch: 'full',
    loadComponent: async () => {
      const mod = await import('./checkout/checkout-success/checkout-success');
      return mod.CheckoutSuccess;
    },
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
