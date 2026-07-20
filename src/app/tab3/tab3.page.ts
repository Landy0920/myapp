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
  activeRewardSlide = 0;
  private checkInSuccessTimer?: ReturnType<typeof setTimeout>;
  readonly memberPoints = 280;
  readonly nextRewardPoints = 300;
  readonly rewardCyclePoints = 500;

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
    { label: 'Day 1', reward: '+5', checked: true, today: false },
    { label: 'Day 2', reward: '+5', checked: true, today: false },
    { label: 'Day 3', reward: '+8', checked: false, today: true },
    { label: 'Day 4', reward: '+8', checked: false, today: false },
    { label: 'Day 5', reward: '+10', checked: false, today: false },
    { label: 'Day 6', reward: '+10', checked: false, today: false },
    { label: 'Day 7', reward: '+20', checked: false, today: false },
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
      image: 'assets/dish-sweet-sour-pork-rice.jpg',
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
      image: 'assets/dish-salted-egg-chicken-rice.jpg',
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
      image: 'assets/dish-roasted-chicken-rice.jpg',
      points: 800,
    },
  ];

  get visibleRewards(): RewardItem[] {
    return this.showAllRewards ? this.rewards : this.rewards.slice(0, 4);
  }

  get pointsUntilNextReward(): number {
    const pointsPastCycleStart = this.memberPoints % this.rewardCyclePoints;
    const pointsUntilReward = this.nextRewardPoints - pointsPastCycleStart;

    return pointsUntilReward > 0 ? pointsUntilReward : 0;
  }

  get pointsProgressPercent(): number {
    return Math.min(100, (this.memberPoints % this.rewardCyclePoints / this.rewardCyclePoints) * 100);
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

  onRewardScroll(scroller: HTMLElement): void {
    const slideWidth = this.getRewardSlideStep(scroller);

    if (slideWidth === 0) {
      return;
    }

    this.activeRewardSlide = Math.round(scroller.scrollLeft / slideWidth);
  }

  showNextRewardVoucher(scroller: HTMLElement): void {
    const slideWidth = this.getRewardSlideStep(scroller);

    if (slideWidth === 0) {
      return;
    }

    const currentSlide = Math.round(scroller.scrollLeft / slideWidth);
    const slideCount = scroller.children.length;
    const nextSlide = (currentSlide + 1) % slideCount;

    scroller.scrollTo({
      left: slideWidth * nextSlide,
      behavior: 'smooth',
    });
  }

  showPreviousRewardVoucher(scroller: HTMLElement): void {
    const slideWidth = this.getRewardSlideStep(scroller);

    if (slideWidth === 0) {
      return;
    }

    const currentSlide = Math.round(scroller.scrollLeft / slideWidth);
    const slideCount = scroller.children.length;
    const previousSlide = (currentSlide - 1 + slideCount) % slideCount;

    scroller.scrollTo({
      left: slideWidth * previousSlide,
      behavior: 'smooth',
    });
  }

  ngOnDestroy(): void {
    if (this.checkInSuccessTimer) {
      clearTimeout(this.checkInSuccessTimer);
    }
  }

  private getRewardSlideStep(scroller: HTMLElement): number {
    const firstSlide = scroller.children.item(0) as HTMLElement | null;

    if (!firstSlide) {
      return 0;
    }

    const styles = window.getComputedStyle(scroller);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || '0') || 0;

    return firstSlide.offsetWidth + gap;
  }

}
