import { Component } from '@angular/core';

interface RewardItem {
  title: string;
  pointsLabel: string;
  kind: 'voucher' | 'food' | 'drink' | 'set';
  value?: string;
  image?: string;
  points: number;
}

interface RewardMetric {
  label: string;
  value: string;
  icon: 'coin' | 'star';
}

interface RewardTransaction {
  title: string;
  date: string;
  amount: string;
  direction: 'earn' | 'spend';
  icon: string;
}

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {
  showAllRewards = false;

  readonly memberMetrics: RewardMetric[] = [
    {
      label: 'MY Coins',
      value: '250',
      icon: 'coin',
    },
    {
      label: 'MY Points',
      value: '1,680',
      icon: 'star',
    },
  ];

  readonly transactions: RewardTransaction[] = [
    {
      title: 'Earned Points',
      date: '06 May 2025',
      amount: '+120',
      direction: 'earn',
      icon: 'star',
    },
    {
      title: 'Spent Points',
      date: '20 Apr 2025',
      amount: '-200',
      direction: 'spend',
      icon: 'star',
    },
    {
      title: 'Earned Points',
      date: '10 Apr 2025',
      amount: '+80',
      direction: 'earn',
      icon: 'receipt-outline',
    },
  ];

  readonly rewards: RewardItem[] = [
    {
      title: 'RM10 Cash Voucher',
      pointsLabel: '1,000 Points',
      kind: 'voucher',
      value: 'RM10',
      points: 1000,
    },
    {
      title: 'Free Side Dish',
      pointsLabel: '500 Points',
      kind: 'food',
      image: 'assets/rice-house-banner-bg.jpg',
      points: 500,
    },
    {
      title: 'RM20 Cash Voucher',
      pointsLabel: '2,000 Points',
      kind: 'voucher',
      value: 'RM20',
      points: 2000,
    },
    {
      title: 'Free Drink',
      pointsLabel: '600 Points',
      kind: 'drink',
      image: 'assets/new-outlet-banner-bg.png',
      points: 600,
    },
    {
      title: 'RM30 Cash Voucher',
      pointsLabel: '3,000 Points',
      kind: 'voucher',
      value: 'RM30',
      points: 3000,
    },
    {
      title: 'Free Pork Belly',
      pointsLabel: '1,200 Points',
      kind: 'food',
      image: 'assets/dong-po-pork-belly.jpg',
      points: 1200,
    },
    {
      title: 'RM50 Cash Voucher',
      pointsLabel: '5,000 Points',
      kind: 'voucher',
      value: 'RM50',
      points: 5000,
    },
    {
      title: 'Lunch Set Upgrade',
      pointsLabel: '800 Points',
      kind: 'set',
      image: 'assets/rice-house-banner-bg.jpg',
      points: 800,
    },
  ];

  get visibleRewards(): RewardItem[] {
    return this.showAllRewards ? this.rewards : this.rewards.slice(0, 4);
  }

  toggleRewards(): void {
    this.showAllRewards = !this.showAllRewards;
  }

  constructor() {}

}
