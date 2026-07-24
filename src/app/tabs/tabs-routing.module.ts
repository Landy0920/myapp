import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        loadChildren: () => import('../tab1/tab1.module').then(m => m.Tab1PageModule)
      },
      {
        path: 'tab2',
        loadChildren: () => import('../tab2/tab2.module').then(m => m.Tab2PageModule)
      },
      {
        path: 'scan',
        loadChildren: () => import('../scan/scan.module').then(m => m.ScanPageModule)
      },
      {
        path: 'my-qr',
        loadChildren: () => import('../my-qr/my-qr.module').then(m => m.MyQrPageModule)
      },
      {
        path: 'live-chat',
        loadChildren: () => import('../live-chat/live-chat.module').then(m => m.LiveChatPageModule)
      },
      {
        path: 'latest-news',
        loadChildren: () => import('../latest-news/latest-news.module').then(m => m.LatestNewsPageModule)
      },
      {
        path: 'tab3',
        loadChildren: () => import('../tab3/tab3.module').then(m => m.Tab3PageModule)
      },
      {
        path: 'tab4',
        loadChildren: () => import('../tab4/tab4.module').then(m => m.Tab4PageModule)
      },
      {
        path: 'language',
        loadChildren: () => import('../language/language.module').then(m => m.LanguagePageModule)
      },
      {
        path: 'account/:section',
        loadChildren: () => import('../account-detail/account-detail.module').then(m => m.AccountDetailPageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
