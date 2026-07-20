import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MyReward, RewardsService } from '../rewards.service';

@Component({
  selector: 'app-my-rewards',
  templateUrl: './my-rewards.page.html',
  styleUrls: ['./my-rewards.page.scss'],
  standalone: false,
})
export class MyRewardsPage {
  rewardView: 'Claimed' | 'Redeemed' = 'Claimed';

  constructor(private router: Router, public rewardsService: RewardsService) {}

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
    return this.rewardView === 'Claimed' ? this.claimedRewards : this.redeemedRewards;
  }

  get rewardViewLabel(): string {
    return this.rewardView === 'Claimed' ? 'Used' : this.rewardView;
  }

  get rewardViewCountLabel(): string {
    const count = this.visibleClaimedRewards.length;
    return this.rewardView === 'Claimed' ? `${count} active` : `${count} redeemed`;
  }

  get rewards(): MyReward[] {
    return this.rewardsService.rewards.filter((reward) => (
      this.canRedeem(reward) && !this.isClaimedReward(reward)
    ));
  }

  canRedeem(reward: MyReward): boolean {
    return this.rewardsService.canRedeem(reward);
  }

  rewardActionLabel(reward: MyReward): string {
    if (reward.status === 'Claimed') {
      return 'Used';
    }

    return this.canRedeem(reward) ? 'Redeem' : 'Need points';
  }

  rewardStatusLabel(reward: MyReward): string {
    return reward.status === 'Claimed' ? 'Used' : reward.status;
  }

  redeemReward(reward: MyReward): void {
    if (this.rewardsService.redeemReward(reward)) {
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
    this.router.navigateByUrl('/tabs/tab3');
  }

}
