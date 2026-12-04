import { Component, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { BrandsService } from '../../brands.service';

@Component({
  imports: [CardComponent, RouterLink],
  selector: 'app-brand-details',
  styleUrl: './brand-details.component.css',
  templateUrl: './brand-details.component.html',
})
export class BrandDetailsComponent {
  private readonly brandsService = inject(BrandsService);

  id = input<string>();
  brandDetails = signal<any | null>(null);
  brandProducts = signal<any[]>([]);

  constructor() {
    effect(() => {
      const brandId = this.id();
      if (brandId) {
        this.getBrandData(brandId);
      }
    });
  }

  getBrandData(brandId: string): void {
    this.brandsService.getSpecificBrand(brandId).subscribe({
      next: (res) => {
        this.brandDetails.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });

    this.brandsService.getBrandProducts(brandId).subscribe({
      next: (res) => {
        this.brandProducts.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}