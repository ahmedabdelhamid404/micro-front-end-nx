import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ProductsService } from '@micro/products-lib';
import { IProductsResponse } from '../../models/products-response.model';
import { UiCardComponent } from '@micro/ui';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CommonModule, UiCardComponent, RouterOutlet],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  private _productsService = inject(ProductsService);
  private _destroyRef = inject(DestroyRef);

  products: IProductsResponse[] = [];

  ngOnInit(): void {
    this._productsService
      .getProducts()
      .pipe(takeUntilDestroyed(this._destroyRef))
      .subscribe((response) => {
        this.products = response;
      });
  }
}
