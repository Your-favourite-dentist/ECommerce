import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoriesService } from '../../../../core/services/categories.service';

@Component({
  imports: [RouterLink],
  selector: 'app-category-section',
  styleUrl: './category-section.component.css',
  templateUrl: './category-section.component.html',
})
export class CategorySectionComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);

  allCategories = signal<any[]>([]);

  ngOnInit(): void {
    this.getAllCategories();
  }

  getAllCategories(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (res) => this.allCategories.set(res.data),
    });
  }
}