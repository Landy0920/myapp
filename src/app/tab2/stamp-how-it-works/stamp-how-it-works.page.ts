import { Component } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-stamp-how-it-works',
  templateUrl: './stamp-how-it-works.page.html',
  styleUrls: ['./stamp-how-it-works.page.scss'],
  standalone: false,
})
export class StampHowItWorksPage {
  steps = [
    {
      icon: 'storefront-outline',
      title: 'Visit the store',
      description: 'Drop by any participating MY outlet and order your meal as usual.',
    },
    {
      icon: 'receipt-outline',
      title: 'Make a purchase',
      description: 'After your purchase is completed, your visit will qualify for the stamp collection program.',
    },
    {
      icon: 'ribbon-outline',
      title: 'Receive a stamp',
      description: 'A stamp will be added to your collection, bringing you closer to the next reward.',
    },
  ];

  constructor(private location: Location) {}

  goBack() {
    this.location.back();
  }
}
