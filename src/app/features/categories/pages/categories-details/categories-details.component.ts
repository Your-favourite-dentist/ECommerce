import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CategoriesService } from '../../../../core/services/categories.service';

@Component({
  imports: [RouterLink],
  selector: 'app-categories-details',
  styleUrl: './categories-details.component.css',
  templateUrl: './categories-details.component.html',
})
export class CategoriesDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly categoriesService = inject(CategoriesService);

  category = signal<any>(null);
  subCategories = signal<any[]>([]);
  notFound = signal(false);

  ngOnInit(): void {
    this.getId();
  }

  getId(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const id = params.get('id')!;
      this.getCategoryDetails(id);
      this.getSubCategories(id);
    });
  }

  getCategoryDetails(id: string): void {
    this.category.set(null);
    this.notFound.set(false);

    this.categoriesService.getSpecificCategory(id).subscribe({
      next: (res) => this.category.set(res.data),
      error: () => this.notFound.set(true),
    });
  }

  getSubCategories(id: string): void {
    this.categoriesService.getSubCategoriesOfCategory(id).subscribe({
      next: (res) => this.subCategories.set(res.data),
    });
  }
}