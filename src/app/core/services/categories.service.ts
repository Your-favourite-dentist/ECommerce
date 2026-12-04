import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class CategoriesService {
  private readonly http = inject(HttpClient);

  getAllCategories(): Observable<any> {
    return this.http.get('https://ecommerce.routemisr.com/api/v1/categories');
  }

  getSpecificCategory(id: string): Observable<any> {
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}`);
  }

  getSubCategoriesOfCategory(id: string): Observable<any> {
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`);
  }
}