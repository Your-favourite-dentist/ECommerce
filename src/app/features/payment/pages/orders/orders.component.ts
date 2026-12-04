import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-orders',
  styleUrl: './orders.component.css',
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  private readonly cartService = inject(CartService);
  private readonly platformId = inject(PLATFORM_ID);

  orders = signal<any[]>([]);

  ngOnInit(): void {
    this.getUserOrders();
  }

  getUserOrders(): void {
    if (isPlatformBrowser(this.platformId)) {
      const user = JSON.parse(localStorage.getItem('userData')!);

      this.cartService.getUserOrders(user._id).subscribe({
        next: (res) => {
          console.log(res);
          this.orders.set(res);
        },
      });
    }
  }
}