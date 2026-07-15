import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reset-code',
  templateUrl: './reset-code.page.html',
  styleUrls: ['./reset-code.page.scss'],
  standalone: false,
})
export class ResetCodePage {
  phoneNumber = history.state?.phoneNumber || '';
  resetCode = '';

  constructor(private router: Router) {}

  updateResetCode(value: string): void {
    this.resetCode = value.replace(/\D/g, '').slice(0, 6);
  }

  confirmCode(): void {
    this.router.navigate(['/reset-password'], {
      state: {
        phoneNumber: this.phoneNumber,
      },
    });
  }

  backToForgotPassword(): void {
    this.router.navigate(['/forgot-password']);
  }
}
