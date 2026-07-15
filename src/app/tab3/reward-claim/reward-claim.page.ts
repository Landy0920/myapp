import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MyReward, RewardsService } from '../rewards.service';

@Component({
  selector: 'app-reward-claim',
  templateUrl: './reward-claim.page.html',
  styleUrls: ['./reward-claim.page.scss'],
  standalone: false,
})
export class RewardClaimPage {
  readonly reward = this.rewardsService.findReward(this.route.snapshot.paramMap.get('rewardId'));
  showConfirm = false;
  showSuccess = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private rewardsService: RewardsService,
  ) {}

  claimReward(): void {
    if (!this.rewardsService.canRedeem(this.reward)) {
      return;
    }

    this.showConfirm = true;
  }

  cancelClaim(): void {
    this.showConfirm = false;
  }

  confirmClaim(): void {
    this.showConfirm = false;

    if (!this.rewardsService.redeemReward(this.reward)) {
      return;
    }

    this.showSuccess = true;
    window.setTimeout(() => {
      this.router.navigateByUrl('/tabs/tab3/my-rewards');
    }, 1300);
  }

  goBack(): void {
    this.router.navigateByUrl('/tabs/tab3');
  }

  get claimButtonLabel(): string {
    return this.reward.status === 'Claimed' ? 'Claimed' : 'Claim Now';
  }

  get canClaim(): boolean {
    return this.rewardsService.canRedeem(this.reward);
  }
}
