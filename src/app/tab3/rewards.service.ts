import { Injectable } from '@angular/core';

export interface MyReward {
  id: string;
  title: string;
  detail: string;
  pointsLabel: string;
  points: number;
  status: 'Available' | 'Locked' | 'Claimed' | 'Redeemed';
  kind: 'voucher' | 'food' | 'drink' | 'set';
  expiryDate?: string;
  value?: string;
  image?: string;
  redeemedAt?: string;
  code?: string;
}

@Injectable({
  providedIn: 'root',
})
export class RewardsService {
  pointsBalance = 1680;

  claimedRewards: MyReward[] = [
    {
      id: 'voucher-10-claimed',
      title: 'RM10 Cash Voucher',
      detail: 'Ready to use on your next dine-in order.',
      pointsLabel: '1,000 Points',
      points: 1000,
      status: 'Claimed',
      kind: 'voucher',
      value: 'RM10',
      redeemedAt: 'Claimed today',
      code: 'RH10-8241',
    },
    {
      id: 'side-dish-redeemed',
      title: 'Free Side Dish',
      detail: 'Show this reward to staff before ordering.',
      pointsLabel: '500 Points',
      points: 500,
      status: 'Redeemed',
      kind: 'food',
      image: 'assets/rice-house-banner-bg.jpg',
      redeemedAt: 'Redeemed yesterday',
    },
  ];

  rewards: MyReward[] = [
    {
      id: 'voucher-10',
      title: 'RM10 Cash Voucher',
      detail: 'Use on your next dine-in order.',
      pointsLabel: '1,000 Points',
      points: 1000,
      status: 'Available',
      kind: 'voucher',
      expiryDate: '31 Dec 2026',
      value: 'RM10',
    },
    {
      id: 'side-dish',
      title: 'Free Side Dish',
      detail: 'Redeem one selected side dish.',
      pointsLabel: '500 Points',
      points: 500,
      status: 'Available',
      kind: 'food',
      image: 'assets/rice-house-banner-bg.jpg',
    },
    {
      id: 'drink',
      title: 'Free Drink',
      detail: 'Choose one selected house drink.',
      pointsLabel: '600 Points',
      points: 600,
      status: 'Available',
      kind: 'drink',
      image: 'assets/new-outlet-banner-bg.png',
    },
    {
      id: 'voucher-20',
      title: 'RM20 Cash Voucher',
      detail: 'Spend more to unlock this reward.',
      pointsLabel: '2,000 Points',
      points: 2000,
      status: 'Locked',
      kind: 'voucher',
      value: 'RM20',
    },
    {
      id: 'lunch-set',
      title: 'Free Lunch Set',
      detail: 'Redeem a selected lunch set.',
      pointsLabel: '1,200 Points',
      points: 1200,
      status: 'Available',
      kind: 'set',
      image: 'assets/rice-house-banner-bg.jpg',
    },
    {
      id: 'voucher-30',
      title: 'RM30 Cash Voucher',
      detail: 'Use this cash voucher on your next dine-in order.',
      pointsLabel: '3,000 Points',
      points: 3000,
      status: 'Locked',
      kind: 'voucher',
      value: 'RM30',
    },
    {
      id: 'voucher-50',
      title: 'RM50 Cash Voucher',
      detail: 'Use this cash voucher on your next dine-in order.',
      pointsLabel: '5,000 Points',
      points: 5000,
      status: 'Locked',
      kind: 'voucher',
      value: 'RM50',
    },
    {
      id: 'lunch-upgrade',
      title: 'Lunch Set Upgrade',
      detail: 'Upgrade a selected lunch set with your points.',
      pointsLabel: '800 Points',
      points: 800,
      status: 'Available',
      kind: 'set',
      image: 'assets/rice-house-banner-bg.jpg',
    },
  ];

  get formattedPoints(): string {
    return this.pointsBalance.toLocaleString('en-US');
  }

  findReward(rewardId: string | null): MyReward {
    return this.rewards.find((reward) => reward.id === rewardId) ?? this.rewards[0];
  }

  canRedeem(reward: MyReward): boolean {
    return reward.status === 'Available' && this.pointsBalance >= reward.points;
  }

  redeemReward(reward: MyReward): boolean {
    if (!this.canRedeem(reward)) {
      return false;
    }

    this.pointsBalance -= reward.points;
    reward.status = 'Claimed';
    this.claimedRewards = [
      {
        ...reward,
        detail: 'Ready to use on your next order.',
        redeemedAt: 'Claimed just now',
        code: this.createRewardCode(reward),
      },
      ...this.claimedRewards,
    ];

    return true;
  }

  private createRewardCode(reward: MyReward): string {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    return `MY-${reward.id.toUpperCase().slice(0, 4)}-${suffix}`;
  }
}
