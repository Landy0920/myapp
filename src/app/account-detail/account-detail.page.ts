import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

type AccountSection =
  | 'top-up'
  | 'points'
  | 'coins'
  | 'personal-information'
  | 'membership'
  | 'payment-methods'
  | 'address-book'
  | 'notification-settings'
  | 'help-support'
  | 'about-us';

interface SectionCopy {
  title: string;
  eyebrow: string;
  icon: string;
}

const SECTION_COPY: Record<AccountSection, SectionCopy> = {
  'top-up': { title: 'Top Up', eyebrow: 'Add balance instantly', icon: 'wallet-outline' },
  points: { title: 'My Point', eyebrow: 'Track rewards and redemptions', icon: 'ribbon-outline' },
  coins: { title: 'My Coin', eyebrow: 'Manage coin balance', icon: 'server-outline' },
  'personal-information': { title: 'Personal Information', eyebrow: 'Keep your profile current', icon: 'person-outline' },
  membership: { title: 'My Membership', eyebrow: 'Premium member benefits', icon: 'grid-outline' },
  'payment-methods': { title: 'Payment Methods', eyebrow: 'Cards and saved payment options', icon: 'card-outline' },
  'address-book': { title: 'Address Book', eyebrow: 'Delivery and billing addresses', icon: 'location-outline' },
  'notification-settings': { title: 'Notification Settings', eyebrow: 'Choose what reaches you', icon: 'notifications-outline' },
  'help-support': { title: 'Help & Support', eyebrow: 'Get answers quickly', icon: 'help-circle-outline' },
  'about-us': { title: 'About Us', eyebrow: 'MY Member app details', icon: 'information-circle-outline' },
};

@Component({
  selector: 'app-account-detail',
  templateUrl: './account-detail.page.html',
  styleUrls: ['./account-detail.page.scss'],
  standalone: false,
})
export class AccountDetailPage {
  readonly section = this.getSection();
  readonly copy = SECTION_COPY[this.section];
  readonly topUpOptions = [10, 20, 50, 100, 200, 500];

  topUpAmount = 50;
  selectedPayment = 'Visa ending 4242';
  pushNotifications = true;
  promoNotifications = false;
  orderNotifications = true;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly location: Location,
  ) {}

  get isWalletSection(): boolean {
    return this.section === 'top-up' || this.section === 'points' || this.section === 'coins';
  }

  goBack(): void {
    this.location.back();
  }

  addTopUpAmount(amount: number): void {
    this.topUpAmount = amount;
  }

  private getSection(): AccountSection {
    const routeSection = this.route.snapshot.paramMap.get('section') as AccountSection | null;
    return routeSection && routeSection in SECTION_COPY ? routeSection : 'personal-information';
  }
}
