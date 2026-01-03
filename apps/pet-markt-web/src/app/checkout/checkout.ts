import { Component, inject } from '@angular/core';
import { CartStore } from '../stores/cart.store';
import { DecimalPipe } from '@angular/common';
import { Stripe } from '../services/stripe';

@Component({
  selector: 'app-checkout',
  imports: [DecimalPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  cartStore = inject(CartStore);
  stripeService = inject(Stripe);

  checkout() {
    this.stripeService.createCheckoutSession().subscribe(({ url }) => {
      location.href = url;
    });
  }
}
