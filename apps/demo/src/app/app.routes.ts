import { loadRemoteModule } from '@nx/angular/mf';
import { Route } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { authGuard } from '@micro/authentication';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'products',
    loadChildren: () =>
      loadRemoteModule('products', './Routes').then((m) => m.remoteRoutes),
    canActivate: [authGuard],
  },
  {
    path: 'login',
    loadChildren: () =>
      loadRemoteModule('login', './Routes').then((m) => m.remoteRoutes),
  },
];
