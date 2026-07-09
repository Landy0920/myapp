import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-otp',
  templateUrl: './otp.page.html',
  styleUrls: ['./otp.page.scss'],
  standalone: false,
})
export class OtpPage {
  code = '';
  verified = false;

  constructor(private router: Router) {}

  get maskedPhoneNumber(): string {
    const phoneNumber = history.state?.phoneNumber as string | undefined;

    if (!phoneNumber) {
      return '+60 phone number';
    }

    const visibleDigits = phoneNumber.replace(/\D/g, '').slice(-4);
    return visibleDigits ? `+60 ••• •${visibleDigits}` : '+60 phone number';
  }

  updateCode(value: string): void {
    this.code = value.replace(/\D/g, '').slice(0, 6);
  }

  verifyOtp(): void {
    this.verified = true;
    this.router.navigate(['/tabs/tab1']);
  }

  backToLogin(): void {
    this.router.navigate(['/login']);
  }
}
