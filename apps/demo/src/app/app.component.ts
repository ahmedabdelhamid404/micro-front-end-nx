import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '@micro/authentication';

@Component({
  imports: [RouterModule, CommonModule],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private _authService = inject(AuthService);

  isAuthenticated$ = this._authService.isAuthenticated;

  logout() {
    this._authService.logout();
  }
}
