import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LatestNewsPage } from './latest-news.page';
import { NewsDetailPage } from './news-detail.page';

const routes: Routes = [
  {
    path: '',
    component: LatestNewsPage,
  },
  {
    path: ':id',
    component: NewsDetailPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LatestNewsPageRoutingModule {}
