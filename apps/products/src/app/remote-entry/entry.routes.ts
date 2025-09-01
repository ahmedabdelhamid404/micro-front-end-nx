import { Route } from '@angular/router';
import { ProductsComponent } from '../components/products/products.component';

export const remoteRoutes: Route[] = [
  { path: '', component: ProductsComponent },
];
