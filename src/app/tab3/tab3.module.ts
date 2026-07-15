import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab3Page } from './tab3.page';
import { MyRewardsPage } from './my-rewards/my-rewards.page';
import { TransactionsPage } from './transactions/transactions.page';
import { RewardClaimPage } from './reward-claim/reward-claim.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { Tab3PageRoutingModule } from './tab3-routing.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    Tab3PageRoutingModule
  ],
  declarations: [Tab3Page, TransactionsPage, MyRewardsPage, RewardClaimPage]
})
export class Tab3PageModule {}
