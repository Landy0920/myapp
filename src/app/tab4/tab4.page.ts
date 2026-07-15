import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { I18nService } from '../i18n/i18n.service';

interface ProfileMenuItem {
  labelKey: string;
  icon: string;
  valueKey?: string;
  route: string;
}

@Component({
  selector: 'app-tab4',
  templateUrl: 'tab4.page.html',
  styleUrls: ['tab4.page.scss'],
  standalone: false,
})
export class Tab4Page {
  readonly profileMenu: ProfileMenuItem[] = [
    { labelKey: 'profile.personalInformation', icon: 'person-outline', route: 'personal-information' },
    { labelKey: 'profile.myMembership', icon: 'grid-outline', route: 'membership' },
    { labelKey: 'profile.paymentMethods', icon: 'card-outline', route: 'payment-methods' },
    { labelKey: 'profile.notificationSettings', icon: 'notifications-outline', route: 'notification-settings' },
    { labelKey: 'common.language', icon: 'language-outline', route: 'language' },
    { labelKey: 'profile.helpSupport', icon: 'help-circle-outline', route: 'help-support' },
    { labelKey: 'profile.aboutUs', icon: 'information-circle-outline', route: 'about-us' },
    { labelKey: 'profile.termsConditions', icon: 'document-text-outline', route: 'terms-conditions' },
  ];

  constructor(
    readonly i18n: I18nService,
    private readonly router: Router,
  ) {}

  get currentLanguageLabel(): string {
    return this.i18n.currentLanguageLabel;
  }

  async handleMenuItem(item: ProfileMenuItem): Promise<void> {
    if (item.route === 'language') {
      await this.router.navigate(['/tabs/language']);
      return;
    }

    await this.router.navigate(['/tabs/account', item.route]);
  }

  async openShortcut(route: 'top-up' | 'points' | 'coins'): Promise<void> {
    await this.router.navigate(['/tabs/account', route]);
  }

  async signOut(): Promise<void> {
    await this.router.navigate(['/login']);
  }
}
