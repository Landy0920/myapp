import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: false,
})
export class SignupPage {
  fullName = '';
  phoneNumber = '';
  bod = '';
  password = '';
  confirmPassword = '';
  otpCode = '';
  otpSent = false;
  passwordVisible = false;
  confirmPasswordVisible = false;
  signupSuccess = false;
  private successRedirectTimer?: ReturnType<typeof setTimeout>;

  constructor(private router: Router) {}

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleConfirmPasswordVisibility(): void {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

  get passwordsMatch(): boolean {
    return this.password.length > 0 && this.password === this.confirmPassword;
  }

  sendOtp(): void {
    this.otpSent = true;
  }

  updateOtpCode(value: string): void {
    this.otpCode = value.replace(/\D/g, '').slice(0, 6);
  }

  openDatePicker(input: HTMLInputElement): void {
    input.focus();

    if (typeof input.showPicker === 'function') {
      input.showPicker();
    }
  }

  createAccount(): void {
    this.signupSuccess = true;
    this.successRedirectTimer = setTimeout(() => {
      this.backToLogin();
    }, 3000);
  }

  backToLogin(): void {
    if (this.successRedirectTimer) {
      clearTimeout(this.successRedirectTimer);
    }

    this.router.navigate(['/login']);
  }
}
