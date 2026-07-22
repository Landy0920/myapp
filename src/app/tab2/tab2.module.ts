import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab2Page } from './tab2.page';
import { FoodDetailPage } from './food-detail/food-detail.page';
import { StampHowItWorksPage } from './stamp-how-it-works/stamp-how-it-works.page';
import { OutletReviewsComponent } from './outlet-reviews/outlet-reviews.component';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { Tab2PageRoutingModule } from './tab2-routing.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    Tab2PageRoutingModule
  ],
  declarations: [Tab2Page, FoodDetailPage, StampHowItWorksPage, OutletReviewsComponent]
})
export class Tab2PageModule {}
