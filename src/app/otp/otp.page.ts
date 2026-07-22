import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-otp',
  templateUrl: './otp.page.html',
  styleUrls: ['./otp.page.scss'],
  standalone: false,
})
export class OtpPage implements OnDestroy {
  code = '';
  verified = false;
  showSuccessTransition = false;
  private transitionTimer?: ReturnType<typeof setTimeout>;

  constructor(private router: Router) {}

  get maskedPhoneNumber(): string {
    const phoneNumber = history.state?.phoneNumber as string | undefined;

    if (!phoneNumber) {
      return '+60 phone number';
    }

    const visibleDigits = phoneNumber.replace(/\D/g, '').slice(-3);
    return visibleDigits ? `+60 ... •${visibleDigits}` : '+60 phone number';
  }

  updateCode(value: string): void {
    this.code = value.replace(/\D/g, '').slice(0, 6);
  }

  verifyOtp(): void {
    if (this.showSuccessTransition) {
      return;
    }

    this.verified = true;
    this.showSuccessTransition = true;
    this.transitionTimer = setTimeout(() => {
      this.router.navigate(['/tabs/tab1'], { replaceUrl: true });
    }, 2000);
  }

  backToLogin(): void {
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    if (this.transitionTimer) {
      clearTimeout(this.transitionTimer);
    }
  }
}
