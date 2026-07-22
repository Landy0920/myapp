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
  private readonly defaultProfilePhotoUrl = 'assets/profile-avatar.png';
  private readonly profilePhotoStorageKey = 'myapp.profilePhotoUrl';

  profilePhotoUrl = this.defaultProfilePhotoUrl;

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
  ) {
    const savedProfilePhotoUrl = localStorage.getItem(this.profilePhotoStorageKey);

    if (savedProfilePhotoUrl) {
      this.profilePhotoUrl = savedProfilePhotoUrl;
    }
  }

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

  async signOut(): Promise<void> {
    await this.router.navigate(['/login']);
  }

  changeProfilePhoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const imageUrl = String(reader.result);
      this.profilePhotoUrl = imageUrl;
      localStorage.setItem(this.profilePhotoStorageKey, imageUrl);
      input.value = '';
    };

    reader.readAsDataURL(file);
  }
}
