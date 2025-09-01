import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '@micro/authentication';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private _fb = inject(FormBuilder);
  private _authService = inject(AuthService);

  form = this._fb.group({
    userName: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  handleSubmit() {
    if (this.form.valid) {
      const username = this.form.value.userName || '';
      const password = this.form.value.userName || '';
      this._authService.login(username, password);
    }
  }
}
