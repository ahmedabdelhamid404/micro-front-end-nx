import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly _httpClient = inject(HttpClient);

  getProducts() {
    return this._httpClient.get<any[]>('https://fakestoreapi.com/products');
  }
}
