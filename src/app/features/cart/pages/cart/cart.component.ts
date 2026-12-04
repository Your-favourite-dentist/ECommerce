import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  imports: [RouterLink],
  selector: 'app-cart',
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  cartCount=signal(0)
  private readonly cartService = inject(CartService);

  cartDetails = signal<any | null>(null);
  cartId = signal<string>('');

  ngOnInit(): void {
    this.getCartData();
  }

  getCartData(): void {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log('CART RESPONSE:', res);
        this.cartDetails.set(res.data);
        this.cartId.set(res.cartId || res.data?._id || res.data?.id || '');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  deleteItem(id: string): void {
    this.cartService.removeSpecificCartItem(id).subscribe({
      next: (res) => {
        this.cartDetails.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  updateProduct(id: string, count: number): void {
    if (count < 1) {
      this.deleteItem(id);
      return;
    }
    this.cartService.updateCartProduct(id, count).subscribe({
      next: (res) => {
        this.cartDetails.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  clearCart(): void {
    this.cartService.clearUserCart().subscribe({
      next: () => {
        this.cartDetails.set(null);
        this.cartId.set('');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}