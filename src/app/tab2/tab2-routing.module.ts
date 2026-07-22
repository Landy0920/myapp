import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Tab2Page } from './tab2.page';
import { FoodDetailPage } from './food-detail/food-detail.page';
import { StampHowItWorksPage } from './stamp-how-it-works/stamp-how-it-works.page';

const routes: Routes = [
  {
    path: '',
    component: Tab2Page,
  },
  {
    path: 'item',
    component: FoodDetailPage,
  },
  {
    path: 'stamp-how-it-works',
    component: StampHowItWorksPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Tab2PageRoutingModule {}
