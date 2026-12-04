import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ShopService } from '../../../../core/services/shop.service';
import { Product } from '../../../../core/models/product.interface';

@Component({
  imports: [],
  selector: 'app-shop-details',
  styleUrl: './shop-details.component.css',
  templateUrl: './shop-details.component.html',
})
export class ShopDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly shopService = inject(ShopService);

  productId = signal('');
  product = signal<Product | null>(null);

  ngOnInit(): void {
    this.getId();
  }

  getId(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const id = params.get('id')!;
      this.productId.set(id);
      this.getProductDetails(id);
    });
  }

  getProductDetails(id: string): void {
    this.shopService.getSingleProduct(id).subscribe({
      next: (res) => {
        this.product.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}