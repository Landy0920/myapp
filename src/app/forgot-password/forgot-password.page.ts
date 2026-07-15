import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  standalone: false,
})
export class ForgotPasswordPage {
  phoneNumber = '';

  constructor(private router: Router) {}

  sendResetCode(): void {
    this.router.navigate(['/reset-code'], {
      state: {
        phoneNumber: this.phoneNumber,
      },
    });
  }

  backToLogin(): void {
    this.router.navigate(['/login']);
  }
}
