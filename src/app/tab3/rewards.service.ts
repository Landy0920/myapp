import { Injectable } from '@angular/core';

export interface MyReward {
  id: string;
  title: string;
  detail: string;
  description?: string;
  terms?: string[];
  howToUse?: string[];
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
      ...this.createVoucherInfo('RM10', 'RM30'),
      pointsLabel: '1,000 Points',
      points: 1000,
      status: 'Claimed',
      kind: 'voucher',
      expiryDate: '31 Dec 2026',
      value: 'RM10',
      redeemedAt: 'Claimed today',
      code: 'RH10-8241',
    },
    {
      id: 'side-dish-redeemed',
      title: 'Free Side Dish',
      detail: 'Show this reward to staff before ordering.',
      ...this.createItemInfo(
        'One selected side dish from the current reward menu.',
        [
          'Valid for dine-in orders at participating Rice House outlets.',
          'Show this reward to staff before placing your order.',
          'Only one side dish reward can be used per receipt.',
          'Cannot be exchanged for cash or changed to another dish.',
        ],
        [
          'Tap Claim Now and confirm the point redemption.',
          'Open My Rewards and select this reward at the outlet.',
          'Tell the staff you are redeeming a side dish reward.',
          'Staff will apply the reward to one eligible side dish.',
        ],
      ),
      pointsLabel: '500 Points',
      points: 500,
      status: 'Redeemed',
      kind: 'food',
      expiryDate: '31 Dec 2026',
      image: 'assets/reward-side-dish.svg',
      redeemedAt: 'Redeemed yesterday',
    },
  ];

  rewards: MyReward[] = [
    {
      id: 'voucher-10',
      title: 'RM10 Cash Voucher',
      detail: 'Use on your next dine-in order.',
      ...this.createVoucherInfo('RM10', 'RM30'),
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
      ...this.createItemInfo(
        'Enjoy one selected side dish with your meal at participating Rice House outlets.',
        [
          'Valid for dine-in orders only at participating Rice House outlets.',
          'Reward applies to one selected side dish only and is subject to availability.',
          'Cannot be combined with other free dish rewards or promotional set discounts.',
          'Not exchangeable for cash or other items.',
        ],
        [
          'Tap Claim Now and confirm the point redemption.',
          'Open My Rewards before ordering and choose this reward.',
          'Tell the cashier or service crew that you are using a side dish reward.',
          'Staff will apply the reward to one eligible side dish.',
        ],
      ),
      pointsLabel: '500 Points',
      points: 500,
      status: 'Available',
      kind: 'food',
      expiryDate: '31 Dec 2026',
      image: 'assets/reward-side-dish.svg',
    },
    {
      id: 'drink',
      title: 'Free Drink',
      detail: 'Choose one selected house drink.',
      ...this.createItemInfo(
        'Enjoy one selected house drink with your meal at participating Rice House outlets.',
        [
          'Valid for dine-in orders only at participating Rice House outlets.',
          'Reward applies to one selected house drink only and is subject to availability.',
          'Cannot be combined with other free drink rewards or promotional offers.',
          'Not exchangeable for cash or upgraded to premium drinks.',
        ],
        [
          'Tap Claim Now and confirm the point redemption.',
          'Open My Rewards before ordering and choose this reward.',
          'Tell the cashier or service crew that you are using a drink reward.',
          'Staff will apply the reward to one eligible house drink.',
        ],
      ),
      pointsLabel: '600 Points',
      points: 600,
      status: 'Available',
      kind: 'drink',
      expiryDate: '31 Dec 2026',
      image: 'assets/reward-drink.svg',
    },
    {
      id: 'voucher-20',
      title: 'RM20 Cash Voucher',
      detail: 'Spend more to unlock this reward.',
      ...this.createVoucherInfo('RM20', 'RM60'),
      pointsLabel: '2,000 Points',
      points: 2000,
      status: 'Locked',
      kind: 'voucher',
      expiryDate: '31 Dec 2026',
      value: 'RM20',
    },
    {
      id: 'lunch-set',
      title: 'Free Lunch Set',
      detail: 'Redeem a selected lunch set.',
      ...this.createItemInfo(
        'Enjoy one selected lunch set from the available menu at participating Rice House outlets.',
        [
          'Valid for dine-in orders only at participating Rice House outlets.',
          'Reward applies to one selected lunch set only and is subject to menu availability.',
          'Cannot be combined with other lunch set promotions or cash vouchers.',
          'Not exchangeable for cash or other menu items.',
        ],
        [
          'Tap Claim Now and confirm the point redemption.',
          'Open My Rewards and select this reward before ordering.',
          'Tell the staff you are redeeming a lunch set reward.',
          'Staff will apply the reward to one eligible lunch set.',
        ],
      ),
      pointsLabel: '1,200 Points',
      points: 1200,
      status: 'Available',
      kind: 'set',
      expiryDate: '31 Dec 2026',
      image: 'assets/rice-house-banner-bg.jpg',
    },
    {
      id: 'voucher-30',
      title: 'RM30 Cash Voucher',
      detail: 'Use this cash voucher on your next dine-in order.',
      ...this.createVoucherInfo('RM30', 'RM90'),
      pointsLabel: '3,000 Points',
      points: 3000,
      status: 'Locked',
      kind: 'voucher',
      expiryDate: '31 Dec 2026',
      value: 'RM30',
    },
    {
      id: 'voucher-50',
      title: 'RM50 Cash Voucher',
      detail: 'Use this cash voucher on your next dine-in order.',
      ...this.createVoucherInfo('RM50', 'RM150'),
      pointsLabel: '5,000 Points',
      points: 5000,
      status: 'Locked',
      kind: 'voucher',
      expiryDate: '31 Dec 2026',
      value: 'RM50',
    },
    {
      id: 'lunch-upgrade',
      title: 'Lunch Set Upgrade',
      detail: 'Upgrade a selected lunch set with your points.',
      ...this.createItemInfo(
        'Upgrade one selected lunch set with a qualifying menu add-on at participating Rice House outlets.',
        [
          'Valid for dine-in orders only at participating Rice House outlets.',
          'Reward applies only to eligible lunch set upgrades and is subject to availability.',
          'Cannot be combined with other upgrade offers or cash vouchers.',
          'Not exchangeable for cash or other menu items.',
        ],
        [
          'Tap Claim Now and confirm the point redemption.',
          'Open My Rewards and select this reward before ordering.',
          'Tell the staff you are using a lunch set upgrade reward.',
          'Staff will apply the upgrade to one eligible lunch set.',
        ],
      ),
      pointsLabel: '800 Points',
      points: 800,
      status: 'Available',
      kind: 'set',
      expiryDate: '31 Dec 2026',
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

  useReward(reward: MyReward): boolean {
    if (reward.status !== 'Claimed') {
      return false;
    }

    reward.status = 'Redeemed';
    reward.redeemedAt = 'Used just now';

    const sourceReward = this.rewards.find((availableReward) => availableReward.id === reward.id);

    if (sourceReward) {
      sourceReward.status = 'Redeemed';
    }

    return true;
  }

  private createRewardCode(reward: MyReward): string {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    return `MY-${reward.id.toUpperCase().slice(0, 4)}-${suffix}`;
  }

  private createVoucherInfo(value: string, minimumSpend: string): Pick<MyReward, 'description' | 'terms' | 'howToUse'> {
    return {
      description: `Enjoy ${value} off your next Rice House meal when you dine in at any participating outlet. This voucher can be used on rice bowls, lunch sets, selected dishes, and drinks in a single receipt.`,
      terms: [
        'Valid for dine-in orders only at participating Rice House outlets.',
        `Minimum spend of ${minimumSpend} is required before service charge and tax.`,
        'One voucher can be used per receipt and cannot be combined with other cash vouchers, promotions, or set meal discounts.',
        'Voucher is not exchangeable for cash and unused balance will not be refunded.',
      ],
      howToUse: [
        'Tap Claim Now and confirm the point redemption.',
        'Open My Rewards before ordering and select this voucher.',
        'Show the voucher code to the cashier or service crew before payment.',
        `Staff will apply ${value} off to the eligible receipt total.`,
      ],
    };
  }

  private createItemInfo(
    description: string,
    terms: string[],
    howToUse: string[],
  ): Pick<MyReward, 'description' | 'terms' | 'howToUse'> {
    return { description, terms, howToUse };
  }
}
