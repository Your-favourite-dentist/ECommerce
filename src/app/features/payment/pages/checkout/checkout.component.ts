import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-checkout',
  styleUrl: './checkout.component.css',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  id = input<string>();
  flag = signal('cash');

  checkoutForm = this.formBuilder.group({
    shippingAddress: this.formBuilder.group({
      details: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      city: ['', [Validators.required]],
    }),
  });

  submitForm(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const cartId = this.id();
    if (!cartId) {
      console.log('cartId is missing');
      return;
    }

    if (this.flag() === 'cash') {
      this.cartService.createCashOrder(cartId, this.checkoutForm.value).subscribe({
        next: (res) => {
          console.log(res);
          this.router.navigate(['/orders']);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.cartService.createCheckOut(cartId, this.checkoutForm.value).subscribe({
        next: (res) => {
          window.open(res.session.url, '_self');
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
}