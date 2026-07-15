import { Component, OnDestroy } from '@angular/core';

interface RewardItem {
  id: string;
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
  route: string;
}

interface CheckInDay {
  label: string;
  reward: string;
  checked: boolean;
  today: boolean;
}

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page implements OnDestroy {
  showAllRewards = false;
  hasCheckedIn = false;
  showCheckInSuccess = false;
  private checkInSuccessTimer?: ReturnType<typeof setTimeout>;

  readonly memberMetrics: RewardMetric[] = [
    {
      label: 'MY Coins',
      value: '250',
      icon: 'coin',
      route: '/tabs/tab3/my-rewards',
    },
    {
      label: 'MY Points',
      value: '1,680',
      icon: 'star',
      route: '/tabs/tab3/my-rewards',
    },
  ];

  readonly checkInDays: CheckInDay[] = [
    { label: 'D1', reward: '+5', checked: true, today: false },
    { label: 'D2', reward: '+5', checked: true, today: false },
    { label: 'D3', reward: '+8', checked: false, today: true },
    { label: 'D4', reward: '+8', checked: false, today: false },
    { label: 'D5', reward: '+10', checked: false, today: false },
    { label: 'D6', reward: '+10', checked: false, today: false },
    { label: 'D7', reward: '+20', checked: false, today: false },
  ];

  readonly rewards: RewardItem[] = [
    {
      id: 'voucher-10',
      title: 'RM10 Cash Voucher',
      pointsLabel: '1,000 Points',
      kind: 'voucher',
      value: 'RM10',
      points: 1000,
    },
    {
      id: 'side-dish',
      title: 'Free Side Dish',
      pointsLabel: '500 Points',
      kind: 'food',
      image: 'assets/rice-house-banner-bg.jpg',
      points: 500,
    },
    {
      id: 'voucher-20',
      title: 'RM20 Cash Voucher',
      pointsLabel: '2,000 Points',
      kind: 'voucher',
      value: 'RM20',
      points: 2000,
    },
    {
      id: 'drink',
      title: 'Free Drink',
      pointsLabel: '600 Points',
      kind: 'drink',
      image: 'assets/new-outlet-banner-bg.png',
      points: 600,
    },
    {
      id: 'voucher-30',
      title: 'RM30 Cash Voucher',
      pointsLabel: '3,000 Points',
      kind: 'voucher',
      value: 'RM30',
      points: 3000,
    },
    {
      id: 'lunch-set',
      title: 'Free Lunch Set',
      pointsLabel: '1,200 Points',
      kind: 'set',
      image: 'assets/rice-house-banner-bg.jpg',
      points: 1200,
    },
    {
      id: 'voucher-50',
      title: 'RM50 Cash Voucher',
      pointsLabel: '5,000 Points',
      kind: 'voucher',
      value: 'RM50',
      points: 5000,
    },
    {
      id: 'lunch-upgrade',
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

  checkIn(): void {
    if (this.hasCheckedIn) {
      return;
    }

    this.hasCheckedIn = true;
    this.showCheckInSuccess = true;
    const today = this.checkInDays.find((day) => day.today);
    if (today) {
      today.checked = true;
    }

    if (this.checkInSuccessTimer) {
      clearTimeout(this.checkInSuccessTimer);
    }

    this.checkInSuccessTimer = setTimeout(() => {
      this.showCheckInSuccess = false;
      this.checkInSuccessTimer = undefined;
    }, 2200);
  }

  constructor() {}

  ngOnDestroy(): void {
    if (this.checkInSuccessTimer) {
      clearTimeout(this.checkInSuccessTimer);
    }
  }

}
