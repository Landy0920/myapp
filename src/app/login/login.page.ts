import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  phoneNumber = '';
  password = '';
  passwordVisible = false;

  constructor(private router: Router) {}

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  signIn(): void {
    this.router.navigate(['/otp'], {
      state: {
        phoneNumber: this.phoneNumber,
      },
    });
  }

  goToForgotPassword(): void {
    this.router.navigate(['/forgot-password']);
  }

  goToSignup(): void {
    this.router.navigate(['/signup']);
  }
}
