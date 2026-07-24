import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { MyReward, RewardsService } from '../rewards.service';

@Component({
  selector: 'app-my-rewards',
  templateUrl: './my-rewards.page.html',
  styleUrls: ['./my-rewards.page.scss'],
  standalone: false,
})
export class MyRewardsPage {
  rewardView: 'Claimed' | 'Redeemed' | 'Available' = 'Claimed';
  selectedRewardForQr?: MyReward;
  readonly qrCells = Array.from({ length: 81 }, (_, index) => {
    const row = Math.floor(index / 9);
    const column = index % 9;
    const finder =
      (row < 3 && column < 3)
      || (row < 3 && column > 5)
      || (row > 5 && column < 3);

    return finder || ((row * 7 + column * 5 + index) % 4 !== 0);
  });
  readonly earnActions = [
    { icon: 'restaurant-outline', label: 'Spend', detail: 'RM1 = 1 pt' },
    { icon: 'calendar-clear-outline', label: 'Check in', detail: '+10 pt' },
    { icon: 'gift-outline', label: 'Complete', detail: 'Activities' },
    { icon: 'star-outline', label: 'Promos', detail: 'Special' },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public rewardsService: RewardsService,
  ) {
    if (this.route.snapshot.queryParamMap.get('view') === 'available') {
      this.rewardView = 'Available';
    }
  }

  get formattedPoints(): string {
    return this.rewardsService.formattedPoints;
  }

  get claimedRewards(): MyReward[] {
    return this.rewardsService.claimedRewards.filter((reward) => reward.status === 'Claimed');
  }

  get redeemedRewards(): MyReward[] {
    return this.rewardsService.claimedRewards.filter((reward) => reward.status === 'Redeemed');
  }

  get visibleClaimedRewards(): MyReward[] {
    return this.rewardView === 'Redeemed' ? this.redeemedRewards : this.claimedRewards;
  }

  get rewardViewLabel(): string {
    return this.rewardView === 'Redeemed' ? 'Used' : 'Redeemed';
  }

  get rewardViewCountLabel(): string {
    const count = this.visibleClaimedRewards.length;
    return this.rewardView === 'Claimed' ? `${count} redeemed` : `${count} used`;
  }

  get rewards(): MyReward[] {
    return this.rewardsService.rewards.filter((reward) => (
      reward.kind === 'voucher'
      && !this.isClaimedReward(reward)
    ));
  }

  get nextReward(): MyReward | undefined {
    return [...this.rewardsService.rewards]
      .filter((reward) => reward.status !== 'Claimed')
      .sort((first, second) => first.points - second.points)
      .find((reward) => reward.points > this.rewardsService.pointsBalance);
  }

  get pointsToNextReward(): number {
    return this.nextReward ? Math.max(0, this.nextReward.points - this.rewardsService.pointsBalance) : 0;
  }

  get nextRewardProgress(): number {
    if (!this.nextReward) {
      return 100;
    }

    return Math.min(100, (this.rewardsService.pointsBalance / this.nextReward.points) * 100);
  }

  canRedeem(reward: MyReward): boolean {
    return this.rewardsService.canRedeem(reward);
  }

  rewardActionLabel(reward: MyReward): string {
    if (reward.status === 'Claimed') {
      return 'Redeemed';
    }

    return this.canRedeem(reward) ? 'Redeem' : 'Need points';
  }

  rewardStatusLabel(reward: MyReward): string {
    return reward.status === 'Claimed' ? 'Redeemed' : 'Used';
  }

  redeemReward(reward: MyReward): void {
    if (this.rewardsService.redeemReward(reward)) {
      this.rewardView = 'Claimed';
    }
  }

  openRewardQr(reward: MyReward): void {
    this.selectedRewardForQr = reward;
  }

  closeRewardQr(): void {
    this.selectedRewardForQr = undefined;
  }

  confirmUseReward(): void {
    if (!this.selectedRewardForQr) {
      return;
    }

    if (this.rewardsService.useReward(this.selectedRewardForQr)) {
      this.selectedRewardForQr = undefined;
      this.rewardView = 'Redeemed';
    }
  }

  private isClaimedReward(reward: MyReward): boolean {
    return reward.status === 'Claimed' || this.claimedRewards.some((claimedReward) => (
      claimedReward.status === 'Claimed'
      && claimedReward.title === reward.title
      && claimedReward.value === reward.value
    ));
  }

  goBack(): void {
    if (this.route.snapshot.queryParamMap.get('from') === 'home') {
      this.router.navigateByUrl('/tabs/tab1');
      return;
    }

    this.router.navigateByUrl('/tabs/tab3');
  }

}
