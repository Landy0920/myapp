import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { I18nService } from '../i18n/i18n.service';
import { ProfileService } from '../profile.service';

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
export class Tab4Page implements OnDestroy {
  @ViewChild('profilePhotoInput') private profilePhotoInput?: ElementRef<HTMLInputElement>;
  @ViewChild('profileCameraInput') private profileCameraInput?: ElementRef<HTMLInputElement>;

  private readonly defaultProfilePhotoUrl = '';
  private copiedFeedbackTimer: ReturnType<typeof setTimeout> | undefined;
  private profilePhotoSubscription?: Subscription;

  readonly memberId = 'MY123456789';
  profilePhotoUrl = this.defaultProfilePhotoUrl;
  isMemberIdCopied = false;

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
    private readonly actionSheetController: ActionSheetController,
    private readonly alertController: AlertController,
    private readonly profileService: ProfileService,
  ) {
    this.profilePhotoSubscription = this.profileService.profilePhotoUrl$.subscribe((profilePhotoUrl) => {
      this.profilePhotoUrl = profilePhotoUrl || this.defaultProfilePhotoUrl;
    });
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
    const alert = await this.alertController.create({
      header: 'Sign Out',
      message: 'You will return to the login screen. You can sign back in anytime.',
      cssClass: 'sign-out-alert',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'sign-out-alert-cancel',
        },
        {
          text: 'Sign Out',
          role: 'destructive',
          cssClass: 'sign-out-alert-confirm',
          handler: async () => {
            await this.router.navigate(['/login']);
          },
        },
      ],
    });

    await alert.present();
  }

  async copyMemberId(): Promise<void> {
    await this.copyText(this.memberId);
    this.isMemberIdCopied = true;

    if (this.copiedFeedbackTimer) {
      clearTimeout(this.copiedFeedbackTimer);
    }

    this.copiedFeedbackTimer = setTimeout(() => {
      this.isMemberIdCopied = false;
      this.copiedFeedbackTimer = undefined;
    }, 1600);
  }

  async openProfilePhotoOptions(): Promise<void> {
    const actionSheet = await this.actionSheetController.create({
      header: 'Profile photo',
      cssClass: 'profile-photo-sheet',
      buttons: [
        {
          text: 'Choose Profile Picture',
          icon: 'image-outline',
          handler: () => {
            this.profilePhotoInput?.nativeElement.click();
          },
        },
        {
          text: 'Camera',
          icon: 'camera-outline',
          handler: () => {
            this.profileCameraInput?.nativeElement.click();
          },
        },
        {
          text: 'Remove Profile',
          icon: 'trash-outline',
          role: 'destructive',
          handler: () => {
            this.removeProfilePhoto();
          },
        },
        {
          text: 'Cancel',
          icon: 'close-outline',
          role: 'cancel',
        },
      ],
    });

    await actionSheet.present();
  }

  changeProfilePhoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = async () => {
      const imageUrl = await this.createProfilePhotoUrl(String(reader.result));
      this.profileService.setProfilePhotoUrl(imageUrl);
      input.value = '';
    };

    reader.readAsDataURL(file);
  }

  removeProfilePhoto(): void {
    this.profileService.setProfilePhotoUrl(this.defaultProfilePhotoUrl);
  }

  ngOnDestroy(): void {
    if (this.copiedFeedbackTimer) {
      clearTimeout(this.copiedFeedbackTimer);
    }

    if (this.profilePhotoSubscription) {
      this.profilePhotoSubscription.unsubscribe();
    }
  }

  private createProfilePhotoUrl(sourceUrl: string): Promise<string> {
    return new Promise((resolve) => {
      const image = new Image();

      image.onload = () => {
        const cropZoom = 1.18;
        const size = Math.min(image.naturalWidth, image.naturalHeight) / cropZoom;
        const sourceX = Math.max(0, (image.naturalWidth - size) / 2);
        const sourceY = Math.max(0, (image.naturalHeight - size) / 2);
        const canvasSize = 512;
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        if (!context) {
          resolve(sourceUrl);
          return;
        }

        canvas.width = canvasSize;
        canvas.height = canvasSize;
        context.drawImage(image, sourceX, sourceY, size, size, 0, 0, canvasSize, canvasSize);
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };

      image.onerror = () => resolve(sourceUrl);
      image.src = sourceUrl;
    });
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
}
