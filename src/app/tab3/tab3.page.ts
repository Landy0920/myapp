import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { ProfileService } from '../profile.service';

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
export class Tab3Page implements AfterViewInit, OnDestroy {
  @ViewChild(IonContent) private content?: IonContent;
  @ViewChild('availableRewardsSection') private availableRewardsSection?: ElementRef<HTMLElement>;

  hasCheckedIn = false;
  showCheckInSuccess = false;
  isLoadingMoreRewards = false;
  todayCheckPulse = false;
  showBackButton = false;
  activeRewardSlide = 0;
  visibleRewardCount = 4;
  readonly rewardLoadBatchSize = 4;
  private shouldScrollToAvailableRewards = false;
  private checkInSuccessTimer?: ReturnType<typeof setTimeout>;
  private todayCheckPulseTimer?: ReturnType<typeof setTimeout>;
  private rewardLoadTimer?: ReturnType<typeof setTimeout>;
  private queryParamSubscription?: Subscription;
  private profilePhotoSubscription?: Subscription;
  profilePhotoUrl = '';
  memberPoints = 280;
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
      image: 'assets/reward-side-dish.svg',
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
      image: 'assets/reward-drink.svg',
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
      image: 'assets/dish-salted-egg-chicken-rice.jpg',
      points: 800,
    },
  ];

  get visibleRewards(): RewardItem[] {
    return this.rewards.slice(0, this.visibleRewardCount);
  }

  get hasMoreRewards(): boolean {
    return this.visibleRewardCount < this.rewards.length;
  }

  get pointsUntilNextReward(): number {
    const pointsPastCycleStart = this.memberPoints % this.rewardCyclePoints;
    const pointsUntilReward = this.nextRewardPoints - pointsPastCycleStart;

    return pointsUntilReward > 0 ? pointsUntilReward : 0;
  }

  get pointsProgressPercent(): number {
    return Math.min(100, (this.memberPoints % this.rewardCyclePoints / this.rewardCyclePoints) * 100);
  }

  constructor(
    private route: ActivatedRoute,
    private readonly profileService: ProfileService,
  ) {
    this.queryParamSubscription = this.route.queryParamMap.subscribe((params) => {
      const from = params.get('from');
      this.showBackButton = from === 'check-in' || from === 'rewards';
      this.shouldScrollToAvailableRewards = params.get('section') === 'available-rewards';

      if (this.shouldScrollToAvailableRewards) {
        this.scrollToAvailableRewards();
      }
    });

    this.profilePhotoSubscription = this.profileService.profilePhotoUrl$.subscribe((profilePhotoUrl) => {
      this.profilePhotoUrl = profilePhotoUrl;
    });
  }

  ngAfterViewInit(): void {
    if (this.shouldScrollToAvailableRewards) {
      this.scrollToAvailableRewards();
    }
  }

  onRewardsPageScroll(event: CustomEvent): void {
    const detail = event.detail as { scrollTop?: number; scrollHeight?: number; clientHeight?: number };
    const scrollTop = detail.scrollTop ?? 0;
    const scrollHeight = detail.scrollHeight ?? 0;
    const clientHeight = detail.clientHeight ?? 0;
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight;

    if (distanceFromBottom <= 140) {
      this.loadMoreRewards();
    }
  }

  loadMoreRewards(): void {
    if (!this.hasMoreRewards || this.isLoadingMoreRewards) {
      return;
    }

    this.isLoadingMoreRewards = true;

    if (this.rewardLoadTimer) {
      clearTimeout(this.rewardLoadTimer);
    }

    this.rewardLoadTimer = setTimeout(() => {
      this.visibleRewardCount = Math.min(
        this.visibleRewardCount + this.rewardLoadBatchSize,
        this.rewards.length,
      );
      this.isLoadingMoreRewards = false;
      this.rewardLoadTimer = undefined;
    }, 650);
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
      this.memberPoints += Number.parseInt(today.reward, 10) || 0;
    }

    this.todayCheckPulse = true;

    if (this.todayCheckPulseTimer) {
      clearTimeout(this.todayCheckPulseTimer);
    }

    this.todayCheckPulseTimer = setTimeout(() => {
      this.todayCheckPulse = false;
      this.todayCheckPulseTimer = undefined;
    }, 900);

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

    if (this.todayCheckPulseTimer) {
      clearTimeout(this.todayCheckPulseTimer);
    }

    if (this.rewardLoadTimer) {
      clearTimeout(this.rewardLoadTimer);
    }

    if (this.queryParamSubscription) {
      this.queryParamSubscription.unsubscribe();
    }

    if (this.profilePhotoSubscription) {
      this.profilePhotoSubscription.unsubscribe();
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

  private scrollToAvailableRewards(): void {
    window.setTimeout(() => {
      const rewardsSection = this.availableRewardsSection?.nativeElement;

      if (!this.content || !rewardsSection) {
        return;
      }

      this.content.scrollToPoint(0, Math.max(0, rewardsSection.offsetTop - 132), 0);
    }, 0);
  }

}
