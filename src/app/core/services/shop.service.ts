import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';


@Service()
export class ShopService {

  private readonly httpClient = inject(HttpClient);

  getAllProducts(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products`);
  }

  getSingleProduct(productId: string | number): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products/${productId}`);
  }
}