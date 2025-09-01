import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _isAuthenticated$ = new BehaviorSubject<boolean>(false);
  private readonly _router = inject(Router);

  isAuthenticated = this._isAuthenticated$.asObservable();

  login(username: string, password: string) {
    // Implement your authentication logic here
    if (username === 'admin' && password === 'admin') {
      this._isAuthenticated$.next(true);
      this._router.navigate(['/']);
    }
  }

  logout(): void {
    this._isAuthenticated$.next(false);
    this._router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this._isAuthenticated$.value;
  }
}
