import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandsService } from '../../brands.service';

@Component({
  imports: [RouterLink],
  selector: 'app-brand',
  styleUrl: './brand.component.css',
  templateUrl: './brand.component.html',
})
export class BrandComponent implements OnInit {
  private readonly brandsService = inject(BrandsService);

  allBrands = signal<any[]>([]);

  ngOnInit(): void {
    this.getBrands();
  }

  getBrands(): void {
    this.brandsService.getAllBrands().subscribe({
      next: (res) => {
        this.allBrands.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}