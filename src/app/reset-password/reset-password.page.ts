import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.page.html',
  styleUrls: ['./reset-password.page.scss'],
  standalone: false,
})
export class ResetPasswordPage {
  newPassword = '';
  confirmPassword = '';
  passwordVisible = false;
  confirmPasswordVisible = false;
  passwordReset = false;

  constructor(private router: Router) {}

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleConfirmPasswordVisibility(): void {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

  get passwordsMatch(): boolean {
    return this.newPassword.length > 0 && this.newPassword === this.confirmPassword;
  }

  resetPassword(): void {
    this.passwordReset = true;
  }

  backToResetCode(): void {
    this.router.navigate(['/reset-code']);
  }

  backToLogin(): void {
    this.router.navigate(['/login']);
  }
}
