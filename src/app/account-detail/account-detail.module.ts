import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { I18nModule } from '../i18n/i18n.module';
import { AccountDetailPageRoutingModule } from './account-detail-routing.module';
import { AccountDetailPage } from './account-detail.page';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule,
    I18nModule,
    AccountDetailPageRoutingModule,
  ],
  declarations: [AccountDetailPage],
})
export class AccountDetailPageModule {}
