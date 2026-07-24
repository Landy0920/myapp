import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AlertController } from '@ionic/angular';

type AccountSection =
  | 'top-up'
  | 'points'
  | 'coins'
  | 'personal-information'
  | 'membership'
  | 'payment-methods'
  | 'address-book'
  | 'notifications'
  | 'notification-settings'
  | 'help-support'
  | 'about-us'
  | 'terms-conditions';

interface SectionCopy {
  title: string;
  eyebrow: string;
  icon: string;
}

interface PaymentMethod {
  label: string;
  icon: string;
  selected: boolean;
}

interface PointAction {
  title: string;
  description: string;
  icon: string;
  route: string;
}

interface PointHistoryItem {
  title: string;
  date: string;
  amount: string;
  type: 'earn' | 'redeem';
}

const SECTION_COPY: Record<AccountSection, SectionCopy> = {
  'top-up': { title: 'Top Up', eyebrow: 'Add balance instantly', icon: 'wallet-outline' },
  points: { title: 'My Point', eyebrow: 'Track rewards and redemptions', icon: 'cash-outline' },
  coins: { title: 'My Coin', eyebrow: 'Manage coin balance', icon: 'server-outline' },
  'personal-information': { title: 'Personal Information', eyebrow: 'Keep your profile current', icon: 'person-outline' },
  membership: { title: 'My Membership', eyebrow: 'Premium member benefits', icon: 'grid-outline' },
  'payment-methods': { title: 'Payment Methods', eyebrow: 'Cards and saved payment options', icon: 'card-outline' },
  'address-book': { title: 'Address Book', eyebrow: 'Delivery and billing addresses', icon: 'location-outline' },
  notifications: { title: 'Notifications', eyebrow: 'Latest account updates', icon: 'notifications-outline' },
  'notification-settings': { title: 'Notification Settings', eyebrow: 'Choose what reaches you', icon: 'notifications-outline' },
  'help-support': { title: 'Help & Support', eyebrow: 'Get answers quickly', icon: 'help-circle-outline' },
  'about-us': { title: 'About Us', eyebrow: 'MY Member app details', icon: 'information-circle-outline' },
  'terms-conditions': { title: 'Terms & Conditions', eyebrow: 'Member app usage terms', icon: 'document-text-outline' },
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
  readonly coinTopUpOptions = [
    { coins: 100, price: 10, note: 'Starter' },
    { coins: 320, price: 30, note: 'Popular' },
    { coins: 550, price: 50, note: 'Best value' },
    { coins: 1200, price: 100, note: 'Family meal' },
  ];
  readonly paymentMethods: PaymentMethod[] = [
    { label: 'Visa ending 4242', icon: 'checkmark-circle', selected: true },
    { label: 'Mastercard ending 1888', icon: 'card-outline', selected: false },
  ];
  readonly pointActions: PointAction[] = [
    {
      title: 'Redeem voucher',
      description: 'Use points for food, drinks, and cash vouchers.',
      icon: 'gift-outline',
      route: '/tabs/tab3/my-rewards',
    },
    {
      title: 'View point history',
      description: 'Check earned points and previous redemptions.',
      icon: 'receipt-outline',
      route: '/tabs/tab3/transactions',
    },
  ];
  readonly pointHistoryPreview: PointHistoryItem[] = [
    {
      title: 'Order reward',
      date: 'Today',
      amount: '+120',
      type: 'earn',
    },
    {
      title: 'RM10 voucher',
      date: 'Yesterday',
      amount: '-1,000',
      type: 'redeem',
    },
  ];
  readonly notifications = [
    {
      title: 'Points earned',
      message: 'You earned 120 MY Points from your latest order.',
      time: 'Today',
      icon: 'cash-outline',
      unread: true,
    },
    {
      title: 'Top up successful',
      message: 'RM50.00 has been added to your MY Wallet.',
      time: 'Yesterday',
      icon: 'wallet-outline',
      unread: true,
    },
    {
      title: 'New dish available',
      message: 'Dong Po Pork Rice is now available at MY Rice House.',
      time: '2 days ago',
      icon: 'restaurant-outline',
      unread: false,
    },
    {
      title: 'Membership reward',
      message: 'Your premium member voucher is ready to redeem.',
      time: '5 days ago',
      icon: 'gift-outline',
      unread: false,
    },
  ];

  topUpAmount = 50;
  selectedCoinTopUp = this.coinTopUpOptions[1];
  selectedPayment = 'Visa ending 4242';
  showPaymentForm = false;
  newCardNumber = '';
  newCardName = '';
  newCardExpiry = '';
  pushNotifications = true;
  promoNotifications = false;
  orderNotifications = true;
  readonly memberUserId = 'MYM12345';
  memberName = 'MY Member';
  readonly memberPhone = '+60 12-345 6789';
  memberDob = '1995-01-01';
  memberEmail = 'member@email.com';
  readonly referralCode = 'MYGOLD25';
  isReferralCodeCopied = false;
  personalInformationSaved = false;
  expandedNotificationIndex: number | null = null;
  private referralCodeFeedbackTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly location: Location,
    private readonly alertController: AlertController,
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

  selectCoinTopUp(option: { coins: number; price: number; note: string }): void {
    this.selectedCoinTopUp = option;
  }

  openPaymentForm(): void {
    this.showPaymentForm = true;
  }

  cancelPaymentForm(): void {
    this.showPaymentForm = false;
    this.resetPaymentForm();
  }

  addPaymentMethod(): void {
    const digits = this.newCardNumber.replace(/\D/g, '');

    if (digits.length < 4 || !this.newCardName.trim() || !this.newCardExpiry.trim()) {
      return;
    }

    const label = `${this.detectCardBrand(digits)} ending ${digits.slice(-4)}`;
    this.paymentMethods.forEach((method) => {
      method.selected = false;
      method.icon = 'card-outline';
    });
    this.paymentMethods.unshift({ label, icon: 'checkmark-circle', selected: true });
    this.selectedPayment = label;
    this.showPaymentForm = false;
    this.resetPaymentForm();
  }

  async deletePaymentMethod(index: number): Promise<void> {
    const method = this.paymentMethods[index];

    if (!method) {
      return;
    }

    const alert = await this.alertController.create({
      header: 'Delete payment method?',
      message: `Remove ${method.label} from your saved payment methods?`,
      cssClass: 'payment-delete-alert',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'payment-delete-alert-cancel',
        },
        {
          text: 'Delete',
          role: 'destructive',
          cssClass: 'payment-delete-alert-confirm',
          handler: () => {
            this.removePaymentMethod(index);
          },
        },
      ],
    });

    await alert.present();
  }

  private removePaymentMethod(index: number): void {
    const [removedMethod] = this.paymentMethods.splice(index, 1);

    if (!removedMethod?.selected) {
      return;
    }

    const nextMethod = this.paymentMethods[0];

    if (!nextMethod) {
      this.selectedPayment = 'Online Banking';
      return;
    }

    nextMethod.selected = true;
    nextMethod.icon = 'checkmark-circle';
    this.selectedPayment = nextMethod.label;
  }

  savePersonalInformation(): void {
    this.memberName = this.memberName.trim();
    this.memberEmail = this.memberEmail.trim();
    this.personalInformationSaved = true;
  }

  async copyReferralCode(): Promise<void> {
    await this.copyText(this.referralCode);
    this.isReferralCodeCopied = true;

    if (this.referralCodeFeedbackTimer) {
      clearTimeout(this.referralCodeFeedbackTimer);
    }

    this.referralCodeFeedbackTimer = setTimeout(() => {
      this.isReferralCodeCopied = false;
      this.referralCodeFeedbackTimer = undefined;
    }, 1600);
  }

  toggleNotification(index: number): void {
    this.expandedNotificationIndex = this.expandedNotificationIndex === index ? null : index;
  }

  private detectCardBrand(cardNumber: string): string {
    return cardNumber.startsWith('5') ? 'Mastercard' : 'Visa';
  }

  private resetPaymentForm(): void {
    this.newCardNumber = '';
    this.newCardName = '';
    this.newCardExpiry = '';
  }

  private async copyText(text: string): Promise<void> {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    textArea.remove();
  }

  private getSection(): AccountSection {
    const routeSection = this.route.snapshot.paramMap.get('section') as AccountSection | null;
    return routeSection && routeSection in SECTION_COPY ? routeSection : 'personal-information';
  }
}
