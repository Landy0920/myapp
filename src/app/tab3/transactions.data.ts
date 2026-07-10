export interface RewardTransaction {
  title: string;
  date: string;
  amount: string;
  direction: 'earn' | 'spend';
  icon: string;
}

export const rewardTransactions: RewardTransaction[] = [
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
  {
    title: 'Spent Points',
    date: '28 Mar 2025',
    amount: '-150',
    direction: 'spend',
    icon: 'star',
  },
  {
    title: 'Earned Points',
    date: '18 Mar 2025',
    amount: '+60',
    direction: 'earn',
    icon: 'receipt-outline',
  },
  {
    title: 'Earned Points',
    date: '03 Mar 2025',
    amount: '+200',
    direction: 'earn',
    icon: 'star',
  },
  {
    title: 'Spent Points',
    date: '14 Feb 2025',
    amount: '-500',
    direction: 'spend',
    icon: 'star',
  },
  {
    title: 'Earned Points',
    date: '30 Jan 2025',
    amount: '+90',
    direction: 'earn',
    icon: 'receipt-outline',
  },
];
