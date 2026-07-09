import { Component } from '@angular/core';

interface ProfileMenuItem {
  label: string;
  icon: string;
  value?: string;
}

@Component({
  selector: 'app-tab4',
  templateUrl: 'tab4.page.html',
  styleUrls: ['tab4.page.scss'],
  standalone: false,
})
export class Tab4Page {
  readonly profileMenu: ProfileMenuItem[] = [
    { label: 'Personal Information', icon: 'person-outline' },
    { label: 'My Membership', icon: 'grid-outline' },
    { label: 'Payment Methods', icon: 'card-outline' },
    { label: 'Address Book', icon: 'location-outline' },
    { label: 'Notification Settings', icon: 'notifications-outline' },
    { label: 'Language', icon: 'language-outline', value: 'English' },
    { label: 'Help & Support', icon: 'help-circle-outline' },
    { label: 'About Us', icon: 'information-circle-outline' },
  ];

  constructor() {}

}
