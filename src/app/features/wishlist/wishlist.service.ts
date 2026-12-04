import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class WishlistService {
  private readonly httpClient = inject(HttpClient);

  addProductToWishlist(productId: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'wishlist', {
      productId: productId,
    });
  }

  removeProductFromWishlist(productId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `wishlist/${productId}`);
  }

  getLoggedUserWishlist(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + 'wishlist');
  }
}