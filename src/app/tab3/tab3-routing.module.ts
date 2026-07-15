import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Tab3Page } from './tab3.page';
import { MyRewardsPage } from './my-rewards/my-rewards.page';
import { TransactionsPage } from './transactions/transactions.page';
import { RewardClaimPage } from './reward-claim/reward-claim.page';

const routes: Routes = [
  {
    path: '',
    component: Tab3Page,
  },
  {
    path: 'transactions',
    component: TransactionsPage,
  },
  {
    path: 'my-rewards',
    component: MyRewardsPage,
  },
  {
    path: 'claim/:rewardId',
    component: RewardClaimPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Tab3PageRoutingModule {}
